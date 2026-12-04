-- =====================================================================
-- Venezia One · Blindaje Etapa 1 · Contraseñas cifradas e inicio de sesión
-- Preparado 04/dic/2026 · Se aplica SOLO con "luz verde" del CEO, y
-- DESPUÉS de publicar la versión del sistema que usa estas funciones.
--
-- Qué hace:
--   1. Crea una bóveda privada (venezia_credentials) con las contraseñas
--      CIFRADAS (bcrypt). La llave pública del sitio no puede leerla.
--   2. Desde ahora, cuando el sistema guarde una contraseña en
--      internal_users / students / student_portal_profiles, la base la
--      cifra al instante, la guarda en la bóveda y deja la columna vacía.
--      También borra las contraseñas escritas dentro de las notas.
--   3. Funciones para entrar: el sistema pregunta "¿es correcta?" y la base
--      solo responde sí/no. Bloqueo de 15 min tras 8 intentos fallidos.
--   4. Migra las contraseñas actuales (nadie tiene que cambiar la suya).
--   5. Guarda un respaldo privado de las contraseñas actuales por si hay que
--      dar marcha atrás. BORRARLO a los 7 días (bloque al final).
-- =====================================================================

create extension if not exists pgcrypto with schema extensions;

-- ---------- 1. Bóveda y control de intentos ----------
create table if not exists public.venezia_credentials (
  entity_type   text not null,          -- staff_user | student | portal_profile
  entity_id     text not null,
  password_hash text not null,
  updated_at    timestamptz not null default now(),
  primary key (entity_type, entity_id)
);
alter table public.venezia_credentials enable row level security;
revoke all on public.venezia_credentials from anon, authenticated;

create table if not exists public.venezia_login_attempts (
  id           bigserial primary key,
  attempt_key  text not null,
  attempted_at timestamptz not null default now()
);
create index if not exists venezia_login_attempts_key_idx on public.venezia_login_attempts (attempt_key, attempted_at desc);
alter table public.venezia_login_attempts enable row level security;
revoke all on public.venezia_login_attempts from anon, authenticated;
revoke all on sequence public.venezia_login_attempts_id_seq from anon, authenticated;

-- Respaldo temporal (solo para dar marcha atrás en la primera semana).
create table if not exists public.venezia_password_rollback (
  entity_type text not null,
  entity_id   text not null,
  plain_value text,
  saved_at    timestamptz not null default now(),
  primary key (entity_type, entity_id)
);
alter table public.venezia_password_rollback enable row level security;
revoke all on public.venezia_password_rollback from anon, authenticated;

-- ---------- 2. Utilidades ----------
create or replace function public.venezia_hash_password(p_plain text)
returns text language sql volatile security definer
set search_path = public, extensions
as $$ select extensions.crypt(p_plain, extensions.gen_salt('bf', 10)) $$;
revoke all on function public.venezia_hash_password(text) from public, anon, authenticated;

create or replace function public.venezia_store_credential(p_type text, p_id text, p_plain text)
returns void language plpgsql security definer
set search_path = public, extensions
as $$
begin
  if coalesce(btrim(p_plain), '') = '' or p_id is null then
    return;
  end if;
  insert into public.venezia_credentials (entity_type, entity_id, password_hash, updated_at)
  values (p_type, p_id, public.venezia_hash_password(btrim(p_plain)), now())
  on conflict (entity_type, entity_id)
  do update set password_hash = excluded.password_hash, updated_at = now();
end;
$$;
revoke all on function public.venezia_store_credential(text, text, text) from public, anon, authenticated;

-- Valor de una "Clave: valor" dentro de notas "A: x | B: y".
create or replace function public.venezia_note_value(p_notes text, p_key text)
returns text language sql immutable
as $$
  select nullif(btrim(substring(coalesce(p_notes, '') from (p_key || ':\s*([^|]*)'))), '')
$$;

-- Borra el valor de las claves con contraseña dentro de las notas.
create or replace function public.venezia_scrub_password_notes(p_notes text)
returns text language sql immutable
as $$
  select case when p_notes is null then null else
    regexp_replace(p_notes, '(Password Mi Venezia|Contraseña temporal):[^|]*', '\1: ', 'g')
  end
