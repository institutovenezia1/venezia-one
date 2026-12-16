(function () {
  var SUPABASE_URL = "https://cvcmvvfobuelmvobsvue.supabase.co";
  var SUPABASE_KEY = "sb_publishable_yUaiuhQG_TQKiuqFSGDF5A_Wc5L90zR";
  var SESSION_KEY = "venezia-one-v2-mi-venezia-v2-session";
  var LEGACY_STUDENTS_KEY = "venezia-one-v2-altas";
  var LEGACY_PAYMENTS_KEY = "venezia-one-v2-pagos";
  var LEGACY_ATTENDANCE_KEY = "venezia-one-v2-asistencias";
  var LEGACY_FINANCE_KEY = "venezia-one-v2-finanzas";
  var LEGACY_STAFF_KEY = "venezia-one-v2-staff";
  var LEGACY_USERS_KEY = "venezia-one-v2-internal-users";
  var OFFICIAL_WHATSAPP_LOCAL_NUMBER = "2464663437";
  var OFFICIAL_WHATSAPP_NUMBER = "522464663437";
  var SUPPORT_WHATSAPP = OFFICIAL_WHATSAPP_NUMBER;
  var TLAXCALA_WEEKDAY_DIRECTOR_WHATSAPP = OFFICIAL_WHATSAPP_LOCAL_NUMBER;
  var TLAXCALA_WEEKEND_DIRECTOR_WHATSAPP = "2461379504";
  var DEFAULT_ATTENDANCE_SESSION_COUNT = 16;
  var STANDARD_COURSE_SESSION_COUNT = 20;
  var BARBERIA_COURSE_SESSION_COUNT = 24;
  var LEGACY_BARBERIA_SESSION_COUNT = 20;
  var EXTENDED_DURATION_CUTOFF_DATE = "2026-07-26";
  var EXTENDED_DURATION_STUDENT_NAMES = {
    "valeria perez perez": true,
    "alexandra daniela salazar aguilar": true,
    "luz gabriela sanchez leon": true,
    "ariana rodriguez flores": true,
    "alison abril hernandez roman": true,
    "liliana sanchez bueno": true,
    "aaron hernandez aguilar": true,
    "yoselin perez papalotzi": true,
    "denis meneses vasquez": true,
    "juliet perez rojas": true,
    "adelaida azucena jimenez perez": true,
    "montserrat torres ortega": true,
    "cynthia jefte nava mazon": true
  };
  // Misma referencia de Pagos: cada concepto vence en la sesión marcada.
  var PAYMENT_CALENDAR_RULES = [
    { field: "mensualidad1", label: "Mensualidad 1", shortLabel: "Men1", sessionIndex: 0, amountField: "mensualidad1Amount", amountType: "monthly" },
    { field: "mensualidad2", label: "Mensualidad 2", shortLabel: "Men2", sessionIndex: 3, amountField: "mensualidad2Amount", amountType: "monthly" },
    { field: "certificadoP1", label: "Certificado C1", shortLabel: "C1", sessionIndex: 4, amountField: "certificadoP1Amount", amountType: "certificate" },
    { field: "mensualidad3", label: "Mensualidad 3", shortLabel: "Men3", sessionIndex: 7, amountField: "mensualidad3Amount", amountType: "monthly" },
    { field: "certificadoP2", label: "Certificado C2", shortLabel: "C2", sessionIndex: 8, amountField: "certificadoP2Amount", amountType: "certificate" },
    { field: "mensualidad4", label: "Mensualidad 4", shortLabel: "Men4", sessionIndex: 11, amountField: "mensualidad4Amount", amountType: "monthly" },
    { field: "mensualidad5", label: "Mensualidad 5", shortLabel: "Men5", sessionIndex: 15, amountField: "mensualidad5Amount", amountType: "monthly" },
    { field: "mensualidad6", label: "Mensualidad 6", shortLabel: "Men6", sessionIndex: 19, amountField: "mensualidad6Amount", amountType: "monthly", onlySixthMonth: true }
  ];
  // Monto esperado de certificado (CEO, 12/dic/2026): el registro de pagos no
  // guarda cuánto cuesta C1/C2, así que el portal no mostraba monto. Se usa la
  // misma tarifa que Pagos en el sistema interno (CERTIFICATE_PAYMENT_EXPECTED_AMOUNTS
  // en app.js): C1 $1,500 y C2 $1,200. Si algún día se guarda un monto propio de
  // la alumna (certificate_p1_amount / certificate_p2_amount), ese manda.
  var CERTIFICATE_EXPECTED_AMOUNTS = {
    certificadoP1: "1500",
    certificadoP2: "1200"
  };
  // Moratorio automático por atraso de pago (misma regla de negocio que
  // app.js/Pagos): $100 por cada día de atraso, con un margen hasta el
  // mediodía (hora Ciudad de México) del día de vencimiento. Ver
  // getStudentLateFeeSummary más abajo.
  // Moratorio (CEO, 02/dic/2026): $50 por día de atraso, sin tope (se sigue
  // acumulando hasta cubrir el pago), y empieza a correr cuando termina la
  // clase de la alumna el día de pago (misma regla que Pagos en app.js).
  var LATE_FEE_DAILY_AMOUNT = 50;
  var LATE_FEE_GRACE_CUTOFF_HOUR = 12;
  var LATE_FEE_RULE_TEXT = "$50 diarios";
  var STUDENT_DOCUMENT_REQUIREMENTS = [
    "Reglamento Oficial 2027",
    "Carta Compromiso de Inscripción",
    "Acta de nacimiento",
    "CURP",
    "INE",
    "Comprobante de domicilio",
    "Comprobante de último grado de estudios"
  ];
  var DOCUMENT_DOWNLOADS = [
    { label: "Descargar Reglamento Oficial 2027", href: "/images/mi-venezia-v2/REGLAMENTO_OFICIAL_2027.pdf?v=20261202-recargo" },
    { label: "Descargar Carta Compromiso de Inscripción", href: "/images/mi-venezia-v2/Carta_Compromiso_de_Inscripcion_-_Instituto_Venezia.pdf?v=20261120" }
  ];
  var BOOTSTRAP_DIRECTORS = [
    { branch: "Tlaxcala", scheduleType: "weekday", phone: TLAXCALA_WEEKDAY_DIRECTOR_WHATSAPP },
    { branch: "Tlaxcala", scheduleType: "weekend", phone: TLAXCALA_WEEKEND_DIRECTOR_WHATSAPP }
  ];

  var state = {
    debug: false,
    students: [],
    profiles: [],
    studentsLoaded: false,
    studentsLoading: false,
    studentsSource: "pendiente",
    loginBusy: false,
    lastLoginAt: 0,
    currentStudent: null,
    courseSelectCandidates: null,
    details: null,
    debugInfo: {
      userAgent: "",
      dataSourceLoaded: false,
      studentsReviewed: 0,
      capturedUser: "",
      normalizedUser: "",
      passwordLength: 0,
      matchFound: false,
      matchedStudent: "",
      dashboardOpened: false,
      errors: []
    }
  };

  function byId(id) {
    return document.getElementById(id);
  }

  function text(value) {
    return String(value == null ? "" : value).trim();
  }

  function escapeHtml(value) {
    return String(value == null ? "" : value).replace(/[&<>"']/g, function (character) {
      return {
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;"
      }[character];
    });
  }

  function stripDiacritics(value) {
    var normalized = String(value || "");
    try {
      if (typeof normalized.normalize === "function") {
        return normalized.normalize("NFD").replace(/[\u0300-\u036f]/g, "");
      }
    } catch (error) {
      addDebugError("normalize: " + getErrorMessage(error));
    }
    return normalized
      .replace(/[áàäâ]/gi, "a")
      .replace(/[éèëê]/gi, "e")
      .replace(/[íìïî]/gi, "i")
      .replace(/[óòöô]/gi, "o")
      .replace(/[úùüû]/gi, "u")
      .replace(/[ñ]/gi, "n");
  }

  function normalizeLoose(value) {
    return stripDiacritics(value)
      .replace(/[\u200B-\u200D\uFEFF]/g, "")
      .trim()
      .toLowerCase()
      .replace(/\s+/g, " ");
  }

  function normalizeIdentifier(value) {
    var normalized = normalizeLoose(value);
    var compact = normalized.replace(/\s+/g, "");
    var numeric = compact.replace(/\D/g, "");
    if (numeric.length >= 7) {
      return numeric;
    }
    return compact;
  }

  function normalizePassword(value) {
    return String(value || "").replace(/[\u200B-\u200D\uFEFF]/g, "").trim();
  }

  function normalizePhone(value) {
    var digits = String(value || "").replace(/\D/g, "");
    if (digits.length === 10) {
      return "52" + digits;
    }
    if (digits.length === 12 && digits.indexOf("52") === 0) {
      return digits;
    }
    return digits;
  }

  function identifiersMatch(inputIdentifier, candidateIdentifier) {
    var inputDigits;
    var candidateDigits;
    if (!inputIdentifier || !candidateIdentifier) {
      return false;
    }
    if (inputIdentifier === candidateIdentifier) {
      return true;
    }
    inputDigits = String(inputIdentifier).replace(/\D/g, "");
    candidateDigits = String(candidateIdentifier).replace(/\D/g, "");
    if (inputDigits.length >= 10 && candidateDigits.length >= 10) {
      return inputDigits.slice(-10) === candidateDigits.slice(-10);
    }
    return false;
  }

  function getErrorMessage(error) {
    if (!error) {
      return "Error desconocido";
    }
    return error.message || error.details || error.hint || String(error);
  }

  function getQueryFlag(name) {
    var query = window.location.search || "";
    var pattern = new RegExp("(?:^|[?&])" + name + "=(1|true|yes)(?:&|$)", "i");
    return pattern.test(query);
  }

  function readStorage(key, fallback) {
    var raw = "";
    try {
      raw = window.localStorage ? window.localStorage.getItem(key) : "";
      if (!raw) {
        return fallback;
      }
      return JSON.parse(raw);
    } catch (error) {
      addDebugError("storage " + key + ": " + getErrorMessage(error));
      return fallback;
    }
  }

  function getSessionStorage() {
    try {
      if (!window.sessionStorage) {
        return null;
      }
      window.sessionStorage.setItem("__mv2_probe", "1");
      window.sessionStorage.removeItem("__mv2_probe");
      return window.sessionStorage;
    } catch (error) {
      return null;
    }
  }

  function saveSession(student) {
    var storage = getSessionStorage();
    var payload = {
      studentId: student.id || "",
      savedAt: new Date().toISOString ? new Date().toISOString() : String(new Date())
    };
    if (storage) {
      try {
        storage.setItem(SESSION_KEY, JSON.stringify(payload));
      } catch (error) {
        addDebugError("saveSession: " + getErrorMessage(error));
      }
    }
  }

  function readSession() {
    var storage = getSessionStorage();
    var raw = "";
    if (!storage) {
      return null;
    }
    try {
      raw = storage.getItem(SESSION_KEY) || "";
      return raw ? JSON.parse(raw) : null;
    } catch (error) {
      addDebugError("readSession: " + getErrorMessage(error));
      return null;
    }
  }

  function clearSession() {
    var storage = getSessionStorage();
    if (storage) {
      try {
        storage.removeItem(SESSION_KEY);
      } catch (error) {
        addDebugError("clearSession: " + getErrorMessage(error));
      }
    }
  }

  function setFeedback(message, tone) {
    var element = byId("loginFeedback");
    if (!element) {
      return;
    }
    element.textContent = message || "";
    element.setAttribute("data-tone", tone || "info");
  }

  function clearRuntimeMessage() {
    var box = byId("runtimeErrorBox");
    if (box) {
      box.hidden = true;
      box.textContent = "";
    }
  }

  function setLoginBusy(isBusy, label) {
    var button = byId("loginButton");
    state.loginBusy = isBusy;
    if (!button) {
      return;
    }
    if (!button.getAttribute("data-default-label")) {
      button.setAttribute("data-default-label", button.textContent || "Ingresar");
    }
    button.disabled = !!isBusy;
    button.textContent = isBusy ? (label || "Validando...") : (button.getAttribute("data-default-label") || "Ingresar");
  }

  function showRuntimeError(message, error) {
    var box = byId("runtimeErrorBox");
    var fullMessage = message || "Ocurrió un error, pero el portal sigue disponible.";
    if (error) {
      addDebugError(fullMessage + ": " + getErrorMessage(error));
    }
    if (box) {
      box.hidden = false;
      box.textContent = fullMessage;
    }
    setFeedback(fullMessage, "error");
    updateDebug();
  }

  function addDebugError(message) {
    state.debugInfo.errors.push(String(message || "Error"));
    if (state.debugInfo.errors.length > 12) {
      state.debugInfo.errors.shift();
    }
  }

  function updateDebug() {
    var panel = byId("debugPanel");
    var log = byId("debugLog");
    var info = state.debugInfo;
    if (!state.debug || !panel || !log) {
      return;
    }
    panel.hidden = false;
    log.textContent =
      "userAgent: " + info.userAgent + "\n" +
      "fuente de datos cargada: " + (info.dataSourceLoaded ? "si" : "no") + "\n" +
      "fuente: " + state.studentsSource + "\n" +
      "alumnos cargados: " + state.students.length + "\n" +
      "alumnos revisados: " + info.studentsReviewed + "\n" +
      "usuario capturado: " + info.capturedUser + "\n" +
      "usuario normalizado: " + info.normalizedUser + "\n" +
      "longitud de contraseña: " + info.passwordLength + "\n" +
      "match encontrado: " + (info.matchFound ? "si" : "no") + "\n" +
      "alumno encontrado: " + info.matchedStudent + "\n" +
      "dashboard abierto: " + (info.dashboardOpened ? "si" : "no") + "\n" +
      "errores: " + (info.errors.length ? info.errors.join(" | ") : "sin errores");
  }

  function requestJson(path, callback) {
    var xhr;
    var url = SUPABASE_URL + "/rest/v1/" + path;
    if (window.XMLHttpRequest) {
      xhr = new XMLHttpRequest();
      xhr.open("GET", url, true);
      xhr.setRequestHeader("apikey", SUPABASE_KEY);
      xhr.setRequestHeader("Authorization", "Bearer " + SUPABASE_KEY);
      xhr.setRequestHeader("Accept", "application/json");
      xhr.timeout = 22000;
      xhr.onreadystatechange = function () {
        var data;
        if (xhr.readyState !== 4) {
          return;
        }
        if (xhr.status >= 200 && xhr.status < 300) {
          try {
            data = JSON.parse(xhr.responseText || "[]");
            callback(null, data);
          } catch (error) {
            callback(error, []);
          }
          return;
        }
        callback(new Error("Supabase HTTP " + xhr.status + " en " + path), []);
      };
      xhr.ontimeout = function () {
        callback(new Error("Tiempo agotado leyendo " + path), []);
      };
      xhr.onerror = function () {
        callback(new Error("No se pudo conectar con Supabase"), []);
      };
      xhr.send();
      return;
    }
    if (window.fetch) {
      window.fetch(url, {
        headers: {
          apikey: SUPABASE_KEY,
          Authorization: "Bearer " + SUPABASE_KEY,
          Accept: "application/json"
        }
      })
        .then(function (response) {
          if (!response.ok) {
            throw new Error("Supabase HTTP " + response.status + " en " + path);
          }
          return response.json();
        })
        .then(function (data) {
          callback(null, data || []);
        })
        .catch(function (error) {
          callback(error, []);
        });
      return;
    }
    callback(new Error("Este navegador no tiene XMLHttpRequest ni fetch."), []);
  }

  function buildQuery(params) {
    var parts = [];
    var key;
    for (key in params) {
      if (Object.prototype.hasOwnProperty.call(params, key) && params[key] !== null && params[key] !== undefined) {
        parts.push(encodeURIComponent(key) + "=" + encodeURIComponent(String(params[key])));
      }
    }
    return parts.join("&");
  }

  function selectTable(table, params, callback) {
    requestJson(table + "?" + buildQuery(params || { select: "*" }), callback);
  }

  function extractMetadata(notes, label) {
    var source = String(notes || "");
    var segments = source.split(" | ");
    var prefix = label + ": ";
    var index;
    for (index = 0; index < segments.length; index += 1) {
      if (segments[index].indexOf(prefix) === 0) {
        return segments[index].slice(prefix.length).trim();
      }
    }
    return "";
  }

  function metadataAny(notes, labels) {
    var index;
    var value;
    for (index = 0; index < labels.length; index += 1) {
      value = extractMetadata(notes, labels[index]);
      if (value) {
        return value;
      }
    }
    return "";
  }

  function getDocumentKey(value) {
    return normalizeLoose(value);
  }

  function parseDocumentList(value) {
    var rawItems = Array.isArray(value) ? value : String(value || "").split(",");
    var canonical = {};
    var aliases = {};
    var seen = {};
    var items = [];
    var index;
    var item;
    var key;

    for (index = 0; index < STUDENT_DOCUMENT_REQUIREMENTS.length; index += 1) {
      canonical[getDocumentKey(STUDENT_DOCUMENT_REQUIREMENTS[index])] = STUDENT_DOCUMENT_REQUIREMENTS[index];
    }

    aliases[getDocumentKey("INE / identificación oficial")] = ["INE"];
    aliases[getDocumentKey("Comprobante de estudios")] = ["Comprobante de último grado de estudios"];
    aliases[getDocumentKey("Reglamento / contrato firmado")] = ["Reglamento Oficial 2027", "Carta Compromiso de Inscripción"];
    aliases[getDocumentKey("Reglamento firmado")] = ["Reglamento Oficial 2027"];
    aliases[getDocumentKey("Contrato firmado")] = ["Carta Compromiso de Inscripción"];
    aliases[getDocumentKey("Contrato de inscripción")] = ["Carta Compromiso de Inscripción"];
    // Nombres anteriores (antes del 19/nov/2026).
    aliases[getDocumentKey("Reglamento interno")] = ["Reglamento Oficial 2027"];
    aliases[getDocumentKey("Contrato de alumno")] = ["Carta Compromiso de Inscripción"];

    for (index = 0; index < rawItems.length; index += 1) {
      item = text(rawItems[index]);
      if (!item || item === "-") {
        continue;
      }
      key = getDocumentKey(item);
      if (canonical[key]) {
        aliases[key] = [canonical[key]];
      }
      if (!aliases[key]) {
        continue;
      }
      aliases[key].forEach(function (documentName) {
        var documentKey = getDocumentKey(documentName);
        if (!documentKey || seen[documentKey]) {
          return;
        }
        seen[documentKey] = true;
        items.push(documentName);
      });
    }

    return items;
  }

  function normalizeDocumentationStatus(value) {
    var normalized = normalizeLoose(value);
    if (!normalized || normalized === "-") {
      return "";
    }
    if (normalized === "completa" || normalized === "completo") {
      return "Completa";
    }
    if (normalized === "parcial") {
      return "Parcial";
    }
    if (normalized === "incompleta" || normalized === "incompleto") {
      return "Incompleta";
    }
    return text(value);
  }

  function isConfirmed(value) {
    var normalized = normalizeLoose(value);
    return normalized === "si" || normalized === "true" || normalized === "confirmada" || normalized === "confirmado";
  }

  function studentFromRow(row) {
    var notes = row.notes || row.observaciones || "";
    var student = {
      id: text(row.id),
      nombre: text(row.full_name || row.nombre || row.fullName),
      telefono: text(row.phone || row.telefono),
      sucursal: text(row.branch || row.sucursal),
      curso: text(row.course || row.curso),
      horario: text(row.schedule || row.horario),
      fechaInicio: text(row.start_date || row.fechaInicio || row.fechaInscripcion || metadataAny(notes, ["Fecha de inicio", "Fecha de inscripción"])),
      diaClases: text(row.diaClases || extractMetadata(notes, "Día de clases")),
      accesoElegido: text(row.access_selected || row.accesoElegido),
      estado: text(row.status || row.estado || "Activa"),
      portalUser: text(row.portalUser || extractMetadata(notes, "Usuario Mi Venezia") || row.phone || row.telefono),
      portalPassword: text(row.password || row.portalPassword || extractMetadata(notes, "Password Mi Venezia")),
      profilePassword: "",
      correo: text(row.correo || extractMetadata(notes, "Correo")),
      direccion: text(row.direccion || extractMetadata(notes, "Dirección")),
      genero: text(row.genero || extractMetadata(notes, "Género")),
      tutor: text(row.tutor || extractMetadata(notes, "Tutor")),
      documentos: text(row.documentos || extractMetadata(notes, "Documentación")),
      documentosEntregados: parseDocumentList(row.documentosEntregados || extractMetadata(notes, "Documentos entregados")),
      metodoPago: text(row.metodoPago || extractMetadata(notes, "Método de pago")),
      mensualidad: text(row.mensualidad || extractMetadata(notes, "Mensualidad asignada")),
      colegiatura: text(row.colegiatura || extractMetadata(notes, "Colegiatura")),
      lecturaReglamento: isConfirmed(extractMetadata(notes, "Lectura reglamento")) || !!extractMetadata(notes, "Fecha lectura reglamento"),
      fechaLecturaReglamento: text(extractMetadata(notes, "Fecha lectura reglamento")),
      lecturaContrato: isConfirmed(extractMetadata(notes, "Lectura contrato")) || !!extractMetadata(notes, "Fecha lectura contrato"),
      fechaLecturaContrato: text(extractMetadata(notes, "Fecha lectura contrato")),
      lifecycleStatus: text(row.lifecycleStatus || extractMetadata(notes, "Estado operativo ciclo")),
      continuityStatus: text(row.continuityStatus || extractMetadata(notes, "Seguimiento continuidad")),
      nextCourse: text(row.nextCourse || extractMetadata(notes, "Curso siguiente")),
      lastMonthlyPaymentStatus: text(row.lastMonthlyPaymentStatus || extractMetadata(notes, "Última mensualidad del ciclo")),
      cambiosGrupo: text(row.cambiosGrupo || extractMetadata(notes, "Cambios de grupo")),
      createdAt: text(row.created_at || row.createdAt),
      notes: notes
    };
    return student;
  }

  function profileFromRow(row) {
    return {
      id: text(row.id),
      studentId: text(row.student_id || row.studentId),
      password: text(row.portal_password || row.password),
      updatedAt: text(row.updated_at || row.updatedAt)
    };
  }

  function applyProfiles(students, profiles) {
    var profileMap = {};
    var index;
    for (index = 0; index < profiles.length; index += 1) {
      if (profiles[index].studentId && profiles[index].password) {
        profileMap[profiles[index].studentId] = profiles[index].password;
      }
    }
    for (index = 0; index < students.length; index += 1) {
      students[index].profilePassword = profileMap[students[index].id] || "";
      if (!students[index].portalPassword && students[index].profilePassword) {
        students[index].portalPassword = students[index].profilePassword;
      }
    }
  }

  function loadStudents(callback) {
    if (state.studentsLoaded) {
      callback(null, state.students);
      return;
    }
    if (state.studentsLoading) {
      window.setTimeout(function () {
        loadStudents(callback);
      }, 180);
      return;
    }

    state.studentsLoading = true;
    state.studentsSource = "supabase";
    setFeedback("Cargando fuente de datos real...");
    updateDebug();

    selectTable("students", {
      select: "id,full_name,phone,branch,course,schedule,start_date,access_selected,password,status,source_prospect_id,notes,created_at",
      order: "created_at.desc"
    }, function (error, rows) {
      var localRows;
      if (error) {
        addDebugError("students: " + getErrorMessage(error));
        localRows = readStorage(LEGACY_STUDENTS_KEY, []);
        rows = localRows || [];
        state.studentsSource = rows.length ? "cache local" : "sin datos";
      }

      state.students = mapArray(rows, studentFromRow);
      selectTable("student_portal_profiles", {
        select: "id,student_id,portal_password,updated_at",
        order: "updated_at.desc"
      }, function (profileError, profileRows) {
        if (profileError) {
          addDebugError("student_portal_profiles: " + getErrorMessage(profileError));
          profileRows = [];
        }
        state.profiles = mapArray(profileRows || [], profileFromRow);
        applyProfiles(state.students, state.profiles);
        state.studentsLoaded = true;
        state.studentsLoading = false;
        state.debugInfo.dataSourceLoaded = state.students.length > 0;
        if (!error && state.studentsSource === "supabase") {
          state.studentsSource = "supabase";
        }
        setFeedback(state.students.length ? "Listo. Ingresa tus datos." : "No pudimos cargar alumnas en este momento.", state.students.length ? "info" : "error");
        updateDebug();
        callback(error && !state.students.length ? error : null, state.students);
      });
    });
  }

  function mapArray(items, mapper) {
    var result = [];
    var index;
    if (!items || !items.length) {
      return result;
    }
    for (index = 0; index < items.length; index += 1) {
      result.push(mapper(items[index]));
    }
    return result;
  }

  function isStudentDeleted(student) {
    var normalized = normalizeLoose(student && student.estado);
    return normalized === "eliminada" || normalized === "eliminado";
  }

  function getTodayDateKey() {
    return formatDateKey(new Date());
  }

  function isStudentExcludedFromDurationExtension(student) {
    var normalized = normalizeLoose(student && student.estado);
    return (
      !student ||
      isStudentDeleted(student) ||
      normalized === "baja temporal" ||
      normalized === "baja definitiva" ||
      normalized === "curso finalizado" ||
      normalized === "archivada" ||
      normalized === "archivado"
    );
  }

  function isExtendedDurationStudent(student) {
    return !!EXTENDED_DURATION_STUDENT_NAMES[normalizeLoose(student && student.nombre)];
  }

  function isPendingStartStudent(student) {
    // Misma regla que en app.js: fecha de corte fija (26/jul/2026), no "hoy".
    var startDate = normalizeLocalDateKey(student && student.fechaInicio);
    return !!(startDate && startDate >= EXTENDED_DURATION_CUTOFF_DATE && !isStudentExcludedFromDurationExtension(student));
  }

  function studentUsesExtendedDuration(student) {
    if (isStudentExcludedFromDurationExtension(student)) {
      return false;
    }
    return isExtendedDurationStudent(student) || isPendingStartStudent(student);
  }

  function getStudentLoginPriority(student) {
    var normalized = normalizeLoose(student && student.estado);
    if (!normalized || normalized === "activa" || normalized === "activo") {
      return 0;
    }
    if (normalized === "baja temporal") {
      return 1;
    }
    if (normalized === "curso finalizado") {
      return 2;
    }
    if (normalized === "baja definitiva") {
      return 3;
    }
    if (normalized === "eliminada" || normalized === "eliminado") {
      return 4;
    }
    return 0;
  }

  function compareStudentLoginCandidates(left, right) {
    var priorityDifference = getStudentLoginPriority(left) - getStudentLoginPriority(right);
    if (priorityDifference !== 0) {
      return priorityDifference;
    }
    return String(right && right.createdAt || "").localeCompare(String(left && left.createdAt || ""));
  }

  function getStudentStatusInfo(student) {
    var normalized = normalizeLoose(student && student.estado);
    if (normalized === "baja temporal") {
      return {
        key: "paused",
        label: "Baja temporal",
        badge: "Estado: Baja temporal",
        heroTitle: "Acceso en pausa temporal",
        notice: "Tu acceso se encuentra en pausa temporal. Si deseas reactivar tu curso, comunícate con Dirección.",
        intro: "Tu expediente permanece disponible para consulta de historial, pagos, clases, documentos y contacto.",
        courseLabel: "Curso en expediente",
        paymentCopy: "Historial de pagos registrados en tu expediente.",
        attendanceCopy: "Historial de clases y asistencias registradas."
      };
    }
    if (normalized === "baja definitiva") {
      return {
        key: "withdrawn",
        label: "Baja definitiva",
        badge: "Estado: Baja definitiva",
        heroTitle: "Expediente en historial",
        notice: "Tu curso fue dado de baja de forma definitiva. Si deseas más información o revisar tu expediente, comunícate con Dirección.",
        intro: "Puedes consultar tu historial visible de pagos, documentos y clases registradas.",
        courseLabel: "Curso en historial",
        paymentCopy: "Historial de pagos registrados en tu expediente.",
        attendanceCopy: "Historial de clases y asistencias registradas."
      };
    }
    if (normalized === "curso finalizado") {
      return {
        key: "completed",
        label: "Curso finalizado",
        badge: "Estado: Curso finalizado",
        heroTitle: "Curso finalizado",
        notice: "¡Felicidades! Has finalizado tu curso en Instituto Venezia.",
        intro: "Tu expediente queda disponible como historial académico y financiero.",
        courseLabel: "Curso finalizado",
        paymentCopy: "Historial de pagos del curso finalizado.",
        attendanceCopy: "Historial de asistencias del curso finalizado."
      };
    }
    if (normalized === "eliminada" || normalized === "eliminado") {
      return {
        key: "unavailable",
        label: "Acceso no disponible",
        badge: "Acceso no disponible",
        heroTitle: "Acceso no disponible",
        notice: "Tu acceso no está disponible. Comunícate con Dirección.",
        intro: "Comunícate con Dirección para revisar el estado de tu acceso.",
        courseLabel: "Estado del acceso",
        paymentCopy: "",
        attendanceCopy: ""
      };
    }
    return {
      key: "active",
      label: "Activa",
      badge: "Estado: Activa",
      heroTitle: safe(student && student.curso, "Tu curso Venezia"),
      notice: "",
      intro: "Resumen real de tu expediente en Venezia.",
      courseLabel: "Curso actual",
      paymentCopy: "Tu calendario de pagos: lo que ya cubriste y lo que sigue.",
      attendanceCopy: "Tus clases programadas y las asistencias registradas."
    };
  }

  // Solo las alumnas Activas generan y ven moratorio (CEO, 02/dic/2026):
  // baja temporal, baja definitiva y curso finalizado no.
  function shouldShowLateFeeNotice(statusInfo) {
    return Boolean(statusInfo && statusInfo.key === "active");
  }

  function formatLateFeeSummaryDetail(lateFeeSummary) {
    var parts = [];
    var index;
    var item;
    for (index = 0; index < lateFeeSummary.overdueConcepts.length; index += 1) {
      item = lateFeeSummary.overdueConcepts[index];
      parts.push(item.label + ": " + item.days + (item.days === 1 ? " día" : " días") + " de atraso (" + formatMoney(item.amount) + ")");
    }
    return parts.join(" · ");
  }

  function lateFeeNoticeHtml(statusInfo, lateFeeSummary, options) {
    var compactClass = options && options.compact ? " is-compact" : "";
    if (!shouldShowLateFeeNotice(statusInfo)) {
      return "";
    }
    if (lateFeeSummary && lateFeeSummary.hasLateFee) {
      return (
        '<section class="mv2-late-fee-alert is-active' + compactClass + '" role="alert" aria-label="Cargo moratorio activo por atraso de pago">' +
        '<span class="mv2-late-fee-alert-icon" aria-hidden="true">&#9888;</span>' +
        '<div class="mv2-late-fee-alert-copy">' +
        '<strong>Tienes un cargo moratorio activo: ' + escapeHtml(formatMoney(lateFeeSummary.totalAmount)) + '</strong>' +
        '<p>' + escapeHtml(formatLateFeeSummaryDetail(lateFeeSummary)) + '. Se sigue acumulando ' + LATE_FEE_RULE_TEXT + ' hasta cubrir el pago pendiente, tal como está estipulado en el Reglamento Oficial 2027.</p>' +
        '</div>' +
        '</section>'
      );
    }
    return (
      '<section class="mv2-late-fee-alert' + compactClass + '" role="note" aria-label="Aviso importante sobre moratorio por atraso de pago">' +
      '<span class="mv2-late-fee-alert-icon" aria-hidden="true">&#9888;</span>' +
      '<div class="mv2-late-fee-alert-copy">' +
      '<strong>Moratorio por atraso de pago</strong>' +
      '<p>En caso de atraso, se aplicará un cargo moratorio de ' + LATE_FEE_RULE_TEXT + ' a partir de que termina tu clase del día de pago, tal como está estipulado en el Reglamento Oficial 2027.</p>' +
      '</div>' +
      '</section>'
    );
  }

  function showUnavailableAccessMessage() {
    var box = byId("runtimeErrorBox");
    clearSession();
    state.currentStudent = null;
    state.details = null;
    if (byId("dashboardView")) {
      byId("dashboardView").hidden = true;
    }
    if (byId("loginView")) {
      byId("loginView").hidden = false;
    }
    setLoginBusy(false);
    setFeedback("Tu acceso no está disponible. Comunícate con Dirección.", "error");
    if (box) {
      box.hidden = false;
      box.innerHTML = '<strong>Acceso no disponible</strong><span>Tu acceso no está disponible. Comunícate con Dirección.</span>';
    }
    updateDebug();
  }

  // Regresa TODOS los expedientes que hacen match con el mismo usuario/contraseña,
  // ordenados por prioridad (ver compareStudentLoginCandidates) — no solo el mejor.
  // Esto es lo que permite detectar cuando una alumna lleva más de un curso a la vez
  // (mismas credenciales en dos expedientes) y ofrecerle un selector en vez de
  // abrirle en automático solo uno y dejar el otro invisible.
  function findStudentLoginCandidates(identifier, password) {
    var normalizedIdentifier = normalizeIdentifier(identifier);
    var normalizedPassword = normalizePassword(password);
    var index;
    var student;
    var candidates = [];
    var portalUser;
    var portalPhone;
    var candidatePassword;
    var profilePassword;
    var identifierMatches;
    var passwordMatches;

    state.debugInfo.capturedUser = text(identifier);
    state.debugInfo.normalizedUser = normalizedIdentifier;
    state.debugInfo.passwordLength = normalizedPassword.length;
    state.debugInfo.studentsReviewed = 0;
    state.debugInfo.matchFound = false;
    state.debugInfo.matchedStudent = "";

    if (!normalizedIdentifier || !normalizedPassword) {
      updateDebug();
      return [];
    }

    for (index = 0; index < state.students.length; index += 1) {
      student = state.students[index];
      state.debugInfo.studentsReviewed += 1;
      portalUser = normalizeIdentifier(student.portalUser || "");
      portalPhone = normalizeIdentifier(student.telefono || "");
      identifierMatches = identifiersMatch(normalizedIdentifier, portalUser) || identifiersMatch(normalizedIdentifier, portalPhone);
      candidatePassword = normalizePassword(student.portalPassword || "");
      profilePassword = normalizePassword(student.profilePassword || "");
      passwordMatches = candidatePassword === normalizedPassword || (!!profilePassword && profilePassword === normalizedPassword);
      if (identifierMatches && passwordMatches) {
        candidates.push(student);
      }
    }

    if (candidates.length) {
      candidates.sort(compareStudentLoginCandidates);
      student = candidates[0];
      state.debugInfo.matchFound = true;
      state.debugInfo.matchedStudent = isStudentDeleted(student) ? "Acceso no disponible" : (student.nombre || "Sin nombre") + " / " + (student.id || "sin id");
    }

    updateDebug();
    return candidates;
  }

  function findStudentForLogin(identifier, password) {
    var candidates = findStudentLoginCandidates(identifier, password);
    return candidates.length ? candidates[0] : null;
  }

  function paymentFromRow(row) {
    var notes = row.notes || row.observaciones || "";
    return {
      id: text(row.id),
      studentId: text(row.student_id || row.studentId),
      mensualidadPactada: text(row.tuition_amount || row.mensualidadPactada),
      certificadoP1: text(extractMetadata(notes, "Certificado P1") || row.certificadoP1 || row.certificate_p1_amount),
      certificadoP2: text(extractMetadata(notes, "Certificado P2") || row.certificadoP2 || row.certificate_p2_amount),
      mensualidad1: text(extractMetadata(notes, "1ra mensualidad") || row.mensualidad1),
      mensualidad2: text(extractMetadata(notes, "2da mensualidad") || row.mensualidad2),
      mensualidad3: text(extractMetadata(notes, "3ra mensualidad") || row.mensualidad3),
      mensualidad4: text(extractMetadata(notes, "4ta mensualidad") || row.mensualidad4),
      mensualidad5: text(extractMetadata(notes, "5ta mensualidad") || row.mensualidad5),
      mensualidad6: text(extractMetadata(notes, "6ta mensualidad") || row.mensualidad6),
      certificadoP1Amount: text(row.certificate_p1_amount || row.certificadoP1Amount),
      certificadoP2Amount: text(row.certificate_p2_amount || row.certificadoP2Amount),
      mensualidad1Amount: text(row.first_month_amount || row.mensualidad1Amount),
      mensualidad2Amount: text(row.second_month_amount || row.mensualidad2Amount),
      mensualidad3Amount: text(row.third_month_amount || row.mensualidad3Amount),
      mensualidad4Amount: text(row.fourth_month_amount || row.mensualidad4Amount),
      mensualidad5Amount: text(row.fifth_month_amount || row.mensualidad5Amount),
      mensualidad6Amount: text(row.sixth_month_amount || row.mensualidad6Amount),
      pagosPendientes: text(row.pending_payments || row.pagosPendientes),
      metodoPago: text(row.payment_method || row.metodoPago),
      cantidadPagada: text(extractMetadata(notes, "Cantidad pagada") || row.cantidadPagada),
      mesPago: text(extractMetadata(notes, "Mes pago") || row.mesPago),
      paymentRealDate: text(extractMetadata(notes, "Fecha real pago") || row.paymentRealDate),
      paymentMovementConcept: text(extractMetadata(notes, "Concepto real pago") || row.paymentMovementConcept),
      observaciones: text(extractMetadata(notes, "Observaciones") || row.observaciones),
      updatedAt: text(row.updated_at || row.updatedAt),
      createdAt: text(row.created_at || row.createdAt)
    };
  }

  function attendanceFromRow(row) {
    return {
      id: text(row.id),
      studentId: text(row.student_id || row.studentId),
      fecha: text(row.attendance_date || row.fecha),
      estado: text(row.status || row.estado),
      observaciones: text(row.notes || row.observaciones),
      createdAt: text(row.created_at || row.createdAt)
    };
  }

  function financeFromRow(row) {
    var notes = row.notes || row.observaciones || "";
    return {
      id: text(row.id),
      fecha: text(row.record_date || row.fecha),
      sucursal: text(row.branch || row.sucursal),
      tipo: text(row.type || row.tipo),
      categoria: text(row.category || row.categoria),
      monto: row.amount != null ? Number(row.amount) : Number(row.monto || 0),
      metodoPago: text(row.payment_method || row.metodoPago),
      reference: text(row.reference),
      relatedStudentId: text(row.related_student_id || row.relatedStudentId),
      relatedPaymentId: text(row.related_payment_id || row.relatedPaymentId),
      conceptKey: text(extractMetadata(notes, "Clave de concepto") || row.conceptKey),
      concepto: text(extractMetadata(notes, "Concepto real pago") || extractMetadata(notes, "Concepto") || row.concepto),
      cancelled: isConfirmed(extractMetadata(notes, "Cancelado")),
      createdAt: text(row.created_at || row.createdAt)
    };
  }

  function userFromRow(row) {
    return {
      id: text(row.id),
      fullName: text(row.full_name || row.fullName),
      username: text(row.username),
      phone: text(row.phone),
      role: text(row.role),
      branch: text(row.branch),
      status: text(row.status || "Activo")
    };
  }

  function staffFromRow(row) {
    var notes = row.notes || row.observaciones || "";
    return {
      id: text(row.id),
      nombre: text(row.full_name || row.nombre),
      telefono: text(row.phone || row.telefono),
      puesto: text(row.position || row.puesto),
      sucursal: text(row.branch || row.sucursal),
      linkedUserId: text(row.linked_user_id || row.linkedUserId),
      username: text(extractMetadata(notes, "Usuario de acceso") || row.username),
      contactScheduleScope: text(extractMetadata(notes, "Cobertura Mi Venezia") || row.contactScheduleScope),
      estado: text(row.status || row.estado)
    };
  }

  function loadStudentDetails(student, callback) {
    var pending = 5;
    var details = {
      payments: [],
      attendance: [],
      finance: [],
      users: [],
      staff: [],
      errors: {}
    };

    function done() {
      pending -= 1;
      if (pending <= 0) {
        applyFinanceConceptStatuses(details);
        callback(details);
      }
    }

    selectTable("student_payments", {
      select: "id,student_id,tuition_amount,certificate_p1_amount,certificate_p2_amount,first_month_amount,second_month_amount,third_month_amount,fourth_month_amount,fifth_month_amount,sixth_month_amount,pending_payments,payment_method,reports,notes,updated_at,created_at",
      student_id: "eq." + student.id,
      order: "updated_at.desc"
    }, function (error, rows) {
      if (error) {
        details.errors.payments = getErrorMessage(error);
        addDebugError("student_payments: " + details.errors.payments);
        rows = filterByStudent(readStorage(LEGACY_PAYMENTS_KEY, []), student.id);
      }
      details.payments = mapArray(rows || [], paymentFromRow);
      done();
    });

    selectTable("attendance_records", {
      select: "id,student_id,attendance_date,status,notes,recorded_by,created_at",
      student_id: "eq." + student.id,
      order: "attendance_date.desc"
    }, function (error, rows) {
      if (error) {
        details.errors.attendance = getErrorMessage(error);
        addDebugError("attendance_records: " + details.errors.attendance);
        rows = filterByStudent(readStorage(LEGACY_ATTENDANCE_KEY, []), student.id);
      }
      details.attendance = mapArray(rows || [], attendanceFromRow);
      done();
    });

    selectTable("finance_records", {
      select: "id,record_date,branch,type,category,amount,payment_method,reference,related_student_id,related_payment_id,notes,created_at",
      related_student_id: "eq." + student.id,
      order: "record_date.desc"
    }, function (error, rows) {
      if (error) {
        details.errors.finance = getErrorMessage(error);
        addDebugError("finance_records: " + details.errors.finance);
        rows = filterFinanceByStudent(readStorage(LEGACY_FINANCE_KEY, []), student.id);
      }
      details.finance = mapArray(rows || [], financeFromRow);
      done();
    });

    selectTable("internal_users", {
      select: "id,full_name,username,phone,role,branch,status",
      order: "username.asc"
    }, function (error, rows) {
      if (error) {
        details.errors.users = getErrorMessage(error);
        addDebugError("internal_users: " + details.errors.users);
        rows = readStorage(LEGACY_USERS_KEY, []);
      }
      details.users = mapArray(rows || [], userFromRow);
      done();
    });

    selectTable("staff", {
      select: "id,full_name,phone,position,area,branch,hire_date,status,linked_user_id,notes,created_at",
      order: "created_at.desc"
    }, function (error, rows) {
      if (error) {
        details.errors.staff = getErrorMessage(error);
        addDebugError("staff: " + details.errors.staff);
        rows = readStorage(LEGACY_STAFF_KEY, []);
      }
      details.staff = mapArray(rows || [], staffFromRow);
      done();
    });
  }

  function filterByStudent(rows, studentId) {
    var result = [];
    var index;
    for (index = 0; rows && index < rows.length; index += 1) {
      if (text(rows[index].student_id || rows[index].studentId) === text(studentId)) {
        result.push(rows[index]);
      }
    }
    return result;
  }

  function filterFinanceByStudent(rows, studentId) {
    var result = [];
    var index;
    for (index = 0; rows && index < rows.length; index += 1) {
      if (text(rows[index].related_student_id || rows[index].relatedStudentId) === text(studentId)) {
        result.push(rows[index]);
      }
    }
    return result;
  }

  function formatDate(value) {
    var source = text(value).slice(0, 10);
    var parts;
    if (!source) {
      return "-";
    }
    parts = source.split("-");
    if (parts.length === 3) {
      return parts[2] + "/" + parts[1] + "/" + parts[0];
    }
    return source;
  }

  function twoDigit(value) {
    return ("0" + value).slice(-2);
  }

  function formatDateKey(date) {
    return [
      date.getFullYear(),
      twoDigit(date.getMonth() + 1),
      twoDigit(date.getDate())
    ].join("-");
  }

  function parseLocalDateKey(value) {
    var match = text(value).match(/^(\d{4})-(\d{2})-(\d{2})$/);
    var year;
    var month;
    var day;
    var date;
    if (!match) {
      return null;
    }
    year = Number(match[1]);
    month = Number(match[2]);
    day = Number(match[3]);
    date = new Date(year, month - 1, day);
    if (date.getFullYear() !== year || date.getMonth() !== month - 1 || date.getDate() !== day) {
      return null;
    }
    return date;
  }

  function normalizeLocalDateKey(value) {
    var normalized = text(value);
    var directDate = parseLocalDateKey(normalized);
    var slicedDate;
    if (directDate) {
      return formatDateKey(directDate);
    }
    slicedDate = parseLocalDateKey(normalized.slice(0, 10));
    return slicedDate ? formatDateKey(slicedDate) : "";
  }

  function addDaysToDateKey(dateKey, days) {
    var baseDate = parseLocalDateKey(dateKey);
    var nextDate;
    if (!baseDate) {
      return "";
    }
    nextDate = new Date(baseDate.getFullYear(), baseDate.getMonth(), baseDate.getDate());
    nextDate.setDate(nextDate.getDate() + days);
    return formatDateKey(nextDate);
  }

  function normalizeAttendanceDayLabel(dayLabel) {
    var normalized = normalizeLoose(dayLabel);
    if (!normalized) {
      return "";
    }
    if (normalized === "viernes") {
      return "Viernes";
    }
    if (normalized === "sabado") {
      return "Sábado";
    }
    if (normalized === "domingo") {
      return "Domingo";
    }
    if (
      normalized === "entre semana" ||
      normalized === "entresemana" ||
      normalized === "martes a jueves" ||
      normalized === "martes-jueves" ||
      normalized === "martes a jueves (3 dias)"
    ) {
      return "Entre semana";
    }
    if (
      normalized === "martes y miercoles" ||
      normalized === "martes-miercoles" ||
      normalized === "martes miercoles"
    ) {
      return "Martes y Miércoles";
    }
    return text(dayLabel);
  }

  function getStudentClassDayLabel(student) {
    var source = normalizeLoose([
      student && student.diaClases,
      student && student.horario,
      student && student.schedule
    ].join(" "));
    if (!source) {
      return "";
    }
    if (
      source.indexOf("entre semana") !== -1 ||
      source.indexOf("martes a jueves") !== -1 ||
      source.indexOf("martes-jueves") !== -1 ||
      source.indexOf("3 dias") !== -1 ||
      source.indexOf("tres dias") !== -1 ||
      source.indexOf("lunes a jueves") !== -1 ||
      source.indexOf("martes y jueves") !== -1 ||
      source.indexOf("lunes y miercoles") !== -1
    ) {
      return "Entre semana";
    }
    if (source.indexOf("viernes") !== -1) {
      return "Viernes";
    }
    if (source.indexOf("sabado") !== -1) {
      return "Sábado";
    }
    if (source.indexOf("domingo") !== -1) {
      return "Domingo";
    }
    return normalizeAttendanceDayLabel(student && student.diaClases);
  }

  function getAttendanceWeekdayIndex(dayLabel) {
    var normalized = normalizeAttendanceDayLabel(dayLabel);
    if (normalized === "Viernes") {
      return 5;
    }
    if (normalized === "Sábado") {
      return 6;
    }
    if (normalized === "Domingo") {
      return 0;
    }
    if (normalized === "Entre semana" || normalized === "Martes y Miércoles") {
      // Ambos grupos son de varias clases por semana; se ancla en Martes
      // (el primer día de cada uno) y alignDateToSelectedClassDay ajusta desde ahí.
      return 2;
    }
    return null;
  }

  function alignDateToSelectedClassDay(dateValue, dayLabel) {
    var normalizedDate = normalizeLocalDateKey(dateValue);
    var normalizedDay = normalizeAttendanceDayLabel(dayLabel);
    var weekday = getAttendanceWeekdayIndex(normalizedDay);
    var date;
    var currentDay;
    var diff;
    var maxWeekdayInGroup;
    if (!normalizedDate || weekday === null) {
      return normalizedDate;
    }
    date = parseLocalDateKey(normalizedDate);
    if (!date) {
      return "";
    }
    if (normalizedDay === "Entre semana" || normalizedDay === "Martes y Miércoles") {
      // "Entre semana" son Martes-Jueves (max 4); "Martes y Miércoles" son
      // Martes-Miércoles (max 3). Si la fecha cae dentro de ese rango, se
      // retrocede al Martes de esa misma semana en vez de saltar a la siguiente.
      maxWeekdayInGroup = normalizedDay === "Entre semana" ? 4 : 3;
      currentDay = date.getDay();
      if (currentDay >= 2 && currentDay <= maxWeekdayInGroup) {
        date.setDate(date.getDate() - (currentDay - 2));
        return formatDateKey(date);
      }
    }
    diff = (weekday - date.getDay() + 7) % 7;
    date.setDate(date.getDate() + diff);
    return formatDateKey(date);
  }

  function getAttendanceSessionCountForCourse(course) {
    var normalizedCourse = normalizeLoose(course);
    if (normalizedCourse === "barberia") {
      return LEGACY_BARBERIA_SESSION_COUNT;
    }
    return DEFAULT_ATTENDANCE_SESSION_COUNT;
  }

  function getExtendedAttendanceSessionCountForCourse(course) {
    var normalizedCourse = normalizeLoose(course);
    if (normalizedCourse === "barberia") {
      return BARBERIA_COURSE_SESSION_COUNT;
    }
    if (normalizedCourse === "unas" || normalizedCourse === "pestanas" || normalizedCourse === "maquillaje") {
      return STANDARD_COURSE_SESSION_COUNT;
    }
    return DEFAULT_ATTENDANCE_SESSION_COUNT;
  }

  function getStudentExpectedSessionCount(student) {
    return studentUsesExtendedDuration(student)
      ? getExtendedAttendanceSessionCountForCourse(student && student.curso)
      : getAttendanceSessionCountForCourse(student && student.curso);
  }

  function courseUsesFifthMonth(course) {
    var normalizedCourse = normalizeLoose(course);
    return normalizedCourse === "barberia";
  }

  function courseUsesSixthMonth(course) {
    return normalizeLoose(course) === "barberia";
  }

  function studentUsesFifthMonth(student) {
    if (courseUsesFifthMonth(student && student.curso)) {
      return true;
    }
    return studentUsesExtendedDuration(student) && getExtendedAttendanceSessionCountForCourse(student && student.curso) >= STANDARD_COURSE_SESSION_COUNT;
  }

  function studentUsesSixthMonth(student) {
    return studentUsesExtendedDuration(student) && courseUsesSixthMonth(student && student.curso);
  }

  function isPaymentRuleApplicableForStudent(rule, student) {
    if (!rule) {
      return false;
    }
    if (rule.onlySixthMonth) {
      return studentUsesSixthMonth(student);
    }
    if (rule.field === "mensualidad5") {
      return studentUsesFifthMonth(student);
    }
    return true;
  }

  function normalizePaymentStatusForCourseRule(value, rule, student) {
    var normalizedValue = text(value);
    if (!rule) {
      return normalizedValue;
    }
    if (!isPaymentRuleApplicableForStudent(rule, student)) {
      return "No aplica";
    }
    // "No aplica" puesto a mano por Dirección se respeta (igual que Pagos,
    // CEO 04/dic/2026). Antes se convertía en "Pendiente".
    return normalizedValue;
  }

  function getStudentAttendanceBaseDate(student) {
    var startDate = normalizeLocalDateKey(student && student.fechaInicio);
    if (!startDate) {
      return "";
    }
    return alignDateToSelectedClassDay(startDate, getStudentClassDayLabel(student));
  }

  // Clases de un tramo con el mismo formato de siempre ("Clase N" o "Semana N").
  function buildReferenceSessionsForDay(baseDate, firstIndex, lastIndex, dayLabel) {
    var sessions = [];
    var isMultiDay = dayLabel === "Entre semana" || dayLabel === "Martes y Miércoles";
    var index;
    for (index = firstIndex; index < lastIndex; index += 1) {
      sessions.push({
        key: (isMultiDay ? "w" : "s") + (index + 1),
        date: addDaysToDateKey(baseDate, (index - firstIndex) * 7),
        classLabel: (isMultiDay ? "Semana " : "Clase ") + (index + 1)
      });
    }
    return sessions;
  }

  // ---------- Cambio de grupo (CEO, 14/nov/2026) ----------
  // Misma regla que app.js: las clases antes del cambio se quedan en el día
  // anterior y las siguientes se arman en el día nuevo, con la misma numeración.
  // Historial en las notas: "Cambios de grupo: Clase 13 desde 2026-11-14: Viernes, 4pm a 7pm → Sábado, 12pm a 3pm"
  var GROUP_CHANGE_PATTERN = /^Clase (\d+) desde (\d{4}-\d{2}-\d{2}): (.+?), (.+?) → (.+?), (.+)$/;

  function parseStudentGroupChanges(value) {
    var parts = text(value).split(" ; ");
    var changes = [];
    var index;
    var match;
    for (index = 0; index < parts.length; index += 1) {
      match = text(parts[index]).match(GROUP_CHANGE_PATTERN);
      if (match && Number(match[1]) >= 2) {
        changes.push({
          fromClass: Number(match[1]),
          startDate: match[2],
          previousDay: match[3],
          previousSchedule: match[4],
          day: match[5],
          schedule: match[6]
        });
      }
    }
    changes.sort(function (left, right) {
      return left.fromClass - right.fromClass;
    });
    return changes;
  }

  function getStudentAttendanceReferenceSessions(student) {
    var startDate = normalizeLocalDateKey(student && student.fechaInicio);
    var sessionCount = getStudentExpectedSessionCount(student);
    var changes = parseStudentGroupChanges(student && student.cambiosGrupo);
    var segments;
    var sessions = [];
    var index;
    var segment;
    var lastClass;
    var dayLabel;
    if (!startDate) {
      return sessions;
    }
    if (!changes.length) {
      dayLabel = normalizeAttendanceDayLabel(getStudentClassDayLabel(student));
      return buildReferenceSessionsForDay(getStudentAttendanceBaseDate(student), 0, sessionCount, dayLabel);
    }
    segments = [{ fromClass: 1, day: changes[0].previousDay, schedule: changes[0].previousSchedule, startDate: startDate }];
    for (index = 0; index < changes.length; index += 1) {
      segments.push({ fromClass: changes[index].fromClass, day: changes[index].day, schedule: changes[index].schedule, startDate: changes[index].startDate });
    }
    for (index = 0; index < segments.length; index += 1) {
      segment = segments[index];
      lastClass = Math.min(index + 1 < segments.length ? segments[index + 1].fromClass - 1 : sessionCount, sessionCount);
      if (lastClass < segment.fromClass) {
        continue;
      }
      dayLabel = normalizeAttendanceDayLabel(getStudentClassDayLabel({ diaClases: segment.day, horario: segment.schedule }));
      sessions = sessions.concat(
        buildReferenceSessionsForDay(alignDateToSelectedClassDay(segment.startDate, dayLabel), segment.fromClass - 1, lastClass, dayLabel)
      );
    }
    return sessions;
  }

  function getCurrentMexicoDateTimeParts(date) {
    var now = date || new Date();
    var parts;
    var byType;
    var index;
    try {
      parts = new Intl.DateTimeFormat("en-US", {
        timeZone: "America/Mexico_City",
        year: "numeric",
        month: "2-digit",
        day: "2-digit",
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
        hourCycle: "h23"
      }).formatToParts(now);
      byType = {};
      for (index = 0; index < parts.length; index += 1) {
        byType[parts[index].type] = parts[index].value;
      }
      if (byType.year && byType.month && byType.day && byType.hour && byType.minute) {
        return {
          dateValue: byType.year + "-" + byType.month + "-" + byType.day,
          hour: Number(byType.hour),
          minute: Number(byType.minute),
          second: Number(byType.second || "0")
        };
      }
    } catch (error) {
      /* noop: cae al respaldo de abajo */
    }
    return {
      dateValue: normalizeLocalDateKey(now) || "",
      hour: now.getHours(),
      minute: now.getMinutes(),
      second: now.getSeconds()
    };
  }

  function pad2(value) {
    var stringValue = String(value);
    return stringValue.length < 2 ? "0" + stringValue : stringValue;
  }

  function getClassEndMinutesFromSchedule(horario) {
    var parts = text(horario).split(/\s+a\s+|\s*-\s*|\s+al?\s+/i);
    var endText = parts.length > 1 ? parts[parts.length - 1] : "";
    var match = endText.match(/(\d{1,2})(?::(\d{2}))?\s*(am|pm|a\.\s*m\.|p\.\s*m\.)?/i);
    var hours;
    var minutes;
    var meridiem;
    if (!match) {
      return null;
    }
    hours = Number(match[1]) % 12;
    minutes = Number(match[2] || 0);
    meridiem = String(match[3] || "").toLowerCase().replace(/[^ap]/g, "");
    if (meridiem === "p" || (!meridiem && hours >= 1 && hours <= 8)) {
      hours += 12;
    }
    return hours * 60 + minutes;
  }

  function getStudentScheduleOnDate(student, dateValue) {
    var changes = parseStudentGroupChanges(student && student.cambiosGrupo);
    var schedule;
    var index;
    if (!changes.length || !dateValue) {
      return text(student && student.horario);
    }
    schedule = changes[0].previousSchedule;
    for (index = 0; index < changes.length; index += 1) {
      if (changes[index].startDate && dateValue >= changes[index].startDate) {
        schedule = changes[index].schedule;
      }
    }
    return schedule || text(student && student.horario);
  }

  function getLateFeeCutoffMinutes(student, dueDateValue) {
    var endMinutes = student ? getClassEndMinutesFromSchedule(getStudentScheduleOnDate(student, dueDateValue)) : null;
    return endMinutes === null ? LATE_FEE_GRACE_CUTOFF_HOUR * 60 : endMinutes;
  }

  function getLateFeeAmountForDays(days) {
    return Math.max(0, days) * LATE_FEE_DAILY_AMOUNT;
  }

  function getLateFeeDaysForDueDate(dueDateValue, date, cutoffMinutes) {
    var cutoff;
    var nowParts;
    var nowAsLocal;
    var diffMs;
    var diffDays;
    if (!dueDateValue) {
      return 0;
    }
    if (typeof cutoffMinutes !== "number" || isNaN(cutoffMinutes)) {
      cutoffMinutes = LATE_FEE_GRACE_CUTOFF_HOUR * 60;
    }
    cutoff = new Date(dueDateValue + "T" + pad2(Math.floor(cutoffMinutes / 60)) + ":" + pad2(cutoffMinutes % 60) + ":00");
    if (isNaN(cutoff.getTime())) {
      return 0;
    }
    nowParts = getCurrentMexicoDateTimeParts(date);
    nowAsLocal = new Date(nowParts.dateValue + "T" + pad2(nowParts.hour) + ":" + pad2(nowParts.minute) + ":" + pad2(nowParts.second));
    if (isNaN(nowAsLocal.getTime()) || nowAsLocal < cutoff) {
      return 0;
    }
    diffMs = nowAsLocal.getTime() - cutoff.getTime();
    diffDays = Math.floor(diffMs / (24 * 60 * 60 * 1000));
    return diffDays + 1;
  }

  function getStudentLateFeeSummary(student, details) {
    if (getStudentStatusInfo(student).key !== "active") {
      return { hasLateFee: false, totalAmount: 0, maxDays: 0, overdueConcepts: [] };
    }
    var plan = getMergedPaymentPlanRecord((details && details.payments) || []);
    var sessions = getStudentAttendanceReferenceSessions(student);
    var overdueConcepts = [];
    var totalAmount = 0;
    var maxDays = 0;
    var index;
    var rule;
    var status;
    var dueDate;
    var days;
    for (index = 0; index < PAYMENT_CALENDAR_RULES.length; index += 1) {
      rule = PAYMENT_CALENDAR_RULES[index];
      if (!isPaymentRuleApplicableForStudent(rule, student)) {
        continue;
      }
      status = normalizePaymentStatusForCourseRule(plan[rule.field], rule, student) || "Pendiente";
      if (status !== "Pendiente") {
        continue;
      }
      dueDate = (sessions[rule.sessionIndex] && sessions[rule.sessionIndex].date) || "";
      days = getLateFeeDaysForDueDate(dueDate, new Date(), getLateFeeCutoffMinutes(student, dueDate));
      if (days <= 0) {
        continue;
      }
      overdueConcepts.push({
        field: rule.field,
        label: rule.label,
        dueDate: dueDate,
        days: days,
        amount: getLateFeeAmountForDays(days)
      });
      totalAmount += getLateFeeAmountForDays(days);
      if (days > maxDays) {
        maxDays = days;
      }
    }
    return {
      hasLateFee: overdueConcepts.length > 0,
      totalAmount: totalAmount,
      maxDays: maxDays,
      overdueConcepts: overdueConcepts
    };
  }

  function formatMoney(value) {
    var amount = Number(String(value || "").replace(/[$,\s]/g, ""));
    var rounded;
    var integerPart;
    if (!isFinite(amount) || amount <= 0) {
      return text(value) || "-";
    }
    rounded = Math.round(amount);
    integerPart = String(rounded).replace(/\B(?=(\d{3})+(?!\d))/g, ",");
    return "$" + integerPart;
  }

  function safe(value, fallback) {
    var normalized = text(value);
    return normalized || (fallback || "Sin información disponible");
  }

  function getDocumentsState(student) {
    var raw = safe(student.documentos, "Por confirmar");
    var status = normalizeDocumentationStatus(student.documentos);
    var delivered = parseDocumentList(student.documentosEntregados);
    var deliveredKeys;
    var missing;
    var count;

    if (status === "Completa" && delivered.length === 0) {
      delivered = STUDENT_DOCUMENT_REQUIREMENTS.slice();
    }

    deliveredKeys = {};
    delivered.forEach(function (documentName) {
      deliveredKeys[getDocumentKey(documentName)] = true;
    });
    missing = STUDENT_DOCUMENT_REQUIREMENTS.filter(function (documentName) {
      return !deliveredKeys[getDocumentKey(documentName)];
    });
    count = missing.length;

    if (count === 0) {
      status = "Completa";
    } else if (status === "Completa") {
      status = "Parcial";
    } else if (!status) {
      status = delivered.length > 0 ? "Parcial" : "Incompleta";
    }

    return {
      raw: raw,
      status: status,
      delivered: delivered,
      missing: missing,
      complete: count === 0,
      pendingCount: count,
      summary: count === 0 ? "Tu expediente está completo." : (count === 1 ? "Te falta 1 documento" : "Te faltan " + count + " documentos"),
      label: count === 0 ? "Documentación completa" : (count === 1 ? "1 pendiente" : count + " pendientes")
    };
  }

  function normalizePaymentStatus(value) {
    var normalized = normalizeLoose(value);
    if (normalized === "pagado" || normalized === "pagada") {
      return "Pagado";
    }
    if (normalized === "parcial") {
      return "Parcial";
    }
    if (normalized === "pendiente") {
      return "Pendiente";
    }
    if (normalized === "no aplica") {
      return "No aplica";
    }
    return text(value);
  }

  function normalizePaymentPlanStatus(value) {
    var normalized = normalizePaymentStatus(value);
    if (normalized === "Pagado" || normalized === "Parcial" || normalized === "Pendiente" || normalized === "No aplica") {
      return normalized;
    }
    return "";
  }

  function getEmptyPaymentPlanRecord(studentId) {
    return {
      id: "",
      studentId: studentId || "",
      mensualidadPactada: "",
      certificadoP1: "",
      certificadoP2: "",
      mensualidad1: "",
      mensualidad2: "",
      mensualidad3: "",
      mensualidad4: "",
      mensualidad5: "",
      mensualidad6: "",
      certificadoP1Amount: "",
      certificadoP2Amount: "",
      mensualidad1Amount: "",
      mensualidad2Amount: "",
      mensualidad3Amount: "",
      mensualidad4Amount: "",
      mensualidad5Amount: "",
      mensualidad6Amount: "",
      pagosPendientes: "",
      metodoPago: "",
      cantidadPagada: "",
      mesPago: "",
      paymentRealDate: "",
      paymentMovementConcept: "",
      observaciones: "",
      updatedAt: "",
      createdAt: ""
    };
  }

  // Igual que Pagos en el sistema interno (applyPaymentConceptDetailsToPaymentRecord
  // en app.js): si un concepto (C1, C2, mensualidades) tiene su movimiento en
  // Finanzas con monto, cuenta como "Pagado" aunque el estado no se haya
  // guardado en el registro de pagos. Sin esto la alumna veía "Pendiente" en
  // su portal mientras en Pagos salía "Pagado" (caso Valeria Pérez, 04/dic/2026).
  function isNoApplyStatusText(value) {
    return text(value).toLowerCase().replace(/\s+/g, " ") === "no aplica";
  }

  function applyFinanceConceptStatuses(details) {
    var payments = (details && details.payments) || [];
    var finance = (details && details.finance) || [];
    var paymentById = {};
    var latest = null;
    var index;
    var record;
    var match;
    var field;
    var target;
    if (!payments.length || !finance.length) {
      return;
    }
    for (index = 0; index < payments.length; index += 1) {
      paymentById[payments[index].id] = payments[index];
      if (!latest || getPaymentSortValue(payments[index]).localeCompare(getPaymentSortValue(latest)) > 0) {
        latest = payments[index];
      }
    }
    for (index = 0; index < finance.length; index += 1) {
      record = finance[index];
      if (!record || record.cancelled || !(Number(record.monto) > 0)) {
        continue;
      }
      match = /^student_payments:([^:]+):(certificadoP[12]|mensualidad[1-6])$/.exec(text(record.reference));
      if (!match || !paymentById[match[1]]) {
        continue;
      }
      field = match[2];
      // Se marca en el registro más reciente, que es el que manda al combinar.
      target = latest;
      // "No aplica" lo pone Dirección a propósito (p. ej. alumna que no
      // tramitará certificado): manda sobre Finanzas (CEO, 04/dic/2026).
      if (!isEligiblePaymentStatus(target[field]) && !isNoApplyStatusText(target[field])) {
        target[field] = "Pagado";
      }
    }
  }

  function getPaymentSortValue(payment) {
    return text(payment && (payment.updatedAt || payment.createdAt));
  }

  function getMergedPaymentPlanRecord(payments) {
    var sortedPayments = (payments || []).slice().sort(function (left, right) {
      return getPaymentSortValue(left).localeCompare(getPaymentSortValue(right));
    });
    var latest = sortedPayments.length ? sortedPayments[sortedPayments.length - 1] : null;
    var merged = getEmptyPaymentPlanRecord(latest && latest.studentId);
    var stickyFields = [
      "mensualidadPactada",
      "certificadoP1",
      "certificadoP2",
      "mensualidad1",
      "mensualidad2",
      "mensualidad3",
      "mensualidad4",
      "mensualidad5",
      "mensualidad6",
      "certificadoP1Amount",
      "certificadoP2Amount",
      "mensualidad1Amount",
      "mensualidad2Amount",
      "mensualidad3Amount",
      "mensualidad4Amount",
      "mensualidad5Amount",
      "mensualidad6Amount",
      "pagosPendientes"
    ];
    var paymentIndex;
    var fieldIndex;
    var field;
    var value;
    for (paymentIndex = 0; paymentIndex < sortedPayments.length; paymentIndex += 1) {
      for (fieldIndex = 0; fieldIndex < stickyFields.length; fieldIndex += 1) {
        field = stickyFields[fieldIndex];
        value = text(sortedPayments[paymentIndex][field]);
        if (value) {
          merged[field] = value;
        }
      }
    }
    if (latest) {
      merged.id = latest.id || "";
      merged.studentId = latest.studentId || merged.studentId;
      merged.metodoPago = latest.metodoPago || merged.metodoPago;
      merged.cantidadPagada = latest.cantidadPagada || "";
      merged.mesPago = latest.mesPago || "";
      merged.paymentRealDate = latest.paymentRealDate || "";
      merged.paymentMovementConcept = latest.paymentMovementConcept || "";
      merged.observaciones = latest.observaciones || "";
      merged.updatedAt = latest.updatedAt || "";
      merged.createdAt = latest.createdAt || "";
    }
    return merged;
  }

  function buildPaymentReferences(payments, student) {
    var result = [];
    var plan = getMergedPaymentPlanRecord(payments || []);
    var index;
    var rule;
    var status;
    if (!payments || !payments.length) {
      return result;
    }
    for (index = 0; index < PAYMENT_CALENDAR_RULES.length; index += 1) {
      rule = PAYMENT_CALENDAR_RULES[index];
      if (!isPaymentRuleApplicableForStudent(rule, student)) {
        status = "No aplica";
      } else {
        status = normalizePaymentPlanStatus(normalizePaymentStatusForCourseRule(plan[rule.field], rule, student)) || "Pendiente";
      }
      result.push({
        field: rule.field,
        label: rule.label,
        status: status,
        month: plan.mesPago || "",
        updatedAt: plan.updatedAt || plan.createdAt || ""
      });
    }
    return result;
  }

  function getPaymentsSummary(details, student) {
    var references = buildPaymentReferences(details.payments || [], student);
    var pending = 0;
    var paid = 0;
    var partial = 0;
    var index;
    var latest = getMergedPaymentPlanRecord(details.payments || []);
    var finance = [];
    for (index = 0; details.finance && index < details.finance.length; index += 1) {
      if (!details.finance[index].cancelled && normalizeLoose(details.finance[index].tipo) !== "egreso") {
        finance.push(details.finance[index]);
      }
    }
    for (index = 0; index < references.length; index += 1) {
      if (references[index].status === "Pagado") {
        paid += 1;
      } else if (references[index].status === "Parcial") {
        partial += 1;
        pending += 1;
      } else if (references[index].status === "Pendiente") {
        pending += 1;
      }
    }
    return {
      references: references,
      finance: finance,
      paid: paid,
      partial: partial,
      pending: pending,
      latest: latest,
      status: pending > 0 ? (pending === 1 ? "1 pago pendiente" : pending + " pagos pendientes") : (paid || finance.length ? "Al corriente visible" : "Por confirmar")
    };
  }

  function normalizeAttendanceStatus(value) {
    var normalized = normalizeLoose(value);
    if (normalized === "asistencia" || normalized === "asistio" || normalized === "asistio") {
      return "Asistencia";
    }
    if (normalized === "falta") {
      return "Falta";
    }
    if (normalized === "permiso") {
      return "Permiso";
    }
    if (normalized === "recuperacion") {
      return "Recuperación";
    }
    return text(value) || "Sin estado";
  }

  function infoItem(label, value) {
    return '<article class="mv2-info-item"><span>' + escapeHtml(label) + '</span><strong>' + escapeHtml(safe(value, "-")) + '</strong></article>';
  }

  // Tarjeta de la alumna (CEO, 11/nov/2026): todo va dentro de la tarjeta rosa.
  // "Hola, NOMBRE" / "Bienvenida a Mi Venezia" / plantel · curso · día · horario /
  // inicio de curso / estado con color (verde activa, rojo suave baja temporal,
  // rojo intenso baja definitiva, dorado curso finalizado).
  function getWelcomeWord(student) {
    return normalizeLoose(student && student.genero) === "hombre" ? "Bienvenido" : "Bienvenida";
  }

  function getHeroDetailsLine(student) {
    var parts = [];
    var classDay = getStudentClassDayLabel(student);
    if (text(student && student.sucursal)) {
      parts.push(text(student.sucursal));
    }
    if (text(student && student.curso)) {
      parts.push(text(student.curso));
    }
    if (text(classDay)) {
      parts.push(text(classDay));
    }
    if (text(student && student.horario)) {
      parts.push(text(student.horario));
    }
    return parts.length ? parts.join(" · ") : "Datos de tu curso por confirmar";
  }

  function renderHeader(student, details) {
    var statusInfo = getStudentStatusInfo(student);
    var startDate = normalizeLocalDateKey(student && student.fechaInicio);
    var startNode = byId("heroStartDate");
    var noticeNode = byId("heroNotice");
    var statusNode = byId("heroStatus");
    byId("heroGreeting").textContent = "Hola, " + (student.nombre || "estudiante");
    byId("heroWelcome").textContent = getWelcomeWord(student) + " a Mi Venezia";
    byId("heroDetails").textContent = getHeroDetailsLine(student);
    if (startNode) {
      startNode.hidden = !startDate;
      startNode.textContent = startDate ? "Inicio de curso: " + formatDate(startDate) : "";
    }
    if (noticeNode) {
      noticeNode.hidden = !(statusInfo.notice && statusInfo.key !== "active");
      noticeNode.textContent = statusInfo.key !== "active" ? statusInfo.notice : "";
    }
    if (statusNode) {
      statusNode.className = "mv2-hero-status is-" + statusInfo.key;
      statusNode.textContent = statusInfo.key === "unavailable" ? statusInfo.badge : "Estado: " + statusInfo.label;
    }
    renderPaymentReminder(student, details, statusInfo);
    renderReferralCard(student, details, statusInfo);
  }

  // ---------- Recordatorio de pago (CEO, 11/nov/2026) ----------
  // Aparece en la entrada solo 7 días antes de cada pago pendiente (mensualidad o
  // certificado) y desaparece cuando ya está pagado. Si la fecha ya pasó y no se
  // ha pagado, se queda en rojo como "pago vencido" (usa la misma regla del
  // moratorio: vence a las 12:00 del día de pago, hora de Tlaxcala).
  var PAYMENT_REMINDER_DAYS_BEFORE = 7;

  function getDaysBetweenDateKeys(fromKey, toKey) {
    var from = parseLocalDateKey(fromKey);
    var to = parseLocalDateKey(toKey);
    if (!from || !to) {
      return null;
    }
    return Math.round((Date.UTC(to.getFullYear(), to.getMonth(), to.getDate()) - Date.UTC(from.getFullYear(), from.getMonth(), from.getDate())) / 86400000);
  }

  function getPaymentReminderState(student, details, statusInfo) {
    var summary;
    var entries;
    var lateFee;
    var overdueFields = {};
    var upcoming = [];
    var vacation;
    var today;
    var days;
    var index;
    var entry;
    if (!statusInfo || statusInfo.key !== "active" || !details || details.errors.payments) {
      return null;
    }
    summary = getPaymentsSummary(details, student);
    entries = buildPaymentCalendarEntries(student, details, summary);
    lateFee = getStudentLateFeeSummary(student, details);
    for (index = 0; index < lateFee.overdueConcepts.length; index += 1) {
      overdueFields[lateFee.overdueConcepts[index].field] = true;
    }
    today = getCurrentMexicoDateTimeParts().dateValue;
    vacation = getVacationPaymentNoticeState(student, details, entries, overdueFields, today);
    for (index = 0; index < entries.length; index += 1) {
      entry = entries[index];
      if (overdueFields[entry.field] || !entry.estimatedDate) {
        continue;
      }
      // Si ya sale en el aviso de vacaciones, no se repite como recordatorio.
      if (vacation && vacation.fields[entry.field]) {
        continue;
      }
      if (entry.status !== "Pendiente" && entry.status !== "Parcial") {
        continue;
      }
      days = getDaysBetweenDateKeys(today, entry.estimatedDate);
      if (days === null) {
        continue;
      }
      // Pendiente: de 7 días antes hasta el día de pago. Parcial: también si ya pasó.
      if (days <= PAYMENT_REMINDER_DAYS_BEFORE && (days >= 0 || entry.status === "Parcial")) {
        upcoming.push({ entry: entry, days: days });
      }
    }
    upcoming.sort(function (left, right) {
      return left.days - right.days;
    });
    if (!lateFee.hasLateFee && !upcoming.length && !vacation) {
      return null;
    }
    return { lateFee: lateFee, upcoming: upcoming, vacation: vacation };
  }

  function describeDaysLeft(days) {
    if (days < 0) {
      return "Fecha de pago ya pasó";
    }
    if (days === 0) {
      return "Vence hoy, antes de que termine tu clase";
    }
    if (days === 1) {
      return "Vence mañana";
    }
    return "Faltan " + days + " días";
  }

  function renderUpcomingReminderLine(item) {
    var entry = item.entry;
    var isPartial = entry.status === "Parcial";
    return (
      '<li>' +
      '<strong>' + escapeHtml(entry.label) + (isPartial ? " (pago incompleto)" : "") + '</strong>' +
      '<span>' + escapeHtml("Fecha de pago: " + formatDate(entry.estimatedDate) + " · " + describeDaysLeft(item.days)) + '</span>' +
      (entry.amount && entry.amount !== "-" ? '<span>' + escapeHtml("Monto: " + entry.amount) + '</span>' : '') +
      '</li>'
    );
  }

  // ---------- Aviso de pagos en vacaciones (CEO, 16/dic/2026) ----------
  // No hay clases en vacaciones, pero cada pago se queda en la clase que le
  // toca. A la alumna activa con un pago pendiente (mensualidad o certificado)
  // cuya clase de pago cae en vacaciones se le muestra un aviso: lo cubre el
  // día que vea esa clase. Si la clase se adelantó y ya la vio (Asistencias
  // la tiene capturada antes de su fecha), se le pide cubrirlo ya.
  // Se ve desde ya y hasta el último día de vacaciones; cuando el pago queda
  // registrado, el aviso desaparece. Fechas y textos: VACATION_PAYMENT_NOTICE.
  var VACATION_PAYMENT_NOTICE = {
    start: "2026-12-22",
    end: "2027-01-03",
    periodText: "del 22 de diciembre al 3 de enero",
    tag: "Aviso de vacaciones",
    titleBefore: "¡Ya casi son vacaciones! Te toca un pago en estos días",
    titleDuring: "Estamos de vacaciones, pero tu pago sigue en pie",
    introBefore: "No habrá clases {periodo}, pero tu fecha de pago se mantiene en la clase que te toca ver. Cúbrelo cuando veas la clase en la que te toca tu pago.",
    introDuring: "No hay clases {periodo}, pero tu fecha de pago se mantiene en la clase que te toca ver. Cúbrelo cuando veas la clase en la que te toca tu pago.",
    // {clase} = "tu Clase 10" / "tu clase de la Semana 8"; {fecha} = dd/mm/aaaa.
    pendingClassText: "Te toca en {clase}, programada para el {fecha}. Lo tienes que cubrir el mismo día que la veas. En caso de no cubrirlo, te generará moratorios.",
    seenClassText: "Ya viste {clase} el {fecha}, así que este pago ya te toca. Cúbrelo lo antes posible.",
    closing: "Puedes pagarlo en Dirección. ¡Gracias por tu compromiso, nos vemos de regreso!"
  };

  function getPaymentRuleByField(field) {
    var index;
    for (index = 0; index < PAYMENT_CALENDAR_RULES.length; index += 1) {
      if (PAYMENT_CALENDAR_RULES[index].field === field) {
        return PAYMENT_CALENDAR_RULES[index];
      }
    }
    return null;
  }

  function describeVacationClass(classLabel) {
    var label = text(classLabel);
    if (!label) {
      return "la clase que te toca";
    }
    return label.indexOf("Semana") === 0 ? "tu clase de la " + label : "tu " + label;
  }

  // Día en que la alumna vio la clase programada para dateKey: si se capturó
  // antes de su fecha (clase adelantada), cuenta el día en que se capturó.
  function getSeenDateForClass(attendance, dateKey) {
    var index;
    var record;
    var createdDate;
    var seen = "";
    for (index = 0; index < (attendance || []).length; index += 1) {
      record = attendance[index];
      if (!record || normalizeLocalDateKey(record.fecha) !== dateKey) {
        continue;
      }
      if (record.estado !== "Asistencia" && record.estado !== "Recuperación") {
        continue;
      }
      createdDate = record.createdAt ? getCurrentMexicoDateTimeParts(new Date(record.createdAt)).dateValue : "";
      seen = createdDate && createdDate < dateKey ? createdDate : dateKey;
    }
    return seen;
  }

  function getVacationPaymentNoticeState(student, details, entries, overdueFields, today) {
    var config = VACATION_PAYMENT_NOTICE;
    var items = [];
    var fields = {};
    var sessions;
    var index;
    var entry;
    var rule;
    var session;
    var seenDate;
    if (!config || !config.start || !config.end || !today || today > config.end) {
      return null;
    }
    sessions = getStudentAttendanceReferenceSessions(student);
    for (index = 0; index < (entries || []).length; index += 1) {
      entry = entries[index];
      if (!entry || !entry.estimatedDate || (overdueFields && overdueFields[entry.field])) {
        continue;
      }
      if (entry.status !== "Pendiente" && entry.status !== "Parcial") {
        continue;
      }
      if (entry.estimatedDate < config.start || entry.estimatedDate > config.end) {
        continue;
      }
      rule = getPaymentRuleByField(entry.field);
      session = rule ? sessions[rule.sessionIndex] : null;
      seenDate = getSeenDateForClass(details && details.attendance, entry.estimatedDate);
      items.push({
        entry: entry,
        classText: describeVacationClass(session && session.classLabel),
        seenDate: seenDate && seenDate <= today ? seenDate : ""
      });
      fields[entry.field] = true;
    }
    if (!items.length) {
      return null;
    }
    items.sort(function (left, right) {
      return String(left.entry.estimatedDate).localeCompare(String(right.entry.estimatedDate));
    });
    return {
      items: items,
      fields: fields,
      duringVacation: today >= config.start
    };
  }

  function renderVacationPaymentNotice(vacation) {
    var config = VACATION_PAYMENT_NOTICE;
    var intro = (vacation.duringVacation ? config.introDuring : config.introBefore).replace("{periodo}", config.periodText);
    var html =
      '<article class="mv2-payment-reminder is-upcoming is-vacation" role="status">' +
      '<span class="mv2-payment-reminder-tag">' + escapeHtml(config.tag) + '</span>' +
      '<h2>' + escapeHtml(vacation.duringVacation ? config.titleDuring : config.titleBefore) + '</h2>' +
      '<p>' + escapeHtml(intro) + '</p>' +
      '<ul>';
    var index;
    var item;
    var entry;
    var classLine;
    for (index = 0; index < vacation.items.length; index += 1) {
      item = vacation.items[index];
      entry = item.entry;
      classLine = item.seenDate
        ? config.seenClassText.replace("{clase}", item.classText).replace("{fecha}", formatDate(item.seenDate))
        : config.pendingClassText.replace("{clase}", item.classText).replace("{fecha}", formatDate(entry.estimatedDate));
      html +=
        '<li>' +
        '<strong>' + escapeHtml(entry.label) + (entry.status === "Parcial" ? " (pago incompleto)" : "") +
        (entry.amount && entry.amount !== "-" ? escapeHtml(" · " + entry.amount) : "") + '</strong>' +
        '<span>' + escapeHtml(classLine) + '</span>' +
        '</li>';
    }
    html += '</ul><p>' + escapeHtml(config.closing) + '</p></article>';
    return html;
  }

  function renderPaymentReminder(student, details, statusInfo) {
    var container = byId("paymentReminder");
    var reminder;
    var html;
    var index;
    var overdue;
    var earliest;
    if (!container) {
      return;
    }
    reminder = getPaymentReminderState(student, details, statusInfo);
    if (!reminder) {
      container.hidden = true;
      container.innerHTML = "";
      return;
    }
    html = "";
    if (reminder.lateFee.hasLateFee) {
      overdue = reminder.lateFee.overdueConcepts.slice().sort(function (left, right) {
        return String(left.dueDate).localeCompare(String(right.dueDate));
      });
      earliest = overdue[0];
      html +=
        '<article class="mv2-payment-reminder is-overdue" role="alert">' +
        '<span class="mv2-payment-reminder-tag">Pago vencido</span>' +
        '<h2>' + escapeHtml((overdue.length === 1 ? "Tienes un pago vencido" : "Tienes " + overdue.length + " pagos vencidos") + " desde el " + formatDate(earliest.dueDate)) + '</h2>' +
        '<ul>';
      for (index = 0; index < overdue.length; index += 1) {
        html +=
          '<li><strong>' + escapeHtml(overdue[index].label) + '</strong>' +
          '<span>' + escapeHtml("Venció el " + formatDate(overdue[index].dueDate) + " · " + overdue[index].days + (overdue[index].days === 1 ? " día" : " días") + " de atraso") + '</span></li>';
      }
      html +=
        '</ul>' +
        '<p>' + escapeHtml("Moratorio acumulado: " + formatMoney(reminder.lateFee.totalAmount) + ". Se suman " + LATE_FEE_RULE_TEXT + " hasta cubrir el pago, según el Reglamento Oficial 2027. Cúbrelo en Dirección lo antes posible.") + '</p>';
      if (reminder.upcoming.length) {
        html += '<p class="mv2-payment-reminder-also">Además, tienes un pago próximo:</p><ul>';
        for (index = 0; index < reminder.upcoming.length; index += 1) {
          html += renderUpcomingReminderLine(reminder.upcoming[index]);
        }
        html += '</ul>';
      }
      html += '</article>';
    } else if (reminder.upcoming.length) {
      earliest = reminder.upcoming[0];
      html +=
        '<article class="mv2-payment-reminder is-upcoming" role="status">' +
        '<span class="mv2-payment-reminder-tag">Recordatorio de pago</span>' +
        '<h2>' + escapeHtml("Tu " + earliest.entry.label + (earliest.days < 0 ? " está incompleto" : " vence el " + formatDate(earliest.entry.estimatedDate))) + '</h2>' +
        '<ul>';
      for (index = 0; index < reminder.upcoming.length; index += 1) {
        html += renderUpcomingReminderLine(reminder.upcoming[index]);
      }
      html +=
        '</ul>' +
        '<p>Cúbrelo antes de que termine tu clase del día de pago para evitar el moratorio de ' + LATE_FEE_RULE_TEXT + '.</p>' +
        '</article>';
    }
    // Aviso de vacaciones (CEO, 16/dic/2026): va después de un pago vencido o
    // próximo, que es más urgente.
    if (reminder.vacation) {
      html += renderVacationPaymentNotice(reminder.vacation);
    }
    container.hidden = false;
    container.innerHTML = html;
  }

  function shouldShowReferralCard(statusInfo) {
    return statusInfo && statusInfo.key !== "unavailable";
  }

  function buildReferralWhatsappMessage(student) {
    return [
      "Hola quiero invitar a un amigo o amiga a estudiar para ganarme el bono o descuento de recomendacion",
      "soy: " + safe(student.nombre, "-"),
      "curso: " + safe(student.curso, "-"),
      "horario: " + safe(student.horario, "-"),
      "plantel: " + safe(student.sucursal, "-"),
      "",
      "Datos de mi recomendada/o:",
      "Nombre completo: ",
      "Dia que asistira: ",
      "Hora: "
    ].join("\n");
  }

  function resolveOfficialContactOverride(student) {
    var branch = normalizeLoose(student && student.sucursal);
    if (branch.indexOf("tlaxcala") !== -1 && classifySchedule(student) === "weekday") {
      return {
        phone: TLAXCALA_WEEKDAY_DIRECTOR_WHATSAPP,
        coverage: "weekday",
        name: "Dirección entre semana Tlaxcala"
      };
    }
    if (branch.indexOf("tlaxcala") !== -1 && classifySchedule(student) === "weekend") {
      return {
        phone: TLAXCALA_WEEKEND_DIRECTOR_WHATSAPP,
        coverage: "weekend",
        name: "Dirección fin de semana Tlaxcala"
      };
    }
    return null;
  }

  function resolveReferralContact(student, details) {
    return resolveContact(student, details);
  }

  function renderReferralCard(student, details, statusInfo) {
    var container = byId("referralCard");
    var contact;
    var message;
    var url;
    var discreetClass;
    if (!container) {
      return;
    }
    if (!shouldShowReferralCard(statusInfo)) {
      container.hidden = true;
      container.innerHTML = "";
      return;
    }
    contact = resolveReferralContact(student, details || {});
    message = buildReferralWhatsappMessage(student);
    url = whatsappUrl(contact.phone, message);
    discreetClass = statusInfo.key === "withdrawn" ? " is-discreet" : "";
    container.hidden = false;
    container.innerHTML =
      '<article class="mv2-referral-card' + discreetClass + '">' +
      '<div class="mv2-referral-copy">' +
      '<span class="mv2-referral-badge">Bono disponible</span>' +
      '<h2>GANA UN BONO RECOMENDANDO</h2>' +
      '<p>Invita a una amiga o amigo a estudiar en Instituto Venezia y gana un bono o descuento cuando se inscriba.</p>' +
      '<ol class="mv2-referral-steps">' +
      '<li>Envía por WhatsApp el nombre completo de tu recomendada/o, y el día y hora en que asistirá.</li>' +
      '<li>Tu recomendada/o debe ir acompañado por ti, o traer una copia de tu identificación.</li>' +
      '<li>El bono se gana cuando tu recomendada/o quede dada de alta y haya cubierto en su totalidad su inscripción.</li>' +
      '<li>Tu bono es un descuento que se aplica en tu siguiente mensualidad, una vez que ya esté ganado.</li>' +
      '</ol>' +
      '<small>Dirección asignada: ' + escapeHtml(contact.name || "Soporte Venezia") + '</small>' +
      '</div>' +
      '<a class="mv2-referral-button" href="' + escapeHtml(url) + '" target="_blank" rel="noopener">Enviar recomendación por WhatsApp</a>' +
      '</article>';
  }

  function timelineMeta(label, value) {
    var resolved = safe(value, "-");
    if (resolved === "-") {
      return "";
    }
    return '<small><span>' + escapeHtml(label) + '</span>' + escapeHtml(resolved) + '</small>';
  }

  function getPaymentStatusKey(status) {
    var normalized = normalizePaymentStatus(status);
    if (normalized === "Pagado") {
      return "paid";
    }
    if (normalized === "Parcial") {
      return "partial";
    }
    if (normalized === "Pendiente") {
      return "pending";
    }
    if (normalized === "No aplica") {
      return "na";
    }
    return "unknown";
  }

  function getPaymentStatusLabel(status) {
    var normalized = normalizePaymentStatus(status);
    return normalized || "Sin información";
  }

  function inferPaymentAmount(reference, student, summary) {
    var label = normalizeLoose(reference && reference.label);
    if (label.indexOf("mensualidad") !== -1) {
      return student.mensualidad || student.colegiatura || (summary.latest && summary.latest.mensualidadPactada) || "";
    }
    return "";
  }

  function renderPaymentTimelineItem(item) {
    return (
      '<article class="mv2-timeline-item is-' + escapeHtml(item.state) + '">' +
      '<div class="mv2-timeline-marker" aria-hidden="true"></div>' +
      '<div class="mv2-timeline-card">' +
      '<div class="mv2-timeline-card-head">' +
      '<span class="mv2-timeline-type">' + escapeHtml(item.type || "Pago") + '</span>' +
      '<span class="mv2-timeline-badge">' + escapeHtml(item.status) + '</span>' +
      '</div>' +
      '<strong>' + escapeHtml(item.label) + '</strong>' +
      '<div class="mv2-timeline-meta">' +
      timelineMeta("Monto", item.amount) +
      timelineMeta("Fecha programada", item.scheduledDate) +
      timelineMeta("Fecha real", item.realDate) +
      timelineMeta("Método", item.method) +
      timelineMeta("Periodo", item.period) +
      '</div>' +
      '</div>' +
      '</article>'
    );
  }

  function normalizePaymentRuleKey(value) {
    return normalizeLoose(value).replace(/[^a-z0-9]/g, "");
  }

  function paymentRuleKeyMatches(value, rule) {
    var normalized = normalizePaymentRuleKey(value);
    var aliases;
    var index;
    if (!normalized || !rule) {
      return false;
    }
    aliases = getPaymentRuleAliases(rule);
    if (normalized === normalizePaymentRuleKey(rule.field)) {
      return true;
    }
    for (index = 0; index < aliases.length; index += 1) {
      if (normalized === normalizePaymentRuleKey(aliases[index])) {
        return true;
      }
    }
    return false;
  }

  function findPaymentRecordById(payments, paymentId) {
    var normalizedId = text(paymentId);
    var index;
    if (!normalizedId) {
      return null;
    }
    for (index = 0; payments && index < payments.length; index += 1) {
      if (text(payments[index].id) === normalizedId) {
        return payments[index];
      }
    }
    return null;
  }

  function getPaymentRuleDetailSortValue(payment) {
    return normalizeLocalDateKey(payment && payment.paymentRealDate) || text(payment && (payment.updatedAt || payment.createdAt));
  }

  function getSpecificPaymentRecordForRule(rule, payments) {
    var sortedPayments = (payments || []).slice().sort(function (left, right) {
      return getPaymentRuleDetailSortValue(right).localeCompare(getPaymentRuleDetailSortValue(left));
    });
    var index;
    var payment;
    for (index = 0; index < sortedPayments.length; index += 1) {
      payment = sortedPayments[index];
      if (isEligiblePaymentStatus(payment && payment[rule.field]) && paymentRecordMatchesRuleConcept(payment, rule)) {
        return payment;
      }
    }
    return null;
  }

  function getFinanceRuleSortValue(financeItem) {
    return normalizeLocalDateKey(financeItem && financeItem.fecha) || text(financeItem && financeItem.createdAt);
  }

  function referenceLooksLikePaymentConcept(value) {
    var normalized = normalizeLoose(value);
    var compact = normalizePaymentRuleKey(value);
    return Boolean(
      normalized.indexOf("mens") !== -1 ||
      normalized.indexOf("certificado") !== -1 ||
      compact === "c1" ||
      compact === "c2" ||
      compact === "men1" ||
      compact === "men2" ||
      compact === "men3" ||
      compact === "men4" ||
      compact === "men5"
    );
  }

  function financeRecordMatchesRuleConcept(financeItem, rule, payments) {
    var linkedPayment;
    if (!financeItem || financeItem.cancelled || normalizeLoose(financeItem.tipo) === "egreso") {
      return false;
    }
    if (paymentRuleKeyMatches(financeItem.conceptKey, rule)) {
      return true;
    }
    if (textMatchesPaymentRule([financeItem.concepto, financeItem.categoria].join(" "), rule)) {
      return true;
    }
    if (referenceLooksLikePaymentConcept(financeItem.reference) && textMatchesPaymentRule(financeItem.reference, rule)) {
      return true;
    }
    linkedPayment = findPaymentRecordById(payments || [], financeItem.relatedPaymentId);
    return Boolean(linkedPayment && paymentRecordMatchesRuleConcept(linkedPayment, rule));
  }

  function findSpecificFinanceRecordForRule(rule, finance, payments) {
    var sortedFinance = (finance || []).slice().sort(function (left, right) {
      return getFinanceRuleSortValue(right).localeCompare(getFinanceRuleSortValue(left));
    });
    var index;
    for (index = 0; index < sortedFinance.length; index += 1) {
      if (financeRecordMatchesRuleConcept(sortedFinance[index], rule, payments)) {
        return sortedFinance[index];
      }
    }
    return null;
  }

  function getPaymentPeriodForFinanceRule(financeItem, rule, payments) {
    var linkedPayment = findPaymentRecordById(payments || [], financeItem && financeItem.relatedPaymentId);
    var specificPayment = linkedPayment && paymentRecordMatchesRuleConcept(linkedPayment, rule)
      ? linkedPayment
      : getSpecificPaymentRecordForRule(rule, payments || []);
    return text(specificPayment && specificPayment.mesPago);
  }

  function buildPaymentRuleDetailFromFinance(financeItem, rule, payments) {
    if (!financeItem) {
      return null;
    }
    return {
      source: "finance",
      financeId: financeItem.id || "",
      date: normalizeLocalDateKey(financeItem.fecha),
      method: financeItem.metodoPago || "",
      amount: financeItem.monto,
      period: getPaymentPeriodForFinanceRule(financeItem, rule, payments),
      reference: financeItem.concepto || financeItem.categoria || financeItem.reference || ""
    };
  }

  function buildPaymentRuleDetailFromPayment(payment) {
    if (!payment) {
      return null;
    }
    return {
      source: "payment",
      paymentId: payment.id || "",
      date: normalizeLocalDateKey(payment.paymentRealDate),
      method: payment.metodoPago || "",
      amount: payment.cantidadPagada || "",
      period: payment.mesPago || "",
      reference: payment.paymentMovementConcept || ""
    };
  }

  function resolvePaymentRuleDetail(rule, payments, finance) {
    var financeItem = findSpecificFinanceRecordForRule(rule, finance || [], payments || []);
    if (financeItem) {
      return buildPaymentRuleDetailFromFinance(financeItem, rule, payments || []);
    }
    return buildPaymentRuleDetailFromPayment(getSpecificPaymentRecordForRule(rule, payments || []));
  }

  function getPaymentReferenceByField(summary, field) {
    var index;
    for (index = 0; summary && summary.references && index < summary.references.length; index += 1) {
      if (summary.references[index].field === field) {
        return summary.references[index];
      }
    }
    return null;
  }

  function getPaymentEstimatedDateForRule(rule, student) {
    var sessions = getStudentAttendanceReferenceSessions(student);
    var session = sessions[rule.sessionIndex] || null;
    return session && session.date ? session.date : "";
  }

  function buildPaymentTimelinePlanItem(rule, status, detail, plan, student) {
    var normalizedStatus = getPaymentStatusLabel(status);
    var state = getPaymentStatusKey(status);
    var applicable = normalizedStatus !== "No aplica";
    var isCovered = normalizedStatus === "Pagado" || normalizedStatus === "Parcial";
    var estimatedDate = applicable ? getPaymentEstimatedDateForRule(rule, student) : "";
    var amount = applicable ? formatMoney((detail && detail.amount) || getPaymentRuleAmount(rule, plan, student)) : "";
    var scheduledDate = "";
    var realDate = "";
    var method = "";
    var period = "";

    if (applicable) {
      scheduledDate = estimatedDate ? formatDate(estimatedDate) : "Sin fecha calculable";
    } else {
      scheduledDate = "No aplica";
    }

    if (isCovered) {
      realDate = detail && detail.date ? formatDate(detail.date) : "No registrada";
      method = detail && detail.method ? detail.method : "No registrado";
      period = detail && detail.period ? detail.period : "";
    }

    return {
      label: rule.label,
      status: normalizedStatus,
      state: state,
      type: "Plan de pagos",
      amount: amount,
      scheduledDate: scheduledDate,
      realDate: realDate,
      method: method,
      period: period
    };
  }

  function buildUnmatchedFinanceTimelineItem(financeItem) {
    return {
      label: financeItem.concepto || financeItem.categoria || "Pago registrado",
      status: "Pagado",
      state: "paid",
      type: "Movimiento registrado",
      amount: formatMoney(financeItem.monto),
      scheduledDate: "",
      realDate: formatDate(financeItem.fecha),
      method: financeItem.metodoPago || "Método no registrado",
      period: ""
    };
  }

  function buildPaymentTimeline(summary, details, student) {
    var items = [];
    var index;
    var reference;
    var rule;
    var status;
    var detail;
    var matchedFinanceIds = {};
    var plan = summary && summary.latest ? summary.latest : getMergedPaymentPlanRecord(details && details.payments);
    var financeItem;
    for (index = 0; index < PAYMENT_CALENDAR_RULES.length; index += 1) {
      rule = PAYMENT_CALENDAR_RULES[index];
      reference = getPaymentReferenceByField(summary, rule.field);
      if (!reference) {
        continue;
      }
      status = reference.status;
      detail = resolvePaymentRuleDetail(rule, details.payments || [], summary.finance || []);
      if (detail && detail.financeId) {
        matchedFinanceIds[detail.financeId] = true;
      }
      items.push(buildPaymentTimelinePlanItem(rule, status, detail, plan, student));
    }
    for (index = 0; index < summary.finance.length; index += 1) {
      financeItem = summary.finance[index];
      if (!matchedFinanceIds[financeItem.id]) {
        items.push(buildUnmatchedFinanceTimelineItem(financeItem));
      }
    }
    if (!items.length && details.payments.length) {
      for (index = 0; index < details.payments.length; index += 1) {
        items.push({
          label: details.payments[index].paymentMovementConcept || details.payments[index].mesPago || "Pago registrado",
          status: "Pagado",
          state: "paid",
          type: "Pago visible",
          amount: formatMoney(details.payments[index].cantidadPagada || details.payments[index].mensualidadPactada),
          scheduledDate: "",
          realDate: details.payments[index].paymentRealDate ? formatDate(details.payments[index].paymentRealDate) : "No registrada",
          method: details.payments[index].metodoPago || "No registrado",
          period: details.payments[index].mesPago || ""
        });
      }
    }
    return items;
  }

  function getCalendarPaymentStatus(value) {
    var normalized = normalizePaymentPlanStatus(value);
    if (normalized === "Pagado" || normalized === "Parcial") {
      return normalized;
    }
    if (normalized === "No aplica") {
      return "No aplica";
    }
    return "Pendiente";
  }

  function isEligiblePaymentStatus(value) {
    var normalized = normalizePaymentPlanStatus(value);
    return normalized === "Pagado" || normalized === "Parcial";
  }

  function getPaymentRuleAmount(rule, plan, student) {
    var explicitAmount = text(plan && rule && plan[rule.amountField]);
    if (explicitAmount) {
      return explicitAmount;
    }
    if (rule && rule.amountType === "monthly") {
      return text((plan && plan.mensualidadPactada) || (student && student.mensualidad) || (student && student.colegiatura));
    }
    if (rule && rule.amountType === "certificate" && Object.prototype.hasOwnProperty.call(CERTIFICATE_EXPECTED_AMOUNTS, rule.field)) {
      return CERTIFICATE_EXPECTED_AMOUNTS[rule.field];
    }
    return "";
  }

  function getPaymentRuleAliases(rule) {
    var aliases = [rule.field, rule.label, rule.shortLabel];
    var monthlyAliases = {
      mensualidad1: ["Primera mensualidad", "1ra mensualidad", "Mensualidad uno", "Mens 1"],
      mensualidad2: ["Segunda mensualidad", "2da mensualidad", "Mensualidad dos", "Mens 2"],
      mensualidad3: ["Tercera mensualidad", "3ra mensualidad", "Mensualidad tres", "Mens 3"],
      mensualidad4: ["Cuarta mensualidad", "4ta mensualidad", "Mensualidad cuatro", "Mens 4"],
      mensualidad5: ["Quinta mensualidad", "5ta mensualidad", "Mensualidad cinco", "Mens 5"],
      mensualidad6: ["Sexta mensualidad", "6ta mensualidad", "Mensualidad seis", "Mens 6"]
    };
    if (rule.field === "certificadoP1") {
      aliases.push("Certificado P1", "Certificado uno", "Pago C1", "Pago certificado C1", "C1");
    }
    if (rule.field === "certificadoP2") {
      aliases.push("Certificado P2", "Certificado dos", "Pago C2", "Pago certificado C2", "C2");
    }
    if (rule.field.indexOf("mensualidad") === 0) {
      aliases.push(rule.label.replace("Mensualidad", "Mens"), rule.label.replace("Mensualidad", "Mensualidad "));
      aliases = aliases.concat(monthlyAliases[rule.field] || []);
    }
    return aliases;
  }

  function textMatchesPaymentRule(value, rule) {
    var normalized = normalizeLoose(value);
    var aliases = getPaymentRuleAliases(rule);
    var index;
    var alias;
    if (!normalized) {
      return false;
    }
    for (index = 0; index < aliases.length; index += 1) {
      alias = normalizeLoose(aliases[index]);
      if (alias && normalized.indexOf(alias) !== -1) {
        return true;
      }
    }
    return false;
  }

  function getPaidPaymentFields(payment) {
    var fields = [];
    var index;
    var rule;
    for (index = 0; index < PAYMENT_CALENDAR_RULES.length; index += 1) {
      rule = PAYMENT_CALENDAR_RULES[index];
      if (isEligiblePaymentStatus(payment && payment[rule.field])) {
        fields.push(rule.field);
      }
    }
    return fields;
  }

  function paymentRecordMatchesRuleConcept(payment, rule) {
    var concept = text(payment && payment.paymentMovementConcept);
    var paidFields;
    if (concept) {
      return textMatchesPaymentRule(concept, rule);
    }
    paidFields = getPaidPaymentFields(payment);
    return paidFields.length === 1 && paidFields[0] === rule.field;
  }

  function getPaymentRuleRealDate(rule, payments, finance) {
    var detail = resolvePaymentRuleDetail(rule, payments || [], finance || []);
    return detail && detail.date ? detail.date : "";
  }

  function getPaymentCalendarAmountLabel(status, rule, plan, student, detail) {
    var expectedAmount = getPaymentRuleAmount(rule, plan, student);
    var paidAmount = detail && detail.amount ? detail.amount : "";
    if (status === "Parcial" && Number(String(paidAmount || "").replace(/[$,\s]/g, "")) > 0) {
      return formatMoney(paidAmount) + " abonado de " + formatMoney(expectedAmount);
    }
    return formatMoney(expectedAmount);
  }

  function buildPaymentCalendarEntries(student, details, summary) {
    var entries = [];
    var plan = summary && summary.latest ? summary.latest : getMergedPaymentPlanRecord(details && details.payments);
    var sessions = getStudentAttendanceReferenceSessions(student);
    var index;
    var rule;
    var applicable;
    var status;
    var session;
    var detail;
    if (!details || !details.payments || !details.payments.length) {
      return entries;
    }
    for (index = 0; index < PAYMENT_CALENDAR_RULES.length; index += 1) {
      rule = PAYMENT_CALENDAR_RULES[index];
      applicable = isPaymentRuleApplicableForStudent(rule, student);
      if (!applicable) {
        continue;
      }
      status = getCalendarPaymentStatus(normalizePaymentStatusForCourseRule(plan[rule.field], rule, student));
      session = sessions[rule.sessionIndex] || null;
      detail = (status === "Pagado" || status === "Parcial")
        ? resolvePaymentRuleDetail(rule, details.payments || [], summary.finance || [])
        : null;
      entries.push({
        field: rule.field,
        label: rule.label,
        status: status,
        state: getPaymentStatusKey(status),
        estimatedDate: applicable ? (session && session.date ? session.date : "") : "",
        amount: applicable ? getPaymentCalendarAmountLabel(status, rule, plan, student, detail) : "",
        paidAt: (status === "Pagado" || status === "Parcial") ? (detail && detail.date ? detail.date : "") : ""
      });
    }
    return entries;
  }

  function renderPaymentCalendarItem(item) {
    // Fechas en día/mes/año (CEO, 11/nov/2026): antes salían como 2026-11-15.
    var dateLabel = item.status === "No aplica" ? "No aplica" : (item.estimatedDate ? formatDate(item.estimatedDate) : "Sin fecha calculable");
    return (
      '<article class="mv2-payment-calendar-card is-' + escapeHtml(item.state) + '">' +
      '<div class="mv2-payment-calendar-head">' +
      '<strong>' + escapeHtml(item.label) + '</strong>' +
      '<span class="mv2-payment-calendar-badge">' + escapeHtml(item.status) + '</span>' +
      '</div>' +
      '<div class="mv2-payment-calendar-meta">' +
      timelineMeta("Fecha de pago", dateLabel) +
      timelineMeta("Monto", item.amount) +
      timelineMeta("Pagado el", item.paidAt ? formatDate(item.paidAt) : "") +
      '</div>' +
      '</article>'
    );
  }

  function getAttendanceStatusKey(status) {
    if (status === "Asistencia") {
      return "attended";
    }
    if (status === "Falta") {
      return "absence";
    }
    if (status === "Recuperación") {
      return "recovery";
    }
    if (status === "Permiso") {
      return "permit";
    }
    return "pending";
  }

  function getAttendanceStatusLabel(status) {
    if (status === "Asistencia") {
      return "Asistencia confirmada";
    }
    return status || "Pendiente";
  }

  // Temario por curso: solo el título corto de cada clase (sin teoría/práctica,
  // sin encabezados de mes), para mostrarlo como subtítulo bajo "Clase N" en la
  // línea de tiempo de Mi Venezia. Petición explícita del CEO (28/oct/2026):
  // cuando el temario se actualice, se sube de nuevo aquí mismo vía Claude Code
  // (no hay pantalla de edición en el admin ni tabla en Supabase para esto).
  var COURSE_CURRICULUM_TITLES = {
    pestanas: [
      "Anatomía y fundamentos del diseño de cejas",
      "Diseño, colorimetría y coloración de cejas",
      "Diseño y perfeccionamiento con modelo real",
      "Cejas con tinte + perfeccionamiento",
      "Práctica de diseño de ceja en modelo",
      "Introducción al Lash Lifting, práctica con modelo y tinte de pestañas",
      "Lash Lifting + diseño de cejas",
      "Evaluación de diseño de cejas + Lash Lifting",
      "Anatomía y fundamentos de extensiones",
      "Técnica clásica 1x1 + técnica híbrida",
      "Volumen y Mega Volumen",
      "Diseños y mapeos",
      "Efectos modernos de pestañas",
      "Perfeccionamiento de aplicación",
      "Primera aplicación con modelo real",
      "Aplicación avanzada con modelo real",
      "Diseño personalizado con modelo real",
      "Mantenimiento, relleno y retiro",
      "Servicio integral con modelo real",
      "Examen final y evaluación profesional"
    ],
    // Barbería: temario actualizado por el profesor (CEO, 07/dic/2026).
    barberia: [
      "Introducción a la barbería (teoría)",
      "Práctica con modelo: casquete corto",
      "Práctica con modelo: casquete regular",
      "Práctica con modelo: corte escolar",
      "Práctica con modelo: corte militar",
      "Práctica con modelo: light fade",
      "Práctica con modelo: low fade",
      "Práctica con modelo: mid fade",
      "Práctica con modelo: high fade",
      "Práctica con modelo: taper fade",
      "Práctica con modelo: mullet",
      "Práctica con modelo: burst fade",
      "Práctica con modelo: french crop",
      "Práctica con modelo: side part",
      "Práctica con modelo: pompadour",
      "Anatomía de barba y diseño según el rostro",
      "Práctica con modelo: ritual de barba y bigote con toalla",
      "Práctica con modelo: ritual de barba y bigote con vaporizador",
      "Práctica con modelo: delineado de ceja y limpieza facial",
      "Introducción a grecas",
      "Práctica con modelo: corte y grecas (líneas básicas)",
      "Práctica con modelo: corte y grecas avanzadas",
      "Práctica con modelo: corte, greca y pigmento",
      "Práctica con modelo: evaluación final"
    ],
    unas: [
      "Introducción a la profesión y preparación de la uña natural",
      "Gelish profesional, nail art básico y primera práctica en modelo real",
      "Perfeccionamiento de gelish y diseños creativos",
      "Retroalimentación, perfeccionamiento y evaluación de gelish",
      "Fundamentos del pedicure, anatomía del pie y primera práctica con modelo",
      "Herramientas, procedimiento y técnicas de pedicure",
      "Práctica de pedicure estético y aplicación de gelish",
      "Práctica integral y evaluación final de pedicure",
      "Introducción al acrílico y estructuras básicas",
      "Acrílico básico y diseños de temporada",
      "Efectos decorativos, relieves e introducción al 3D",
      "Aplicación integral de acrílico, velocidad y evaluación",
      "Acrílico profesional en modelo real",
      "Sistemas de construcción: tips, molde y polygel",
      "Escultura profesional y construcción con molde",
      "Retención, mantenimiento y perfeccionamiento profesional",
      "Aplicaciones integrales y combinación de sistemas",
      "Diseños avanzados y técnica libre",
      "Práctica integral en modelo real y preparación para emprender",
      "Repaso general, examen práctico final y cierre del curso"
    ]
  };

  // Devuelve el título corto del temario para una clase puntual ("Clase N"),
  // según el curso de la alumna. Solo aplica a rótulos exactos "Clase N"
  // (no a "Recuperación" ni a "Clase adicional"): una recuperación no tiene
  // un número de clase fijo, así que no se le asigna temario.
  function getClassTopicTitle(course, classLabel) {
    var match = classLabel ? /^Clase (\d+)$/.exec(classLabel) : null;
    var titles;
    var classNumber;
    if (!match) {
      return null;
    }
    titles = COURSE_CURRICULUM_TITLES[normalizeLoose(course)];
    if (!titles) {
      return null;
    }
    classNumber = parseInt(match[1], 10);
    if (!classNumber || classNumber < 1 || classNumber > titles.length) {
      return null;
    }
    return titles[classNumber - 1];
  }

  // Arma la línea de tiempo COMPLETA del curso (todas las clases esperadas,
  // calculadas con la misma fecha de inicio/día de clases/número de sesiones
  // que ya usa el panel de Pagos), cruzada contra las asistencias reales ya
  // registradas. Cada clase esperada se marca con su asistencia real si existe
  // (match exacto por fecha) o se muestra como "Programada" si aún no se le ha
  // puesto asistencia. Los registros reales que no coincidan con ninguna fecha
  // esperada (recuperaciones en otro día, por ejemplo) se agregan aparte, en su
  // lugar cronológico, para no perder ningún registro real.
  //
  // Solo se arma este roadmap completo hasta que la alumna YA tiene al menos
  // una asistencia confirmada (petición explícita del CEO: antes de eso no se
  // le muestran clases futuras). Si no se puede calcular el calendario del
  // curso (sin fecha de inicio, por ejemplo), se regresa al comportamiento
  // anterior: solo lo ya registrado, más reciente primero.
  function buildAttendanceTimelineView(student, details) {
    var records = (details && details.attendance) || [];
    var sessions = getStudentAttendanceReferenceSessions(student);
    var recordsByDate;
    var usedDates;
    var entries;
    var index;
    var record;
    var session;
    var hasConfirmedAttendance;

    if (!sessions.length) {
      return { mode: "raw", entries: records.slice().reverse() };
    }

    hasConfirmedAttendance = false;
    for (index = 0; index < records.length; index += 1) {
      if (normalizeAttendanceStatus(records[index].estado) === "Asistencia") {
        hasConfirmedAttendance = true;
        break;
      }
    }

    if (!hasConfirmedAttendance) {
      return { mode: "waiting", entries: [] };
    }

    recordsByDate = {};
    usedDates = {};
    for (index = 0; index < records.length; index += 1) {
      record = records[index];
      if (record.fecha) {
        recordsByDate[record.fecha] = record;
      }
    }

    entries = [];
    for (index = 0; index < sessions.length; index += 1) {
      session = sessions[index];
      record = recordsByDate[session.date] || null;
      if (record) {
        usedDates[session.date] = true;
      }
      entries.push({
        date: session.date,
        classLabel: session.classLabel,
        record: record,
        topic: getClassTopicTitle(student && student.curso, session.classLabel)
      });
    }

    for (index = 0; index < records.length; index += 1) {
      record = records[index];
      if (record.fecha && !usedDates[record.fecha]) {
        entries.push({ date: record.fecha, classLabel: null, record: record, topic: null });
      }
    }

    entries.sort(function (left, right) {
      if (left.date === right.date) {
        return 0;
      }
      return left.date < right.date ? -1 : 1;
    });

    return { mode: "roadmap", entries: entries };
  }

  function renderAttendanceTimelineEntry(entry) {
    var record = entry.record;
    var status;
    var state;
    var label;
    var badgeLabel;
    var dateValue = record ? (record.fecha || entry.date) : entry.date;

    if (!record) {
      return (
        '<article class="mv2-timeline-item is-scheduled">' +
        '<div class="mv2-timeline-marker" aria-hidden="true"></div>' +
        '<div class="mv2-timeline-card">' +
        '<div class="mv2-timeline-card-head">' +
        '<span class="mv2-timeline-type">' + escapeHtml(entry.classLabel || "Clase") + '</span>' +
        '<span class="mv2-timeline-badge">Programada</span>' +
        '</div>' +
        (entry.topic ? '<span class="mv2-timeline-topic">' + escapeHtml(entry.topic) + '</span>' : '') +
        '<strong>' + escapeHtml(formatDate(dateValue)) + '</strong>' +
        '</div>' +
        '</article>'
      );
    }

    status = normalizeAttendanceStatus(record.estado);
    state = getAttendanceStatusKey(status);
    label = entry.classLabel || (status === "Recuperación" ? "Recuperación" : "Clase adicional");
    badgeLabel = getAttendanceStatusLabel(status);

    return (
      '<article class="mv2-timeline-item is-' + escapeHtml(state) + '">' +
      '<div class="mv2-timeline-marker" aria-hidden="true"></div>' +
      '<div class="mv2-timeline-card">' +
      '<div class="mv2-timeline-card-head">' +
      '<span class="mv2-timeline-type">' + escapeHtml(label) + '</span>' +
      '<span class="mv2-timeline-badge">' + escapeHtml(badgeLabel) + '</span>' +
      '</div>' +
      (entry.topic ? '<span class="mv2-timeline-topic">' + escapeHtml(entry.topic) + '</span>' : '') +
      '<strong>' + escapeHtml(formatDate(dateValue)) + '</strong>' +
      '<div class="mv2-timeline-meta">' +
      timelineMeta("Observación", record.observaciones || "Sin observaciones") +
      '</div>' +
      '</div>' +
      '</article>'
    );
  }

  function getDocumentationStatusKey(status) {
    var normalized = normalizeLoose(status);
    if (normalized === "completa" || normalized === "completo") {
      return "complete";
    }
    if (normalized === "parcial") {
      return "partial";
    }
    return "incomplete";
  }

  function renderAllPanels(student, details) {
    renderPagos(student, details);
    renderAsistencias(student, details);
    renderDocumentos(student);
    renderMaterial(student);
  }

  function renderPagos(student, details) {
    var summary;
    var html;
    var index;
    var calendarEntries;
    var lateFeeSummary;
    var statusInfo = getStudentStatusInfo(student);
    if (!details || details.errors.payments) {
      byId("panelPagos").innerHTML = '<div class="mv2-panel-header"><h2>Pagos</h2><p>No pudimos cargar tus pagos en este momento.</p></div><div class="mv2-empty">No pudimos cargar tus pagos en este momento.</div>';
      return;
    }
    summary = getPaymentsSummary(details, student);
    calendarEntries = buildPaymentCalendarEntries(student, details, summary);
    lateFeeSummary = getStudentLateFeeSummary(student, details);
    html =
      '<div class="mv2-panel-header"><h2>Pagos</h2><p>' + escapeHtml(statusInfo.paymentCopy || "Tu calendario de pagos.") + '</p></div>' +
      lateFeeNoticeHtml(statusInfo, lateFeeSummary, { compact: true }) +
      '<div class="mv2-section-block"><h3>Calendario de pagos</h3>';

    if (calendarEntries.length) {
      html += '<div class="mv2-payment-calendar">';
      for (index = 0; index < calendarEntries.length; index += 1) {
        html += renderPaymentCalendarItem(calendarEntries[index]);
      }
      html += '</div>';
    } else {
      html += '<div class="mv2-empty">Aún no hay calendario de pagos disponible.</div>';
    }
    html += '</div>';
    byId("panelPagos").innerHTML = html;
  }

  function renderAsistencias(student, details) {
    var html;
    var index;
    var view;
    var rawRecord;
    var rawStatus;
    var rawLabel;
    var rawTopic;
    var statusInfo = getStudentStatusInfo(student);
    if (!details || details.errors.attendance) {
      byId("panelAsistencias").innerHTML = '<div class="mv2-panel-header"><h2>Clases / Asistencias</h2><p>No pudimos cargar tus asistencias en este momento.</p></div><div class="mv2-empty">No pudimos cargar tus asistencias en este momento.</div>';
      return;
    }
    html =
      '<div class="mv2-panel-header"><h2>Clases</h2><p>' + escapeHtml(statusInfo.attendanceCopy || "Tus clases programadas y las asistencias registradas.") + '</p></div>' +
      '<div class="mv2-section-block"><h3>Línea de tiempo de clases</h3>';

    view = buildAttendanceTimelineView(student, details);
    if (view.mode === "roadmap" && view.entries.length) {
      html += '<div class="mv2-timeline">';
      for (index = 0; index < view.entries.length; index += 1) {
        html += renderAttendanceTimelineEntry(view.entries[index]);
      }
      html += '</div>';
    } else if (view.mode === "raw" && view.entries.length) {
      html += '<div class="mv2-timeline">';
      for (index = 0; index < view.entries.length; index += 1) {
        // Sin calendario de curso calculable (ej. sin fecha de inicio), se
        // conserva el rótulo anterior por posición ("Clase 1", "Clase 2"...)
        // en vez de "Clase adicional" genérico para todo.
        rawRecord = view.entries[index];
        rawStatus = normalizeAttendanceStatus(rawRecord.estado);
        rawLabel = rawStatus === "Recuperación" ? "Recuperación" : "Clase " + (index + 1);
        rawTopic = getClassTopicTitle(student && student.curso, rawLabel);
        html += renderAttendanceTimelineEntry({ date: rawRecord.fecha, classLabel: rawLabel, record: rawRecord, topic: rawTopic });
      }
      html += '</div>';
    } else {
      html += '<div class="mv2-empty">No hay asistencias registradas todavía.</div>';
    }
    html += '</div>';
    byId("panelAsistencias").innerHTML = html;
  }

  function renderOfficialDocumentList(items, type, emptyText) {
    var stateClass = type === "delivered" ? "is-delivered" : "is-missing";
    var stateLabel = type === "delivered" ? "Entregado" : "Pendiente";
    if (!items.length) {
      return '<div class="mv2-empty">' + escapeHtml(emptyText) + '</div>';
    }
    return '<div class="mv2-doc-list mv2-official-doc-list">' + items.map(function (item) {
      return (
        '<article class="mv2-doc-item mv2-official-doc ' + stateClass + '">' +
        '<span>' + escapeHtml(stateLabel) + '</span>' +
        '<strong>' + escapeHtml(item) + '</strong>' +
        '</article>'
      );
    }).join("") + '</div>';
  }

  function renderDocumentDownloadLinks() {
    if (!DOCUMENT_DOWNLOADS.length) {
      return '<p class="mv2-document-download-note">Los formatos estarán disponibles próximamente.</p>';
    }
    return (
      '<div class="mv2-document-downloads">' +
      DOCUMENT_DOWNLOADS.map(function (documentLink) {
        return '<a class="mv2-download-link" href="' + escapeHtml(documentLink.href) + '" target="_blank" rel="noopener" download>' + escapeHtml(documentLink.label) + '</a>';
      }).join("") +
      '</div>'
    );
  }

  function renderDocumentos(student) {
    var docState = getDocumentsState(student);
    var statusKey = getDocumentationStatusKey(docState.status);
    byId("panelDocumentos").innerHTML =
      '<div class="mv2-panel-header"><h2>Documentos</h2><p>Documentos registrados en tu expediente.</p></div>' +
      '<section class="mv2-document-summary-card mv2-document-status-' + escapeHtml(statusKey) + '">' +
      '<span>Estado general</span>' +
      '<strong>' + escapeHtml(docState.status || docState.raw) + '</strong>' +
      '<p>' + escapeHtml(docState.complete ? "Tu documentación está completa." : docState.summary + ". Revisa la lista de pendientes.") + '</p>' +
      '</section>' +
      '<div class="mv2-section-block"><h3>Documentos entregados</h3>' +
      renderOfficialDocumentList(docState.delivered, "delivered", "Aún no hay documentos entregados registrados.") +
      '</div>' +
      '<div class="mv2-section-block"><h3>Documentos pendientes por entregar</h3>' +
      renderOfficialDocumentList(docState.missing, "missing", "Tu documentación está completa.") +
      '</div>' +
      '<div class="mv2-section-block"><h3>Formatos descargables</h3>' +
      renderDocumentDownloadLinks() +
      '</div>';
  }

  function normalizeScope(value) {
    var normalized = normalizeLoose(value);
    if (!normalized) {
      return "";
    }
    if (normalized === "all" || normalized.indexOf("toda la sucursal") !== -1 || normalized.indexOf("general") !== -1) {
      return "all";
    }
    if (normalized === "weekday" || normalized.indexOf("entre semana") !== -1) {
      return "weekday";
    }
    if (normalized === "weekend" || normalized.indexOf("fin de semana") !== -1 || normalized.indexOf("sabado") !== -1 || normalized.indexOf("domingo") !== -1 || normalized.indexOf("viernes") !== -1) {
      return "weekend";
    }
    return "";
  }

  function classifySchedule(student) {
    var source = normalizeLoose([student.diaClases, student.horario, student.schedule].join(" "));
    if (!source) {
      return "unknown";
    }
    if (/\bfin de semana\b/.test(source) || /\bviernes\b/.test(source) || /\bsabado\b/.test(source) || /\bdomingo\b/.test(source)) {
      return "weekend";
    }
    if (/\bentre semana\b/.test(source) || /\blunes\b/.test(source) || /\bmartes\b/.test(source) || /\bmiercoles\b/.test(source) || /\bjueves\b/.test(source)) {
      return "weekday";
    }
    return "unknown";
  }

  function resolveContact(student, details) {
    var branch = normalizeLoose(student.sucursal);
    var scheduleType = classifySchedule(student);
    var officialOverride = resolveOfficialContactOverride(student);
    var candidates = [];
    var index;
    var user;
    var staff;
    var phone;
    var coverage;
    if (officialOverride) {
      return officialOverride;
    }
    if (details && details.users && details.staff) {
      for (index = 0; index < details.users.length; index += 1) {
        user = details.users[index];
        if (normalizeLoose(user.status || "Activo") === "inactivo" || user.role !== "Director de sucursal") {
          continue;
        }
        staff = findLinkedStaff(user, details.staff);
        if (normalizeLoose((staff && staff.sucursal) || user.branch) !== branch) {
          continue;
        }
        phone = normalizePhone((staff && staff.telefono) || user.phone);
        coverage = normalizeScope((staff && staff.contactScheduleScope) || "");
        if (phone) {
          candidates.push({ phone: phone, coverage: coverage, name: (staff && staff.nombre) || user.fullName || "Dirección de sucursal" });
        }
      }
    }
    if (candidates.length === 1) {
      return candidates[0];
    }
    for (index = 0; index < candidates.length; index += 1) {
      if (scheduleType !== "unknown" && candidates[index].coverage === scheduleType) {
        return candidates[index];
      }
    }
    for (index = 0; index < candidates.length; index += 1) {
      if (candidates[index].coverage === "all") {
        return candidates[index];
      }
    }
    for (index = 0; index < BOOTSTRAP_DIRECTORS.length; index += 1) {
      if (normalizeLoose(BOOTSTRAP_DIRECTORS[index].branch) === branch && BOOTSTRAP_DIRECTORS[index].scheduleType === scheduleType) {
        return { phone: normalizePhone(BOOTSTRAP_DIRECTORS[index].phone), coverage: "bootstrap", name: "Soporte de sucursal" };
      }
    }
    return { phone: SUPPORT_WHATSAPP, coverage: "support", name: "Soporte Venezia" };
  }

  function findLinkedStaff(user, staffList) {
    var index;
    for (index = 0; index < staffList.length; index += 1) {
      if (staffList[index].linkedUserId && staffList[index].linkedUserId === user.id) {
        return staffList[index];
      }
    }
    for (index = 0; index < staffList.length; index += 1) {
      if (staffList[index].username && user.username && normalizeLoose(staffList[index].username) === normalizeLoose(user.username)) {
        return staffList[index];
      }
    }
    return null;
  }

  function whatsappUrl(phone, message) {
    var normalized = normalizePhone(phone);
    if (!normalized || normalized.length < 10) {
      normalized = SUPPORT_WHATSAPP;
    }
    return "https://wa.me/" + normalized + "?text=" + encodeURIComponent(message);
  }

  // ---------- Lista de material de higiene personal (CEO, 11/nov/2026) ----------
  // Cada alumna ve solo la lista de su curso.
  var MATERIAL_LISTS = {
    barberia: { src: "/images/mi-venezia-v2/lista-material-barberia.jpg", title: "Curso de Barbería" },
    unas: { src: "/images/mi-venezia-v2/lista-material-unas.jpg", title: "Curso de Uñas Acrílicas Profesionales" },
    pestanas: { src: "/images/mi-venezia-v2/lista-material-pestanas.jpg", title: "Curso de Cejas y Pestañas Profesionales" }
  };

  function getMaterialListForCourse(course) {
    var normalized = normalizeLoose(course);
    if (normalized.indexOf("barber") !== -1) {
      return MATERIAL_LISTS.barberia;
    }
    if (normalized.indexOf("pesta") !== -1 || normalized.indexOf("ceja") !== -1 || normalized.indexOf("lash") !== -1) {
      return MATERIAL_LISTS.pestanas;
    }
    if (normalized.indexOf("una") !== -1 || normalized.indexOf("manicur") !== -1 || normalized.indexOf("acril") !== -1) {
      return MATERIAL_LISTS.unas;
    }
    return null;
  }

  function renderMaterial(student) {
    var list = getMaterialListForCourse(student && student.curso);
    var html = '<div class="mv2-panel-header"><h2>Lista de material</h2><p>Material de higiene y uso personal. Trae tu material completo según la clase.</p></div>';
    if (!list) {
      html += '<div class="mv2-empty">Tu lista de material te la entrega Dirección.</div>';
    } else {
      html +=
        '<figure class="mv2-material-figure">' +
        '<a href="' + escapeHtml(list.src) + '" target="_blank" rel="noopener">' +
        '<img src="' + escapeHtml(list.src) + '" alt="' + escapeHtml("Lista de material de higiene personal - " + list.title) + '" loading="lazy" />' +
        '</a>' +
        '<figcaption>Toca la imagen para verla en tamaño completo.</figcaption>' +
        '</figure>';
    }
    byId("panelMaterial").innerHTML = html;
  }

  function applyGenderTheme(student) {
    var isHombre = normalizeLoose(student && student.genero) === "hombre";
    document.body.classList.toggle("mv2-theme-hombre", isHombre);
  }

  function renderDashboard(student, details) {
    try {
      applyGenderTheme(student);
      renderHeader(student, details);
      renderAllPanels(student, details);
      state.debugInfo.dashboardOpened = true;
      updateDebug();
    } catch (error) {
      showRuntimeError("Mi Venezia abrió, pero un bloque del portal no se pudo pintar completo.", error);
      renderSafeFallback(student);
    }
  }

  function renderSafeFallback(student) {
    var reminder = byId("paymentReminder");
    if (byId("heroGreeting")) {
      byId("heroGreeting").textContent = "Hola, " + (student && student.nombre ? student.nombre : "estudiante");
    }
    if (reminder) {
      reminder.hidden = false;
      reminder.innerHTML = '<div class="mv2-empty">No pudimos cargar todos los bloques, pero tu acceso es correcto. Intenta actualizar o contacta soporte.</div>';
    }
  }

  function openDashboard(student) {
    state.currentStudent = student;
    byId("loginView").hidden = true;
    if (byId("courseSelectView")) {
      byId("courseSelectView").hidden = true;
    }
    byId("dashboardView").hidden = false;
    setFeedback("");
    activateTab("inicio");
    renderDashboard(student, null);
    loadStudentDetails(student, function (details) {
      state.details = details;
      renderDashboard(student, details);
    });
  }

  // Cuando el mismo usuario/contraseña hace match con más de un expediente activo
  // (una alumna llevando dos cursos a la vez, ej. Uñas y Barbería), se le muestra
  // este selector en vez de abrirle un curso al azar/por prioridad y dejar el otro
  // invisible. Para cambiar de curso, cierra sesión y vuelve a entrar.
  function courseSelectOptionHtml(student, index) {
    var statusInfo = getStudentStatusInfo(student);
    var details = [];
    if (student.horario) {
      details.push(safe(student.horario, ""));
    }
    if (student.diaClases) {
      details.push(safe(student.diaClases, ""));
    }
    return (
      '<button type="button" class="mv2-course-option-btn" data-course-index="' + index + '">' +
      '<span class="mv2-course-option-name">' + escapeHtml(safe(student.curso, "Curso")) + '</span>' +
      (details.length ? '<span class="mv2-course-option-meta">' + escapeHtml(details.join(" · ")) + '</span>' : "") +
      '<span class="mv2-status-badge mv2-status-' + escapeHtml(statusInfo.key) + '">' + escapeHtml(statusInfo.badge) + '</span>' +
      '</button>'
    );
  }

  function showCourseSelect(candidates) {
    var list = byId("courseSelectList");
    var view = byId("courseSelectView");
    var index;
    var html = "";
    state.courseSelectCandidates = candidates;
    if (!list || !view) {
      // Sin la vista en el HTML (ej. versión vieja cacheada), no bloqueamos el
      // acceso: entra con el primer expediente, igual que el comportamiento previo.
      saveSession(candidates[0]);
      openDashboard(candidates[0]);
      return;
    }
    for (index = 0; index < candidates.length; index += 1) {
      html += courseSelectOptionHtml(candidates[index], index);
    }
    list.innerHTML = html;
    byId("loginView").hidden = true;
    view.hidden = false;
    setFeedback("");
  }

  function handleCourseSelectClick(event) {
    var button = event.target && event.target.closest ? event.target.closest("[data-course-index]") : null;
    var candidateIndex;
    var student;
    if (!button) {
      return;
    }
    candidateIndex = parseInt(button.getAttribute("data-course-index"), 10);
    student = state.courseSelectCandidates && state.courseSelectCandidates[candidateIndex];
    if (!student) {
      return;
    }
    saveSession(student);
    openDashboard(student);
  }

  function handleLogin(event) {
    var now = new Date().getTime();
    var loginUser;
    var password;
    if (event && event.preventDefault) {
      event.preventDefault();
    }
    if (state.loginBusy || now - state.lastLoginAt < 650) {
      return false;
    }
    state.lastLoginAt = now;
    loginUser = byId("loginUser") ? byId("loginUser").value : "";
    password = byId("loginPassword") ? byId("loginPassword").value : "";
    state.debugInfo.capturedUser = text(loginUser);
    state.debugInfo.normalizedUser = normalizeIdentifier(loginUser);
    state.debugInfo.passwordLength = normalizePassword(password).length;
    updateDebug();
    setLoginBusy(true, "Validando...");
    clearRuntimeMessage();
    setFeedback("Validando acceso...");

    loadStudents(function (error) {
      var candidates;
      var selectable;
      var index;
      if (error && !state.students.length) {
        setLoginBusy(false);
        showRuntimeError("No pudimos cargar la fuente de datos. Intenta de nuevo en unos segundos.", error);
        return;
      }
      candidates = findStudentLoginCandidates(loginUser, password);
      if (!candidates.length) {
        setLoginBusy(false);
        setFeedback("Usuario o contraseña incorrectos", "error");
        return;
      }
      selectable = [];
      for (index = 0; index < candidates.length; index += 1) {
        if (!isStudentDeleted(candidates[index])) {
          selectable.push(candidates[index]);
        }
      }
      if (!selectable.length) {
        showUnavailableAccessMessage();
        return;
      }
      setLoginBusy(false);
      if (selectable.length > 1) {
        showCourseSelect(selectable);
        return;
      }
      saveSession(selectable[0]);
      openDashboard(selectable[0]);
    });
    return false;
  }

  function bindEvents() {
    var form = byId("loginForm");
    var button = byId("loginButton");
    var logout = byId("logoutButton");
    var tabs = byId("tabsNav");
    if (form) {
      form.onsubmit = handleLogin;
    }
    if (button) {
      button.onclick = function () {};
      button.addEventListener("touchend", function (event) {
        handleLogin(event);
      }, false);
    }
    if (logout) {
      logout.onclick = function () {
        clearSession();
        state.currentStudent = null;
        byId("dashboardView").hidden = true;
        if (byId("courseSelectView")) {
          byId("courseSelectView").hidden = true;
        }
        byId("loginView").hidden = false;
        setFeedback("Sesión cerrada.");
      };
    }
    if (byId("courseSelectList")) {
      byId("courseSelectList").addEventListener("click", handleCourseSelectClick);
    }
    if (byId("courseSelectBackButton")) {
      byId("courseSelectBackButton").onclick = function () {
        state.courseSelectCandidates = null;
        byId("courseSelectView").hidden = true;
        byId("loginView").hidden = false;
        setFeedback("");
      };
    }
    if (tabs) {
      tabs.onclick = function (event) {
        var trigger = findAncestorWithAttribute(event.target || event.srcElement, "data-tab");
        if (trigger) {
          activateTab(trigger.getAttribute("data-tab"));
        }
      };
    }
    if (byId("dashboardView")) {
      byId("dashboardView").addEventListener("click", function (event) {
        var target = event.target || event.srcElement;
        if (findAncestorWithAttribute(target, "data-home-action")) {
          event.preventDefault();
          activateTab("inicio");
          return;
        }
        if (findAncestorWithAttribute(target, "data-documents-action")) {
          event.preventDefault();
          activateTab("documentos");
        }
      });
    }
  }

  // Sin compatibilidad garantizada de Element.closest en WebViews viejos.
  function findAncestorWithAttribute(node, attribute) {
    var current = node;
    while (current && current !== document) {
      if (current.getAttribute && current.getAttribute(attribute) !== null) {
        return current;
      }
      current = current.parentNode;
    }
    return null;
  }

  // "inicio" = pantalla de entrada (recordatorio, bono y menú). Cualquier otra
  // sección esconde la entrada y deja arriba solo la tarjeta de la alumna, con
  // "Volver al inicio" para regresar al menú (CEO, 11/nov/2026).
  function activateTab(tab) {
    var panels = document.querySelectorAll ? document.querySelectorAll(".mv2-panel") : [];
    var home = byId("homeView");
    var panelsView = byId("panelsView");
    var showHome = !tab || tab === "inicio";
    var index;
    state.activeTab = showHome ? "inicio" : tab;
    if (home) {
      home.hidden = !showHome;
    }
    if (panelsView) {
      panelsView.hidden = showHome;
    }
    for (index = 0; index < panels.length; index += 1) {
      panels[index].className = !showHome && panels[index].getAttribute("data-panel") === tab ? "mv2-panel is-active" : "mv2-panel";
    }
    try {
      window.scrollTo(0, 0);
    } catch (error) {
      addDebugError("scroll: " + getErrorMessage(error));
    }
  }

  function tryRestoreSession() {
    var session = readSession();
    var student = null;
    var matchedStudent = null;
    var index;
    if (!session || !session.studentId) {
      return;
    }
    loadStudents(function () {
      for (index = 0; index < state.students.length; index += 1) {
        if (state.students[index].id === session.studentId) {
          matchedStudent = state.students[index];
          break;
        }
      }
      if (matchedStudent && isStudentDeleted(matchedStudent)) {
        showUnavailableAccessMessage();
        return;
      }
      student = matchedStudent;
      if (student) {
        openDashboard(student);
      } else {
        clearSession();
      }
    });
  }

  function installGlobalErrors() {
    window.onerror = function (message, source, line, column, error) {
      showRuntimeError("Mi Venezia detectó un error, pero no se cerró.", error || message);
      addDebugError("window.onerror " + source + ":" + line + " " + message);
      return false;
    };
    window.onunhandledrejection = function (event) {
      var reason = event && event.reason ? event.reason : event;
      showRuntimeError("Mi Venezia detectó un error de carga, pero sigue visible.", reason);
    };
  }

  function init() {
    state.debug = getQueryFlag("debug");
    state.debugInfo.userAgent = navigator.userAgent || "";
    installGlobalErrors();
    bindEvents();
    updateDebug();
    loadStudents(function () {
      tryRestoreSession();
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
