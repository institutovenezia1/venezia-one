-- =====================================================================
-- Venezia One · Blindaje Etapa 0 · Historial de cambios (audit log)
-- 04/dic/2026 · Aprobado por: CEO (luz verde pendiente)
--
-- Qué hace:
--   Cada vez que se crea, cambia o borra un registro en las tablas clave,
--   la base guarda una copia de "cómo estaba" y "cómo quedó", con fecha,
--   hora y desde qué navegador/IP se hizo.
--   Con esto, algo como lo del 3/dic (89 pagos reescritos en 47 s) se ve
--   y se puede revertir registro por registro.
--
-- Seguridad:
--   * Las contraseñas NO se copian al historial.
--   * La llave pública del sitio NO puede leer, cambiar ni borrar el
--     historial (RLS activado sin permisos para anon/authenticated).
--   * Solo se consulta desde el panel de Supabase (SQL Editor).
--
-- No cambia ningún dato existente. Se puede quitar con el bloque
-- "PARA DESHACER" al final.
-- =====================================================================

create table if not exists public.audit_log (
  id          bigserial primary key,
  changed_at  timestamptz not null default now(),
  table_name  text not null,
  operation   text not null,               -- INSERT | UPDATE | DELETE
  row_id      text,
  old_data    jsonb,
  new_data    jsonb,
  changed_fields text[],
  client_info jsonb                        -- navegador / IP que hizo el cambio
);

create index if not exists audit_log_changed_at_idx on public.audit_log (changed_at desc);
create index if not exists audit_log_table_row_idx  on public.audit_log (table_name, row_id);

alter table public.audit_log enable row level security;
revoke all on public.audit_log from anon, authenticated;
revoke all on sequence public.audit_log_id_seq from anon, authenticated;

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
    old_json := to_jsonb(old) - secret_columns;
  end if;
  if tg_op in ('INSERT', 'UPDATE') then
    new_json := to_jsonb(new) - secret_columns;
  end if;

  if tg_op = 'UPDATE' then
    -- Campos que cambiaron. Si cambió una contraseña se anota solo el nombre
    -- del campo ("password"), nunca el valor.
    select array_agg(key order by key) into diff
    from jsonb_each(to_jsonb(new)) n
    where n.value is distinct from to_jsonb(old) -> n.key;
    -- Guardado sin cambios reales (p. ej. solo updated_at): no se registra.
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
    tg_table_name,
    tg_op,
    coalesce(new_json ->> 'id', old_json ->> 'id'),
    old_json,
    new_json,
    diff,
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

revoke all on function public.venezia_audit_row() from public, anon, authenticated;

do $$
declare
  t text;
begin
  foreach t in array array[
    'students',
    'student_payments',
    'finance_records',
    'attendance_records',
    'internal_users',
    'student_portal_profiles',
    'staff',
    'prospects'
  ] loop
    if to_regclass('public.' || t) is not null then
      execute format('drop trigger if exists venezia_audit on public.%I', t);
      execute format(
        'create trigger venezia_audit after insert or update or delete on public.%I
           for each row execute function public.venezia_audit_row()', t);
    end if;
  end loop;
end $$;

-- ---------------------------------------------------------------------
-- CONSULTAS ÚTILES (copiar en el SQL Editor de Supabase):
--
-- Últimos 50 cambios:
--   select changed_at at time zone 'America/Mexico_City' as hora_mx,
--          table_name, operation, row_id, changed_fields, client_info
--   from audit_log order by changed_at desc limit 50;
--
-- Minutos con muchos cambios (guardados masivos sospechosos):
--   select date_trunc('minute', changed_at) as minuto, table_name, count(*)
--   from audit_log group by 1, 2 having count(*) > 10 order by 1 desc;
--
-- Historial de un registro de pago:
--   select changed_at, operation, old_data->>'notes' as antes, new_data->>'notes' as despues
--   from audit_log where table_name = 'student_payments' and row_id = '<id>'
--   order by changed_at;
--
-- ---------------------------------------------------------------------
-- PARA DESHACER (solo si hiciera falta):
--   do $$ declare t text; begin
--     foreach t in array array['students','student_payments','finance_records',
--       'attendance_records','internal_users','student_portal_profiles','staff','prospects'] loop
--       execute format('drop trigger if exists venezia_audit on public.%I', t);
--     end loop; end $$;
--   drop function if exists public.venezia_audit_row();
--   -- (la tabla audit_log se conserva; borrarla solo si el CEO lo pide)
-- =====================================================================