$$;

-- ---------- 3. Cifrado automático al guardar ----------
create or replace function public.venezia_protect_internal_user()
returns trigger language plpgsql security definer
set search_path = public, extensions
as $$
begin
  if coalesce(btrim(new.password), '') <> '' then
    perform public.venezia_store_credential('staff_user', new.id::text, new.password);
  end if;
  new.password := '';
  return new;
end;
$$;

create or replace function public.venezia_protect_student()
returns trigger language plpgsql security definer
set search_path = public, extensions
as $$
declare
  v_plain text := coalesce(nullif(btrim(new.password), ''), public.venezia_note_value(new.notes, 'Password Mi Venezia'));
begin
  if coalesce(v_plain, '') <> '' then
    perform public.venezia_store_credential('student', new.id::text, v_plain);
  end if;
  new.password := '';
  new.notes := public.venezia_scrub_password_notes(new.notes);
  return new;
end;
$$;

create or replace function public.venezia_protect_portal_profile()
returns trigger language plpgsql security definer
set search_path = public, extensions
as $$
begin
  if coalesce(btrim(new.portal_password), '') <> '' then
    perform public.venezia_store_credential('portal_profile', new.student_id::text, new.portal_password);
  end if;
  new.portal_password := '';
  new.notes := public.venezia_scrub_password_notes(new.notes);
  return new;
end;
$$;

create or replace function public.venezia_protect_staff_notes()
returns trigger language plpgsql security definer
set search_path = public, extensions
as $$
begin
  new.notes := public.venezia_scrub_password_notes(new.notes);
  return new;
end;
$$;

-- ---------- 4. Funciones para entrar (las usa el sistema) ----------
create or replace function public.venezia_attempts_locked(p_key text)
returns boolean language sql stable security definer
set search_path = public
as $$
  select count(*) >= 8 from public.venezia_login_attempts
  where attempt_key = p_key and attempted_at > now() - interval '15 minutes'
$$;
revoke all on function public.venezia_attempts_locked(text) from public, anon, authenticated;

-- Personal: usuario + contraseña → {ok, user_id} | {ok:false, reason}
create or replace function public.venezia_verify_staff_login(p_username text, p_password text)
returns jsonb language plpgsql volatile security definer
set search_path = public, extensions
as $$
declare
  v_key  text := 'staff:' || lower(btrim(coalesce(p_username, '')));
  v_user record;
  v_hash text;
begin
  if public.venezia_attempts_locked(v_key) then
    return jsonb_build_object('ok', false, 'reason', 'locked');
  end if;
  select id::text as id into v_user from public.internal_users
   where username = btrim(p_username) and status = 'Activo' and role <> 'Alumna'
   limit 1;
  if v_user.id is not null then
    select password_hash into v_hash from public.venezia_credentials
     where entity_type = 'staff_user' and entity_id = v_user.id;
  end if;
  if v_hash is not null and v_hash = extensions.crypt(coalesce(p_password, ''), v_hash) then
    delete from public.venezia_login_attempts where attempt_key = v_key;
    return jsonb_build_object('ok', true, 'user_id', v_user.id);
  end if;
  insert into public.venezia_login_attempts (attempt_key) values (v_key);
  return jsonb_build_object('ok', false, 'reason', 'invalid');
end;
$$;

-- Alumna: el sistema ya encontró las alumnas que coinciden con el teléfono;
-- la base dice cuáles tienen esa contraseña.
create or replace function public.venezia_verify_student_login(p_identifier text, p_student_ids text[], p_password text)
returns jsonb language plpgsql volatile security definer
set search_path = public, extensions
as $$
declare
  v_key   text := 'student:' || regexp_replace(coalesce(p_identifier, ''), '\D', '', 'g');
  v_match text[];
begin
  if public.venezia_attempts_locked(v_key) then
    return jsonb_build_object('ok', false, 'reason', 'locked', 'student_ids', '[]'::jsonb);
  end if;
  select coalesce(array_agg(distinct c.entity_id), '{}') into v_match
    from public.venezia_credentials c
   where c.entity_type in ('student', 'portal_profile')
     and c.entity_id = any (coalesce(p_student_ids, '{}'))
     and c.password_hash = extensions.crypt(btrim(coalesce(p_password, '')), c.password_hash);
  if array_length(v_match, 1) is null then
    insert into public.venezia_login_attempts (attempt_key) values (v_key);
    return jsonb_build_object('ok', false, 'reason', 'invalid', 'student_ids', '[]'::jsonb);
  end if;
  delete from public.venezia_login_attempts where attempt_key = v_key;
  return jsonb_build_object('ok', true, 'student_ids', to_jsonb(v_match));
end;
$$;

-- Alumna cambia su contraseña (pide la actual).
create or replace function public.venezia_change_student_password(p_student_id text, p_current text, p_new text)
returns jsonb language plpgsql volatile security definer
set search_path = public, extensions
as $$
declare
  v_ok jsonb;
begin
  if length(btrim(coalesce(p_new, ''))) < 6 then
    return jsonb_build_object('ok', false, 'reason', 'too_short');
  end if;
  v_ok := public.venezia_verify_student_login(p_student_id, array[p_student_id], p_current);
  if not (v_ok ->> 'ok')::boolean then
    return v_ok;
  end if;
  perform public.venezia_store_credential('student', p_student_id, p_new);
  perform public.venezia_store_credential('portal_profile', p_student_id, p_new);
  return jsonb_build_object('ok', true);
end;
$$;

revoke all on function public.venezia_verify_staff_login(text, text) from public;
revoke all on function public.venezia_verify_student_login(text, text[], text) from public;
revoke all on function public.venezia_change_student_password(text, text, text) from public;
grant execute on function public.venezia_verify_staff_login(text, text) to anon, authenticated;
grant execute on function public.venezia_verify_student_login(text, text[], text) to anon, authenticated;
grant execute on function public.venezia_change_student_password(text, text, text) to anon, authenticated;

-- ---------- 5. El historial de cambios tampoco guarda contraseñas en notas ----------
create or replace function public.venezia_audit_scrub(p jsonb)
returns jsonb language sql immutable
as $$
  select case
    when p is null then null
    when p ? 'notes' then jsonb_set(p, '{notes}', to_jsonb(public.venezia_scrub_password_notes(p ->> 'notes')))
    else p end
$$;

create or replace function public.venezia_audit_row()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
declare
  secret_columns text[] := array['password', 'portal_password'];
  old_json jsonb;
  new_json jsonb;
  headers  jsonb;
  diff     text[];
begin
  if tg_op in ('UPDATE', 'DELETE') then
    old_json := public.venezia_audit_scrub(to_jsonb(old) - secret_columns);
  end if;
  if tg_op in ('INSERT', 'UPDATE') then
    new_json := public.venezia_audit_scrub(to_jsonb(new) - secret_columns);
  end if;

  if tg_op = 'UPDATE' then
    select array_agg(key order by key) into diff
    from jsonb_each(to_jsonb(new)) n
    where n.value is distinct from to_jsonb(old) -> n.key;
    if diff is null or diff <@ array['updated_at'] then
      return new;
    end if;
  end if;

  begin
    headers := nullif(current_setting('request.headers', true), '')::jsonb;
  exception when others then
    headers := null;
  end;

  insert into public.audit_log (table_name, operation, row_id, old_data, new_data, changed_fields, client_info)
  values (
    tg_table_name, tg_op,
    coalesce(new_json ->> 'id', old_json ->> 'id'),
    old_json, new_json, diff,
    case when headers is null then null else jsonb_build_object(
      'user_agent', headers ->> 'user-agent',
      'ip', coalesce(headers ->> 'x-forwarded-for', headers ->> 'x-real-ip'),
      'origin', headers ->> 'origin'
    ) end
  );

  if tg_op = 'DELETE' then
    return old;
  end if;
  return new;
end;
$$;

update public.audit_log
   set old_data = public.venezia_audit_scrub(old_data),
       new_data = public.venezia_audit_scrub(new_data)
 where coalesce(old_data ->> 'notes', '') ~ '(Password Mi Venezia|Contraseña temporal):\s*[^|\s]'
    or coalesce(new_data ->> 'notes', '') ~ '(Password Mi Venezia|Contraseña temporal):\s*[^|\s]';

-- ---------- 6. Respaldo temporal + activar cifrado + migrar ----------
insert into public.venezia_password_rollback (entity_type, entity_id, plain_value)
select 'staff_user', id::text, password from public.internal_users where coalesce(password, '') <> ''
on conflict do nothing;
insert into public.venezia_password_rollback (entity_type, entity_id, plain_value)
select 'student', id::text, coalesce(nullif(password, ''), public.venezia_note_value(notes, 'Password Mi Venezia'))
  from public.students
 where coalesce(nullif(password, ''), public.venezia_note_value(notes, 'Password Mi Venezia')) is not null
on conflict do nothing;
insert into public.venezia_password_rollback (entity_type, entity_id, plain_value)
select 'portal_profile', student_id::text, portal_password from public.student_portal_profiles where coalesce(portal_password, '') <> ''
on conflict do nothing;

drop trigger if exists venezia_protect on public.internal_users;
create trigger venezia_protect before insert or update on public.internal_users
  for each row execute function public.venezia_protect_internal_user();
drop trigger if exists venezia_protect on public.students;
create trigger venezia_protect before insert or update on public.students
  for each row execute function public.venezia_protect_student();
drop trigger if exists venezia_protect on public.student_portal_profiles;
create trigger venezia_protect before insert or update on public.student_portal_profiles
  for each row execute function public.venezia_protect_portal_profile();
drop trigger if exists venezia_protect on public.staff;
create trigger venezia_protect before insert or update on public.staff
  for each row execute function public.venezia_protect_staff_notes();

update public.internal_users set password = password where coalesce(password, '') <> '';
update public.students set notes = notes
 where coalesce(password, '') <> '' or coalesce(notes, '') ~ 'Password Mi Venezia:\s*[^|\s]';
update public.student_portal_profiles set notes = notes
 where coalesce(portal_password, '') <> '' or coalesce(notes, '') ~ 'Password Mi Venezia:\s*[^|\s]';
update public.staff set notes = notes where coalesce(notes, '') ~ 'Contraseña temporal:\s*[^|\s]';

-- ---------- 7. Verificación (debe salir: 0 contraseñas visibles) ----------
select
  (select count(*) from public.internal_users where coalesce(password, '') <> '') as personal_visibles,
  (select count(*) from public.students where coalesce(password, '') <> '' or coalesce(notes, '') ~ 'Password Mi Venezia:\s*[^|\s]') as alumnas_visibles,
  (select count(*) from public.student_portal_profiles where coalesce(portal_password, '') <> '') as perfiles_visibles,
  (select count(*) from public.staff where coalesce(notes, '') ~ 'Contraseña temporal:\s*[^|\s]') as notas_personal_visibles,
  (select count(*) from public.venezia_credentials where entity_type = 'staff_user') as cifradas_personal,
  (select count(*) from public.venezia_credentials where entity_type = 'student') as cifradas_alumnas,
  (select count(*) from public.venezia_credentials where entity_type = 'portal_profile') as cifradas_perfiles;

-- =====================================================================
-- MARCHA ATRÁS (solo si algo falla en la primera semana):
--   drop trigger if exists venezia_protect on public.internal_users;
--   drop trigger if exists venezia_protect on public.students;
--   drop trigger if exists venezia_protect on public.student_portal_profiles;
--   drop trigger if exists venezia_protect on public.staff;
--   update public.internal_users u set password = r.plain_value from public.venezia_password_rollback r
--    where r.entity_type = 'staff_user' and r.entity_id = u.id::text;
--   update public.students s set password = r.plain_value from public.venezia_password_rollback r
--    where r.entity_type = 'student' and r.entity_id = s.id::text;
--   update public.student_portal_profiles p set portal_password = r.plain_value from public.venezia_password_rollback r
--    where r.entity_type = 'portal_profile' and r.entity_id = p.student_id::text;
--
-- A LOS 7 DÍAS, SI TODO VA BIEN (obligatorio):
--   drop table public.venezia_password_rollback;
-- =====================================================================
