window.__veneziaAppScriptLoaded = true;
window.__VENEZIA_APP_SCRIPT_LOADED = true;
if (window.__veneziaBootDebug && typeof window.__veneziaBootDebug.mark === "function") {
  window.__veneziaBootDebug.mark("app.js script ejecutado", "ok", "inicio de app.js");
  window.__veneziaBootDebug.mark("app.js script tag encontrado", "ok", "app.js en ejecución");
  window.__veneziaBootDebug.mark("app.js load event", "ok", "app.js empezó a ejecutarse");
}

function __veneziaGet(value, key) {
  return value == null ? undefined : value[key];
}

function __veneziaCoalesce(value, fallback) {
  return value == null ? fallback : value;
}

function scrollWindowToTopCompat() {
  try {
    window.scrollTo({ top: 0, behavior: "smooth" });
  } catch (error) {
    window.scrollTo(0, 0);
  }
}

function isVeneziaElementVisible(element) {
  let rect = null;
  let styles = null;
  if (!element || element.hidden) {
    return false;
  }
  try {
    styles = window.getComputedStyle ? window.getComputedStyle(element) : null;
  } catch (error) {
    styles = null;
  }
  if (styles && (styles.display === "none" || styles.visibility === "hidden" || styles.opacity === "0")) {
    return false;
  }
  try {
    rect = typeof element.getBoundingClientRect === "function" ? element.getBoundingClientRect() : null;
  } catch (error) {
    rect = null;
  }
  return Boolean(rect && rect.width > 0 && rect.height > 0);
}

function getVeneziaVisibleUiLabel() {
  const candidateIds = [
    "miVeneziaLoginPanel",
    "miVeneziaDashboard",
    "loginShell",
    "teacherPortalDashboard",
    "teacherPortalTemarioView",
    "teacherPortalGruposView",
    "teacherPortalActividadesView",
    "teacherPortalShell",
    "accessSelectorSection",
    "webVeneziaSection",
  ];
  for (const id of candidateIds) {
    const element = document.getElementById(id);
    if (isVeneziaElementVisible(element)) {
      return id;
    }
  }
  const activeSection = document.querySelector(".module-section.active");
  return isVeneziaElementVisible(activeSection)
    ? activeSection.id || "module-section.active"
    : "";
}

function markVeneziaVisibleUiReady(reason = "app") {
  const visibleUiLabel = getVeneziaVisibleUiLabel();
  if (!visibleUiLabel) {
    return false;
  }
  window.__veneziaVisibleUiReady = true;
  window.__VENEZIA_VISIBLE_UI_READY = true;
  if (window.__veneziaBootDebug && typeof window.__veneziaBootDebug.markVisibleUiReady === "function") {
    window.__veneziaBootDebug.markVisibleUiReady(`${reason}: ${visibleUiLabel}`);
  }
  return true;
}

const PROSPECTS_STORAGE_KEY = "venezia-one-v2-prospectos";
const STUDENTS_STORAGE_KEY = "venezia-one-v2-altas";
const ATTENDANCE_STORAGE_KEY = "venezia-one-v2-asistencias";
const PAYMENTS_STORAGE_KEY = "venezia-one-v2-pagos";
const TEACHERS_STORAGE_KEY = "venezia-one-v2-maestras";
const TEACHER_ATTENDANCE_STORAGE_KEY = "venezia-one-v2-maestras-asistencias";
const TEACHER_PAYMENTS_STORAGE_KEY = "venezia-one-v2-maestras-pagos";
const FINANCE_STORAGE_KEY = "venezia-one-v2-finanzas";
const STUDENT_ACCESS_STORAGE_KEY = "venezia-one-v2-student-access";
const INTERNAL_USERS_STORAGE_KEY = "venezia-one-v2-internal-users";
const STAFF_STORAGE_KEY = "venezia-one-v2-staff";
const WEB_SETTINGS_STORAGE_KEY = "venezia-one-v2-web-settings";
const MI_VENEZIA_SESSION_KEY = "venezia-one-v2-mi-venezia-session";
const MI_VENEZIA_V2_PATH = "/mi-venezia-v2.html";
const INTERNAL_SESSION_KEY = "venezia-one-v2-internal-session";
const INTERNAL_USER_PERMISSIONS_STORAGE_KEY = "venezia-one-v2-internal-user-permissions";
const dataService = window.VeneziaDataService;
// Mismo Reglamento Oficial 2027 que Mi Venezia V2 (antes apuntaba al
// reglamento viejo con recargo de $100). CEO, 02/dic/2026.
const REGLAMENTO_PDF_PATH = "/images/mi-venezia-v2/REGLAMENTO_OFICIAL_2027.pdf?v=20261202-recargo";
const CONTRATO_ALUMNO_PDF_PATH = "/images/CONTRATO-ALUMNO.pdf";

const INCOME_CATEGORIES = [
  "Inscripción",
  "Colegiatura",
  "Certificado P1",
  "Certificado P2",
  "Otro ingreso",
];

const EXPENSE_CATEGORIES = [
  "Renta",
  "Luz",
  "Agua",
  "Internet",
  "Publicidad",
  "Nómina",
  "Materiales",
  "Mantenimiento",
  "Otro egreso",
];

const PAYMENT_STATUS_OPTIONS = ["", "Pagado", "Parcial", "Pendiente", "No aplica"];
const PAYMENT_METHOD_OPTIONS = ["", "Efectivo", "Transferencia"];
const PAYMENT_EDITABLE_FIELDS = [
  "mensualidadPactada",
  "certificadoP1",
  "certificadoP2",
  "mensualidad1",
  "mensualidad2",
  "mensualidad3",
  "mensualidad4",
  "mensualidad5",
  "mensualidad6",
  "metodoPago",
  "cantidadPagada",
  "paymentRealDate",
  "reportes",
  "observaciones",
  "lastMonthlyPaymentStatus",
  "continuityStatus",
  "nextCourse",
  "nextCourseStartDate",
];
const PAYMENT_LAST_MONTHLY_STATUS_OPTIONS = ["", "Pendiente", "Pagada"];
const CONTINUITY_STATUS_OPTIONS = [
  { value: "active_payment_pending", label: "Activa para cobro" },
  { value: "pending_followup", label: "Pendiente de seguimiento" },
  { value: "will_continue", label: "Sí continuará" },
  { value: "will_not_continue", label: "No continuará" },
];
const NEXT_COURSE_OPTIONS = ["", "Uñas", "Pestañas", "Barbería", "Maquillaje"];
const STUDENT_LIFECYCLE_STATUS = {
  ACTIVE: "active",
  COMPLETED_PENDING_CONTINUITY: "completed_pending_continuity",
  ARCHIVED_NO_CONTINUATION: "archived_no_continuation",
  ENROLLED_TO_NEXT_COURSE: "enrolled_to_next_course",
};
const ATTENDANCE_COURSE_COMPLETED_STATUS = "Curso finalizado";
const ATTENDANCE_DROPPED_STATUSES = ["Baja temporal", "Baja definitiva"];
const ATTENDANCE_STATUS_OPTIONS = ["", "Asistencia", "Permiso", "Falta"];
const STUDENT_DOCUMENT_REQUIREMENTS = [
  "Reglamento Oficial 2027",
  "Carta Compromiso de Inscripción",
  "Acta de nacimiento",
  "CURP",
  "INE",
  "Comprobante de domicilio",
  "Comprobante de último grado de estudios",
];
const TEACHER_SPECIALTY_OPTIONS = ["Uñas", "Pestañas", "Maquillaje", "Barbería", "COORD de maestras"];
const TEACHER_SHIFT_OPTIONS = ["Matutino", "Vespertino", "Ambos"];
const DIRECTOR_CONTACT_SCOPE_OPTIONS = [
  { value: "", label: "Sin definir / único responsable" },
  { value: "all", label: "Toda la sucursal" },
  { value: "weekday", label: "Entre semana" },
  { value: "weekend", label: "Fin de semana" },
];
const TEACHER_ATTENDANCE_STATUS_OPTIONS = ["Asistió", "Falta", "Permiso"];
const TEACHER_OPERATIONAL_STATUS_OPTIONS = ["Activo", "Inactivo"];
const TEACHER_PAYMENT_TYPE = "Por turnos trabajados";
// "miss de …" se cambió a "docente de …" (CEO, 11/nov/2026). Los valores
// "miss" se siguen reconociendo por si queda algún registro sin actualizar.
const TEACHER_ELIGIBLE_POSITIONS = new Set([
  "docente de uñas",
  "docente de pestañas",
  "docente de maquillaje",
  "docente de barbería",
  "docente de barberia",
  "miss de uñas",
  "miss de pestañas",
  "miss de maquillaje",
  "miss de barbería",
  "miss de barberia",
  "coordinadora de maestras",
]);
const TEACHER_ELIGIBLE_POSITION_FRAGMENTS = [
  "miss",
  "maestra",
  "docente",
  "instructora",
  "instructor",
  "coordinadora de maestras",
  "coord de maestras",
  "coord maestras",
];
const DEFAULT_ATTENDANCE_SESSION_COUNT = 16;
const STANDARD_COURSE_SESSION_COUNT = 20;
const BARBERIA_COURSE_SESSION_COUNT = 24;
const LEGACY_BARBERIA_SESSION_COUNT = 20;
const EXTENDED_DURATION_CUTOFF_DATE = "2026-07-26";
const EXTENDED_DURATION_STUDENT_NAMES = new Set([
  "valeria perez perez",
  "alexandra daniela salazar aguilar",
  "luz gabriela sanchez leon",
  "ariana rodriguez flores",
  "alison abril hernandez roman",
  "liliana sanchez bueno",
  "aaron hernandez aguilar",
  "yoselin perez papalotzi",
  "denis meneses vasquez",
  "juliet perez rojas",
  "adelaida azucena jimenez perez",
  // Su registro guarda el nombre como "TORRES ORTEGA MONTSERRAT" (apellidos
  // primero), no "Montserrat Torres Ortega". normalizeLooseText no reordena
  // palabras, así que la entrada anterior nunca hacía match contra
  // EXTENDED_DURATION_STUDENT_NAMES.has(...) y ella seguía con la duración
  // legacy de Uñas (16 sesiones) en vez de las 20 que le corresponden.
  "torres ortega montserrat",
  "cynthia jefte nava mazon",
]);
// Catálogo FIJO de cursos, días y horarios para altas nuevas (regla de negocio
// de Ismael, 11/nov/2026; reemplaza las listas sueltas del 28/ago y 03/sep).
// Es la única fuente de verdad del formulario de Altas: el día que se ofrece
// depende del curso, y el horario depende del curso Y del día. Ver
// ALTA_COURSE_CATALOG, getAltaDiaClasesOptionsForCurso(),
// getAltaHorarioOptionsForCurso() y handleAltaScheduleFieldChange().
// - "value" es el nombre corto que se GUARDA en student.curso ("Barbería",
//   "Uñas", "Pestañas"). No se cambia: de ese valor dependen pagos,
//   asistencias, el temario del Portal Docente y Mi Venezia.
// - "label" es el nombre oficial que se MUESTRA en el formulario.
// - "keywords" sirve para reconocer el curso cuando llega escrito a mano
//   desde el CRM ("Barberia", "corte", "uñas"...), ver resolveAltaCursoFromText().
// Solo aplica a altas nuevas: las alumnas existentes conservan el curso, día,
// horario y tipo de acceso con el que ya fueron dadas de alta (p. ej.
// "Maquillaje", "Entre semana" o "Plata"), aunque ya no se ofrezcan.
// "Martes y Miércoles" es un solo grupo que asiste los 2 días: Asistencias
// genera automáticamente las 2 fechas por semana — ver
// MULTI_DAY_ATTENDANCE_SCHEDULES, getAttendanceSessionGroups() y
// alignDateToSelectedClassDay().
const ALTA_HORARIO_OPTIONS_BARBERIA = ["9am a 12pm", "12pm a 3pm", "4pm a 7pm"];
const ALTA_HORARIO_OPTIONS_DEFAULT = ["9am a 1pm", "2pm a 6pm"];
const ALTA_HORARIO_OPTIONS_MARTES_MIERCOLES = ["9am a 11am", "12pm a 2pm", "3pm a 5pm"];
const ALTA_SCHEDULE_BARBERIA = [
  { dia: "Viernes", horarios: ALTA_HORARIO_OPTIONS_BARBERIA },
  { dia: "Sábado", horarios: ALTA_HORARIO_OPTIONS_BARBERIA },
  { dia: "Domingo", horarios: ALTA_HORARIO_OPTIONS_BARBERIA },
];
const ALTA_SCHEDULE_UNAS_PESTANAS = [
  { dia: "Martes y Miércoles", horarios: ALTA_HORARIO_OPTIONS_MARTES_MIERCOLES },
  { dia: "Jueves", horarios: ALTA_HORARIO_OPTIONS_DEFAULT },
  { dia: "Viernes", horarios: ALTA_HORARIO_OPTIONS_DEFAULT },
  { dia: "Sábado", horarios: ALTA_HORARIO_OPTIONS_DEFAULT },
  { dia: "Domingo", horarios: ALTA_HORARIO_OPTIONS_DEFAULT },
];
const ALTA_COURSE_CATALOG = [
  {
    value: "Barbería",
    label: "Corte y Barbería Profesional",
    keywords: ["barber", "corte"],
    schedule: ALTA_SCHEDULE_BARBERIA,
  },
  {
    value: "Uñas",
    label: "Manicura y Uñas Acrílicas Profesionales",
    keywords: ["una", "manicur", "acrilic"],
    schedule: ALTA_SCHEDULE_UNAS_PESTANAS,
  },
  {
    value: "Pestañas",
    label: "Diseño de Ceja y Lashista Profesional",
    keywords: ["pestan", "lash", "ceja"],
    schedule: ALTA_SCHEDULE_UNAS_PESTANAS,
  },
];
const ALTA_ACCESO_OPTIONS = ["Platinum", "Oro", "Beca Venezia"];
const DATA_RESET_VERSION = "2026-04-07-clean-reset";
const BALANCE_PAYMENT_CONCEPT_FIELDS = [
  { key: "certificadoP1", label: "Pago C1", movementLabel: "C1" },
  { key: "certificadoP2", label: "Pago C2", movementLabel: "C2" },
  { key: "mensualidad1", label: "Mensualidad 1", movementLabel: "Mensualidad 1" },
  { key: "mensualidad2", label: "Mensualidad 2", movementLabel: "Mensualidad 2" },
  { key: "mensualidad3", label: "Mensualidad 3", movementLabel: "Mensualidad 3" },
  { key: "mensualidad4", label: "Mensualidad 4", movementLabel: "Mensualidad 4" },
  { key: "mensualidad5", label: "Mensualidad 5", movementLabel: "Mensualidad 5" },
  { key: "mensualidad6", label: "Mensualidad 6", movementLabel: "Mensualidad 6" },
];
const PAYMENT_CONCEPT_DETAIL_FIELDS = [
  { key: "mensualidad1", label: "MEN1", movementLabel: "Mensualidad 1" },
  { key: "mensualidad2", label: "MEN2", movementLabel: "Mensualidad 2" },
  { key: "certificadoP1", label: "C1", movementLabel: "C1" },
  { key: "mensualidad3", label: "MEN3", movementLabel: "Mensualidad 3" },
  { key: "certificadoP2", label: "C2", movementLabel: "C2" },
  { key: "mensualidad4", label: "MEN4", movementLabel: "Mensualidad 4" },
  { key: "mensualidad5", label: "MEN5", movementLabel: "Mensualidad 5" },
  { key: "mensualidad6", label: "MEN6", movementLabel: "Mensualidad 6" },
];
const PAYMENT_CONCEPT_FIELD_KEYS = new Set(PAYMENT_CONCEPT_DETAIL_FIELDS.map(({ key }) => key));
const CERTIFICATE_PAYMENT_EXPECTED_AMOUNTS = {
  certificadoP1: "1500",
  certificadoP2: "1200",
};
const PAYMENT_FINANCE_ELIGIBLE_STATUSES = new Set(["Pagado", "Parcial"]);
const PAYMENT_FINANCE_REFERENCE_PREFIX = "student_payments:";
const ALTA_INSCRIPTION_FINANCE_REFERENCE_PREFIX = "alta_inscription:";
const ALTA_FINANCE_SOURCE = "altas";
const ALTA_INSCRIPTION_CONCEPT_KEY = "inscription_payment";
const ALTA_INSCRIPTION_CONCEPT_LABEL = "Pago de inscripción";
const BALANCE_EXPENSE_FINANCE_REFERENCE_PREFIX = "balance-expense:";
const BALANCE_FINANCE_SOURCE = "balance";
const BALANCE_EXPENSE_CONCEPT_KEY = "balance_expense";
const PAYMENT_TRACE_STUDENT_NAMES = new Set([
  "SELENE ABREGON GUILLEN",
  "ADRIANA PRIETO ZAMORANO",
  "GERARDO ANTONIO JIMENEZ ELIZARRARAS",
  "HELEN KARINA QUINTERO DURAN",
  "JAQUELIN HUERTA RODRIGUEZ",
  "CYNTHIA JEFTE NAVA MAZON",
  "MELANI CARCANO PEREZ",
  "MELANI CARCAÑO PEREZ",
]);
const PAYMENT_COMPARISON_STUDENT_NAMES = new Set([
  "HELEN KARINA QUINTERO DURAN",
  "JAQUELIN HUERTA RODRIGUEZ",
]);
const paymentComparisonSnapshots = new Map();
const paymentLastInteractedConceptByStudentId = new Map();
const paymentSaveStudentIds = new Set();
const STUDENT_PAYMENT_REFERENCE_RULES = [
  { field: "mensualidad1", label: "Men1", sessionIndex: 0 },
  { field: "mensualidad2", label: "Men2", sessionIndex: 3 },
  { field: "certificadoP1", label: "C1", sessionIndex: 4 },
  { field: "mensualidad3", label: "Men3", sessionIndex: 7 },
  { field: "certificadoP2", label: "C2", sessionIndex: 8 },
  { field: "mensualidad4", label: "Men4", sessionIndex: 11 },
  { field: "mensualidad5", label: "Men5", sessionIndex: 15 },
  { field: "mensualidad6", label: "Men6", sessionIndex: 19, onlySixthMonth: true },
];
// Moratorio automático por atraso de pago (regla de negocio de Ismael,
// 05/sep/2026): si un concepto sigue "Pendiente" después de su fecha de
// referencia (la misma que ya se usa en Pagos/Asistencias/Mi Venezia, ver
// STUDENT_PAYMENT_REFERENCE_RULES) y ya pasó del mediodía hora Ciudad de
// México de ese día sin reflejarse el pago, se cobra $100 y otros $100 por
// cada día completo adicional que siga sin pagarse. No hay botón ni proceso
// en segundo plano: se calcula al vuelo cada vez que se abre Pagos, el
// expediente o Mi Venezia (ver getStudentLateFeeSummary más abajo).
// Moratorio (CEO, 02/dic/2026): $50 por cada día de atraso, SIN tope: se
// sigue acumulando hasta que se cubra el pago (10 días = $500, 11 = $550,
// 30 = $1,500). No aplica a la inscripción; sí a mensualidades y C1/C2. El corte
// ya no es fijo a mediodía: empieza a correr cuando TERMINA la clase de la
// alumna el día de pago (sábado 9am a 1pm -> desde la 1:00 pm; grupo martes
// y miércoles -> desde que termina la clase del martes). Si no se puede leer
// su horario, se usa el mediodía como antes.
const LATE_FEE_DAILY_AMOUNT = 50;
const LATE_FEE_GRACE_CUTOFF_HOUR = 12;

const ATTENDANCE_PRIORITY_PAYMENT_REFERENCE_FIELDS = new Set([
  "mensualidad1",
  "mensualidad2",
  "certificadoP1",
  "certificadoP2",
]);
const ATTENDANCE_STATUS_LABELS = {
  Asistencia: "A",
  Permiso: "P",
  Falta: "F",
};
const attendanceSaveStudentIds = new Set();

const BASE_ROLE_PERMISSIONS = {
  "Director General": ["dashboard", "crm-prospectos", "altas", "asistencias", "maestras", "pagos", "balance", "finanzas", "web-venezia", "mi-venezia"],
  Gerente: ["crm-prospectos", "altas"],
  "Director de sucursal": ["altas", "asistencias", "maestras", "pagos", "balance", "finanzas"],
  Asesora: ["crm-prospectos"],
  Maestra: ["asistencias", "maestras"],
  Alumna: ["mi-venezia"],
};

const BRANCH_LIMITED_ROLES = new Set(["Director de sucursal", "Maestra", "Asesora"]);
const TEACHER_BASE_INTERNAL_MODULES = new Set(["asistencias", "maestras"]);
const INTERNAL_PLATFORM_MODULE_ORDER = [
  "dashboard",
  "crm-prospectos",
  "altas",
  "asistencias",
  "maestras",
  "pagos",
  "balance",
  "finanzas",
  "personal",
  "usuarios-accesos",
];
const TEACHER_ACCESS_ROLE_LABELS = new Set([
  "maestra",
  "docente",
  "docente de unas",
  "docente de pestanas",
  "docente de maquillaje",
  "docente de barberia",
  "miss de unas",
  "miss de pestanas",
  "miss de maquillaje",
  "miss de barberia",
  "coord de maestras",
  "coordinadora de maestras",
]);
const ALL_MODULE_PERMISSIONS = [
  "dashboard",
  "crm-prospectos",
  "altas",
  "asistencias",
  "maestras",
  "pagos",
  "balance",
  "finanzas",
  "web-venezia",
  "mi-venezia",
  "usuarios-accesos",
  "personal",
];

const form = document.getElementById("prospectForm");
const loginShell = document.getElementById("loginShell");
const teacherPortalShell = document.getElementById("teacherPortalShell");
const appShell = document.getElementById("appShell");
const sidebarShell = document.querySelector(".sidebar");
const topbarShell = document.querySelector(".topbar");
const mainContentShell = document.querySelector(".main-content");
const internalLoginForm = document.getElementById("internalLoginForm");
const internalLoginError = document.getElementById("internalLoginError");
const openStudentPortalButton = document.getElementById("openStudentPortalButton");
const closeLoginPanelButton = document.getElementById("closeLoginPanelButton");
const publicInternalAccessButton = document.getElementById("publicInternalAccessButton");
const publicStudentAccessButton = document.getElementById("publicStudentAccessButton");
const footerInternalAccessButton = document.getElementById("footerInternalAccessButton");
const footerStudentAccessButton = document.getElementById("footerStudentAccessButton");
const internalLogoutButton = document.getElementById("internalLogoutButton");
const userBadge = document.getElementById("userBadge");
const clearButton = document.getElementById("clearButton");
const internalUserForm = document.getElementById("internalUserForm");
const internalUserClearButton = document.getElementById("internalUserClearButton");
const internalUserSubmitButton = document.getElementById("internalUserSubmitButton");
const internalUsersTableBody = document.getElementById("internalUsersTableBody");
const internalUsersEmptyState = document.getElementById("internalUsersEmptyState");
const staffForm = document.getElementById("staffForm");
const staffClearButton = document.getElementById("staffClearButton");
const staffSubmitButton = document.getElementById("staffSubmitButton");
const staffTableBody = document.getElementById("staffTableBody");
const staffEmptyState = document.getElementById("staffEmptyState");
const staffFechaNacimiento = document.getElementById("staffFechaNacimiento");
const staffAccessUsername = document.getElementById("staffAccessUsername");
const staffTemporaryPassword = document.getElementById("staffTemporaryPassword");
const directorAvisoForm = document.getElementById("directorAvisoForm");
const directorAvisoTitulo = document.getElementById("directorAvisoTitulo");
const directorAvisoMensaje = document.getElementById("directorAvisoMensaje");
const directorAvisoSubmitButton = document.getElementById("directorAvisoSubmitButton");
const directorAvisoFeedback = document.getElementById("directorAvisoFeedback");
const directorAvisosTableBody = document.getElementById("directorAvisosTableBody");
const directorAvisosEmptyState = document.getElementById("directorAvisosEmptyState");
const altaForm = document.getElementById("altaForm");
const clearAltaButton = document.getElementById("clearAltaButton");
const altaValidationAlert = document.getElementById("altaValidationAlert");
const altaSummaryStudentCode = document.getElementById("altaSummaryStudentCode");
const altaSummaryNombre = document.getElementById("altaSummaryNombre");
const altaSummaryCurso = document.getElementById("altaSummaryCurso");
const altaSummarySucursal = document.getElementById("altaSummarySucursal");
const altaSummaryAcceso = document.getElementById("altaSummaryAcceso");
const altaSummaryHorario = document.getElementById("altaSummaryHorario");
const altaSummaryFechaInicio = document.getElementById("altaSummaryFechaInicio");
const altaSummaryMetodoPago = document.getElementById("altaSummaryMetodoPago");
const altaSummaryCantidadPago = document.getElementById("altaSummaryCantidadPago");
const altaSummaryPortalUser = document.getElementById("altaSummaryPortalUser");
const altaSummaryPortalPassword = document.getElementById("altaSummaryPortalPassword");
const altaFechaAltaDisplay = document.getElementById("altaFechaAltaDisplay");
const altaDocumentosField = document.getElementById("altaDocumentos");
const altaDocumentChecklist = document.getElementById("altaDocumentChecklist");
const altaClaveElector = document.getElementById("altaClaveElector");
const altaClaveElectorLabel = document.getElementById("altaClaveElectorLabel");
const altaConfirmCard = document.getElementById("altaConfirmCard");
const altaConfirmMessage = document.getElementById("altaConfirmMessage");
const altaConfirmStudentCode = document.getElementById("altaConfirmStudentCode");
const altaConfirmNombre = document.getElementById("altaConfirmNombre");
const altaConfirmCurso = document.getElementById("altaConfirmCurso");
const altaConfirmSucursal = document.getElementById("altaConfirmSucursal");
const altaConfirmAcceso = document.getElementById("altaConfirmAcceso");
const altaConfirmHorario = document.getElementById("altaConfirmHorario");
const altaConfirmFechaAlta = document.getElementById("altaConfirmFechaAlta");
const altaConfirmFechaInicio = document.getElementById("altaConfirmFechaInicio");
const altaConfirmMetodoPago = document.getElementById("altaConfirmMetodoPago");
const altaConfirmCantidadPago = document.getElementById("altaConfirmCantidadPago");
const altaConfirmPortalUser = document.getElementById("altaConfirmPortalUser");
const altaConfirmPortalPassword = document.getElementById("altaConfirmPortalPassword");
const altaConfirmProceedButton = document.getElementById("altaConfirmProceedButton");
const altaConfirmCancelButton = document.getElementById("altaConfirmCancelButton");
const altaDateFilter = document.getElementById("altaDateFilter");
const altaDateFilterClearButton = document.getElementById("altaDateFilterClearButton");
const altaDayCount = document.getElementById("altaDayCount");
const altaWeekCount = document.getElementById("altaWeekCount");
const altaMonthCount = document.getElementById("altaMonthCount");
const altaPendingStartCount = document.getElementById("altaPendingStartCount");
const altaPendingStartMeta = document.getElementById("altaPendingStartMeta");
const altaPendingFilterChips = Array.from(document.querySelectorAll("[data-alta-pending-filter]"));
const altaContinuityTableBody = document.getElementById("altaContinuityTableBody");
const altaContinuityEmptyState = document.getElementById("altaContinuityEmptyState");
const altaActiveTlaxcala = document.getElementById("altaActiveTlaxcala");
const altaActivePuebla = document.getElementById("altaActivePuebla");
const altaActiveTotal = document.getElementById("altaActiveTotal");
const altaHistoryTotal = document.getElementById("altaHistoryTotal");
const altaHistoryBeca = document.getElementById("altaHistoryBeca");
const altaHistoryTlaxcala = document.getElementById("altaHistoryTlaxcala");
const altaHistoryPuebla = document.getElementById("altaHistoryPuebla");
const altaHistoryTableBody = document.getElementById("altaHistoryTableBody");
const altaHistoryEmptyState = document.getElementById("altaHistoryEmptyState");
const financeForm = document.getElementById("financeForm");
const financeClearButton = document.getElementById("financeClearButton");
const financeSubmitButton = document.getElementById("financeSubmitButton");
const searchInput = document.getElementById("searchInput");
const crmAdvisorFilter = document.getElementById("crmAdvisorFilter");
const crmFilterScheduled = document.getElementById("crmFilterScheduled");
const crmFilterEnrolled = document.getElementById("crmFilterEnrolled");
const crmProspectsToggleButton = document.getElementById("crmProspectsToggleButton");
const monthFilter = document.getElementById("monthFilter");
const dashboardBranchFilter = document.getElementById("dashboardBranchFilter");
const dashboardMonthFilter = document.getElementById("dashboardMonthFilter");
const tableBody = document.getElementById("prospectsTableBody");
const emptyState = document.getElementById("emptyState");
const crmCountScheduled = document.getElementById("crmCountScheduled");
const crmCountEnrolled = document.getElementById("crmCountEnrolled");
const pendingAltasTableBody = document.getElementById("pendingAltasTableBody");
const pendingAltasEmptyState = document.getElementById("pendingAltasEmptyState");
const submitButton = document.getElementById("submitButton");
const navItems = document.querySelectorAll(".nav-item");
const moduleBadge = document.getElementById("moduleBadge");
const accessSelectorName = document.getElementById("accessSelectorName");
const accessSelectorSummary = document.getElementById("accessSelectorSummary");
const accessSelectorCards = document.getElementById("accessSelectorCards");
const accessSelectorLogoutButton = document.getElementById("accessSelectorLogoutButton");

const attendanceDate = document.getElementById("attendanceDate");
const attendanceSearchInput = document.getElementById("attendanceSearchInput");
const attendanceSearchRow = attendanceSearchInput ? attendanceSearchInput.closest(".attendance-search-row") : null;
const attendanceSucursalFilter = document.getElementById("attendanceSucursalFilter");
const attendanceCursoFilter = document.getElementById("attendanceCursoFilter");
const attendanceHorarioFilter = document.getElementById("attendanceHorarioFilter");
const attendanceDayFilter = document.getElementById("attendanceDayFilter");
const attendanceTableHead = document.getElementById("attendanceTableHead");
const attendanceTableBody = document.getElementById("attendanceTableBody");
const attendanceEmptyState = document.getElementById("attendanceEmptyState");
const attendanceGraduatesTableBody = document.getElementById("attendanceGraduatesTableBody");
const attendanceGraduatesEmptyState = document.getElementById("attendanceGraduatesEmptyState");
const attendanceHistoryPanel = document.getElementById("attendanceHistoryPanel");
const attendanceHistoryTitle = document.getElementById("attendanceHistoryTitle");
const attendanceHistoryBody = document.getElementById("attendanceHistoryBody");
const attendanceHistoryEmptyState = document.getElementById("attendanceHistoryEmptyState");
const attendanceSummaryGrid = document.getElementById("attendanceSummaryGrid");
const attendanceGroupCount = document.getElementById("attendanceGroupCount");
const attendanceToggleButton = document.getElementById("attendanceToggleButton");
const teacherForm = document.getElementById("teacherForm");
const teacherClearButton = document.getElementById("teacherClearButton");
const teacherSubmitButton = document.getElementById("teacherSubmitButton");
const teacherStaffId = document.getElementById("teacherStaffId");
const teacherPosition = document.getElementById("teacherPosition");
const teacherCoverageSpecialty = document.getElementById("teacherCoverageSpecialty");
const teachersTableBody = document.getElementById("teachersTableBody");
const teachersEmptyState = document.getElementById("teachersEmptyState");
const teacherConfigHelper = document.getElementById("teacherConfigHelper");
const teacherAttendanceForm = document.getElementById("teacherAttendanceForm");
const teacherAttendanceClearButton = document.getElementById("teacherAttendanceClearButton");
const teacherAttendanceSubmitButton = document.getElementById("teacherAttendanceSubmitButton");
const teacherAttendanceHelper = document.getElementById("teacherAttendanceHelper");
const teacherAttendanceDate = document.getElementById("teacherAttendanceDate");
const teacherAttendanceBranch = document.getElementById("teacherAttendanceBranch");
const teacherAttendanceTeacherId = document.getElementById("teacherAttendanceTeacherId");
const teacherAttendanceSpecialty = document.getElementById("teacherAttendanceSpecialty");
const teacherAttendanceShift = document.getElementById("teacherAttendanceShift");
const teacherAttendanceStatus = document.getElementById("teacherAttendanceStatus");
const teacherAttendanceTableBody = document.getElementById("teacherAttendanceTableBody");
const teacherAttendanceEmptyState = document.getElementById("teacherAttendanceEmptyState");
const teacherAttendanceHistoryPanel = document.getElementById("teacherAttendanceHistoryPanel");
const teacherOperationalStatus = document.getElementById("teacherOperationalStatus");
const teacherSummaryBranchFilter = document.getElementById("teacherSummaryBranchFilter");
const teacherSummaryTeacherFilter = document.getElementById("teacherSummaryTeacherFilter");
const teacherSummaryMonthFilter = document.getElementById("teacherSummaryMonthFilter");
const teacherSummaryFortnightFilter = document.getElementById("teacherSummaryFortnightFilter");
const teacherSummaryDateFromFilter = document.getElementById("teacherSummaryDateFromFilter");
const teacherSummaryDateToFilter = document.getElementById("teacherSummaryDateToFilter");
const teacherSummaryTableBody = document.getElementById("teacherSummaryTableBody");
const teacherSummaryEmptyState = document.getElementById("teacherSummaryEmptyState");
const teacherQuincenalSummaryPanel = document.getElementById("teacherQuincenalSummaryPanel");
const teacherCountStat = document.getElementById("teacherCountStat");
const teacherWorkedDaysStat = document.getElementById("teacherWorkedDaysStat");
const teacherIncidentsStat = document.getElementById("teacherIncidentsStat");
const teacherPayrollStat = document.getElementById("teacherPayrollStat");
const teacherPaidStat = document.getElementById("teacherPaidStat");
const teacherPendingStat = document.getElementById("teacherPendingStat");
const teacherPaymentForm = document.getElementById("teacherPaymentForm");
const teacherPaymentClearButton = document.getElementById("teacherPaymentClearButton");
const teacherPaymentSubmitButton = document.getElementById("teacherPaymentSubmitButton");
const teacherPaymentTeacherId = document.getElementById("teacherPaymentTeacherId");
const teacherPaymentBranch = document.getElementById("teacherPaymentBranch");
const teacherPaymentDate = document.getElementById("teacherPaymentDate");
const teacherPaymentMonth = document.getElementById("teacherPaymentMonth");
const teacherPaymentFortnight = document.getElementById("teacherPaymentFortnight");
const teacherPaymentSpecialty = document.getElementById("teacherPaymentSpecialty");
const teacherPaymentShift = document.getElementById("teacherPaymentShift");
const teacherPaymentAmount = document.getElementById("teacherPaymentAmount");
const teacherPaymentAmountHint = document.getElementById("teacherPaymentAmountHint");
const teacherPaymentHelper = document.getElementById("teacherPaymentHelper");
const teacherPaymentsHistoryPanel = document.getElementById("teacherPaymentsHistoryPanel");
const teacherPaymentsTableBody = document.getElementById("teacherPaymentsTableBody");
const teacherPaymentsEmptyState = document.getElementById("teacherPaymentsEmptyState");
const studentFileOverlay = document.getElementById("studentFileOverlay");
const studentFileCloseButton = document.getElementById("studentFileCloseButton");
const studentFileTitle = document.getElementById("studentFileTitle");
const studentFileSummary = document.getElementById("studentFileSummary");
const studentFileQuickActions = document.getElementById("studentFileQuickActions");
const studentFileGeneral = document.getElementById("studentFileGeneral");
const studentFileAcademic = document.getElementById("studentFileAcademic");
const studentFileAdministrative = document.getElementById("studentFileAdministrative");
const studentFilePortal = document.getElementById("studentFilePortal");
const studentFilePayments = document.getElementById("studentFilePayments");
const studentFileAttendanceSummary = document.getElementById("studentFileAttendanceSummary");
const studentFileAttendanceBody = document.getElementById("studentFileAttendanceBody");
const studentFileAttendanceEmptyState = document.getElementById("studentFileAttendanceEmptyState");
const studentFileNotes = document.getElementById("studentFileNotes");

const paymentsTableBody = document.getElementById("paymentsTableBody");
const paymentsEmptyState = document.getElementById("paymentsEmptyState");
const paymentsTodayTotal = document.getElementById("paymentsTodayTotal");
const paymentsActiveStudentsCount = document.getElementById("paymentsActiveStudentsCount");
const paymentsCompletedCourseCount = document.getElementById("paymentsCompletedCourseCount");
const paymentsToggleButton = document.getElementById("paymentsToggleButton");
const paymentsRegisteredCount = document.getElementById("paymentsRegisteredCount");
const paymentsPendingCount = document.getElementById("paymentsPendingCount");
const paymentsMensualidadesPaid = document.getElementById("paymentsMensualidadesPaid");
const paymentsSearchInput = document.getElementById("paymentsSearchInput");
const paymentsMonthFilter = document.getElementById("paymentsMonthFilter");
const paymentsLateFeeOnlyFilterInput = document.getElementById("paymentsLateFeeOnlyFilter");
const paymentsLateFeeStudentsCount = document.getElementById("paymentsLateFeeStudentsCount");
const paymentsLateFeeTotalAmount = document.getElementById("paymentsLateFeeTotalAmount");
const paymentsSyncPendingBanner = document.getElementById("paymentsSyncPendingBanner");
const paymentsSyncPendingList = document.getElementById("paymentsSyncPendingList");
const paymentsMonthlyIncome = document.getElementById("paymentsMonthlyIncome");
const paymentsTlaxcalaCount = document.getElementById("paymentsTlaxcalaCount");
const paymentsPueblaCount = document.getElementById("paymentsPueblaCount");
const paymentsUpcomingTitle = document.getElementById("paymentsUpcomingTitle");
const paymentsUpcomingSubtitle = document.getElementById("paymentsUpcomingSubtitle");
const paymentsUpcomingTableBody = document.getElementById("paymentsUpcomingTableBody");
const paymentsUpcomingEmptyState = document.getElementById("paymentsUpcomingEmptyState");
const paymentsFollowingWeekendSubtitle = document.getElementById("paymentsFollowingWeekendSubtitle");
const paymentsFollowingWeekendTableBody = document.getElementById("paymentsFollowingWeekendTableBody");
const paymentsFollowingWeekendEmptyState = document.getElementById("paymentsFollowingWeekendEmptyState");
const paymentsReviewTableBody = document.getElementById("paymentsReviewTableBody");
const paymentsReviewEmptyState = document.getElementById("paymentsReviewEmptyState");
const paymentsOverdueTableBody = document.getElementById("paymentsOverdueTableBody");
const directorToolsPanel = document.getElementById("directorToolsPanel");
const directorToolsSummary = document.getElementById("directorToolsSummary");
const directorRepairButton = document.getElementById("directorRepairButton");
const directorBackupButton = document.getElementById("directorBackupButton");
const directorToolsBackupStatus = document.getElementById("directorToolsBackupStatus");
const paymentsOverdueSubtitle = document.getElementById("paymentsOverdueSubtitle");
const paymentsOverdueEmptyState = document.getElementById("paymentsOverdueEmptyState");
const paymentsContinuityTableBody = document.getElementById("paymentsContinuityTableBody");
const paymentsContinuityEmptyState = document.getElementById("paymentsContinuityEmptyState");
const paymentsArchivedTableBody = document.getElementById("paymentsArchivedTableBody");
const paymentsArchivedEmptyState = document.getElementById("paymentsArchivedEmptyState");
const balanceBranchFilter = document.getElementById("balanceBranchFilter");
const balanceDateFilter = document.getElementById("balanceDateFilter");
const balanceIncomeCashTotal = document.getElementById("balanceIncomeCashTotal");
const balanceIncomeTransferTotal = document.getElementById("balanceIncomeTransferTotal");
const balanceInscriptionCashTotal = document.getElementById("balanceInscriptionCashTotal");
const balanceInscriptionTransferTotal = document.getElementById("balanceInscriptionTransferTotal");
const balanceExpenseTotal = document.getElementById("balanceExpenseTotal");
const balanceCashMethodTotal = document.getElementById("balanceCashMethodTotal");
const balanceTransferMethodTotal = document.getElementById("balanceTransferMethodTotal");
const balanceCashTotal = document.getElementById("balanceCashTotal");
const balanceSummaryIncome = document.getElementById("balanceSummaryIncome");
const balanceSummaryExpense = document.getElementById("balanceSummaryExpense");
const balanceSummaryCash = document.getElementById("balanceSummaryCash");
const balanceIncomeTableBody = document.getElementById("balanceIncomeTableBody");
const balanceIncomeEmptyState = document.getElementById("balanceIncomeEmptyState");
const balanceExpenseForm = document.getElementById("balanceExpenseForm");
const balanceExpenseSubmitButton = document.getElementById("balanceExpenseSubmitButton");
const balanceExpenseClearButton = document.getElementById("balanceExpenseClearButton");
const balanceExpenseTableBody = document.getElementById("balanceExpenseTableBody");
const balanceExpenseEmptyState = document.getElementById("balanceExpenseEmptyState");
const balanceExpenseDateField = document.getElementById("balanceExpenseDate");
const balanceExpenseBranchField = document.getElementById("balanceExpenseBranch");
const balanceExpenseTotalField = document.getElementById("balanceExpenseTotalField");
const balanceExpenseResponsibleField = document.getElementById("balanceExpenseResponsible");

const financeBranchField = document.getElementById("financeSucursal");
const financeCategoria = document.getElementById("financeCategoria");
const financeTipo = document.getElementById("financeTipo");
const financeMonthFilter = document.getElementById("financeMonthFilter");
const financeBranchFilter = document.getElementById("financeBranchFilter");
const financeVisibleMonthFilter = document.getElementById("financeVisibleMonthFilter");
const financeTableBody = document.getElementById("financeTableBody");
const financeEmptyState = document.getElementById("financeEmptyState");
const financeIncomeSummary = document.getElementById("financeIncomeSummary");
const financeExpenseSummary = document.getElementById("financeExpenseSummary");
const financeUtilitySummary = document.getElementById("financeUtilitySummary");
const financeMonthIncomeValue = document.getElementById("financeMonthIncomeValue");
const financeMonthExpenseValue = document.getElementById("financeMonthExpenseValue");
const financeMonthUtilityValue = document.getElementById("financeMonthUtilityValue");
const financeMonthIncomeMeta = document.getElementById("financeMonthIncomeMeta");
const financeMonthExpenseMeta = document.getElementById("financeMonthExpenseMeta");
const financeMonthUtilityMeta = document.getElementById("financeMonthUtilityMeta");
const financeBranchSummary = document.getElementById("financeBranchSummary");
const financeHistoricalMeta = document.getElementById("financeHistoricalMeta");
const financeHistoricalTableBody = document.getElementById("financeHistoricalTableBody");
const financeHistoricalEmptyState = document.getElementById("financeHistoricalEmptyState");
const miVeneziaLoginForm = document.getElementById("miVeneziaLoginForm");
const miVeneziaLoginPanel = document.getElementById("miVeneziaLoginPanel");
const miVeneziaDashboard = document.getElementById("miVeneziaDashboard");
const miVeneziaShell = miVeneziaDashboard ? miVeneziaDashboard.querySelector(".student-shell") : null;
const miVeneziaRoot = document.getElementById("miVeneziaPortal") || miVeneziaShell || miVeneziaDashboard;
const miVeneziaStudentMain = miVeneziaDashboard ? miVeneziaDashboard.querySelector(".student-main") : null;
const miVeneziaLogoutButton = document.getElementById("miVeneziaLogoutButton");
const miVeneziaSidebarName = document.getElementById("miVeneziaSidebarName");
const miVeneziaSidebarMeta = document.getElementById("miVeneziaSidebarMeta");
const miVeneziaSidebarStatus = document.getElementById("miVeneziaSidebarStatus");
const miVeneziaViewLabel = document.getElementById("miVeneziaViewLabel");
const miVeneziaPortalBadge = document.getElementById("miVeneziaPortalBadge");
const miVeneziaStudentStatus = document.getElementById("miVeneziaStudentStatus");
const miVeneziaPerfil = document.getElementById("miVeneziaPerfil");
const miVeneziaPagos = document.getElementById("miVeneziaPagos");
const miVeneziaPagosBody = document.getElementById("miVeneziaPagosBody");
const miVeneziaPagosEmptyState = document.getElementById("miVeneziaPagosEmptyState");
const miVeneziaResumenAsistencias = document.getElementById("miVeneziaResumenAsistencias");
const miVeneziaAsistenciasBody = document.getElementById("miVeneziaAsistenciasBody");
const miVeneziaAsistenciasEmptyState = document.getElementById("miVeneziaAsistenciasEmptyState");
const miVeneziaAttendanceToggle = document.getElementById("miVeneziaAttendanceToggle");
const miVeneziaAvance = document.getElementById("miVeneziaAvance");
const miVeneziaPaymentSchedule = document.getElementById("miVeneziaPaymentSchedule");
const miVeneziaHeroName = document.getElementById("miVeneziaHeroName");
const miVeneziaHeroMeta = document.getElementById("miVeneziaHeroMeta");
const miVeneziaHeroSummary = document.getElementById("miVeneziaHeroSummary");
const miVeneziaContactButton = document.getElementById("miVeneziaContactButton");
const miVeneziaWhatsappSupportButton = document.getElementById("miVeneziaWhatsappSupportButton");
const miVeneziaAvatarImage = document.getElementById("miVeneziaAvatarImage");
const miVeneziaAvatarFallback = document.getElementById("miVeneziaAvatarFallback");
const miVeneziaSidebarAvatarImage = document.getElementById("miVeneziaSidebarAvatarImage");
const miVeneziaSidebarAvatarFallback = document.getElementById("miVeneziaSidebarAvatarFallback");
const miVeneziaStatCourse = document.getElementById("miVeneziaStatCourse");
const miVeneziaStatAttendance = document.getElementById("miVeneziaStatAttendance");
const miVeneziaStatPayments = document.getElementById("miVeneziaStatPayments");
const miVeneziaStatStatus = document.getElementById("miVeneziaStatStatus");
const miVeneziaNextAction = document.getElementById("miVeneziaNextAction");
const miVeneziaUpcoming = document.getElementById("miVeneziaUpcoming");
const miVeneziaProgressStatus = document.getElementById("miVeneziaProgressStatus");
const miVeneziaDashboardPaymentSummary = document.getElementById("miVeneziaDashboardPaymentSummary");
const miVeneziaDashboardProgressSummary = document.getElementById("miVeneziaDashboardProgressSummary");
const miVeneziaDashboardAttendanceSummary = document.getElementById("miVeneziaDashboardAttendanceSummary");
const miVeneziaAchievements = document.getElementById("miVeneziaAchievements");
const miVeneziaDocumentsSummary = document.getElementById("miVeneziaDocumentsSummary");
const miVeneziaNoticesPreview = document.getElementById("miVeneziaNoticesPreview");
const miVeneziaClassesList = document.getElementById("miVeneziaClassesList");
const miVeneziaNoticesList = document.getElementById("miVeneziaNoticesList");
const miVeneziaViewButtons = Array.from(document.querySelectorAll("[data-student-view]"));
const miVeneziaViewPages = Array.from(document.querySelectorAll("[data-student-page]"));
const miVeneziaViewJumpButtons = Array.from(document.querySelectorAll("[data-student-view-jump]"));
const miVeneziaReglamentoStatus = document.getElementById("miVeneziaReglamentoStatus");
const miVeneziaReglamentoMeta = document.getElementById("miVeneziaReglamentoMeta");
const miVeneziaViewReglamentoButton = document.getElementById("miVeneziaViewReglamentoButton");
const miVeneziaDownloadReglamentoButton = document.getElementById("miVeneziaDownloadReglamentoButton");
const miVeneziaConfirmReadButton = document.getElementById("miVeneziaConfirmReadButton");
const miVeneziaContratoStatus = document.getElementById("miVeneziaContratoStatus");
const miVeneziaContratoMeta = document.getElementById("miVeneziaContratoMeta");
const miVeneziaViewContratoButton = document.getElementById("miVeneziaViewContratoButton");
const miVeneziaDownloadContratoButton = document.getElementById("miVeneziaDownloadContratoButton");
const miVeneziaConfirmContratoButton = document.getElementById("miVeneziaConfirmContratoButton");
const miVeneziaPasswordForm = document.getElementById("miVeneziaPasswordForm");
const miVeneziaPasswordFeedback = document.getElementById("miVeneziaPasswordFeedback");
const miVeneziaPasswordSubmitButton = document.getElementById("miVeneziaPasswordSubmitButton");
const miVeneziaLoginSubmitButton = miVeneziaLoginForm ? miVeneziaLoginForm.querySelector('button[type="submit"]') : null;
const miVeneziaLoginFeedback = document.getElementById("miVeneziaLoginFeedback");
const miVeneziaLoginDebugPanel = document.getElementById("miVeneziaLoginDebugPanel");
const teacherPortalDashboard = document.getElementById("teacherPortalDashboard");
const teacherPortalLogoutButton = document.getElementById("teacherPortalLogoutButton");
const teacherPortalJornadasEmptyState = document.getElementById("teacherPortalJornadasEmptyState");
const teacherPortalHeroName = document.getElementById("teacherPortalHeroName");
const teacherPortalHeroMeta = document.getElementById("teacherPortalHeroMeta");
const teacherPortalHeroSummary = document.getElementById("teacherPortalHeroSummary");
const teacherPortalMisionLema = document.getElementById("teacherPortalMisionLema");
const teacherPortalMisionTexto = document.getElementById("teacherPortalMisionTexto");
const teacherPortalTemarioSummary = document.getElementById("teacherPortalTemarioSummary");
const teacherPortalOpenTemarioButton = document.getElementById("teacherPortalOpenTemarioButton");
const teacherPortalCloseTemarioButton = document.getElementById("teacherPortalCloseTemarioButton");
const teacherPortalGruposSummary = document.getElementById("teacherPortalGruposSummary");
const teacherPortalOpenGruposButton = document.getElementById("teacherPortalOpenGruposButton");
const teacherPortalCloseGruposButton = document.getElementById("teacherPortalCloseGruposButton");
const teacherPortalGruposView = document.getElementById("teacherPortalGruposView");
const teacherPortalGruposList = document.getElementById("teacherPortalGruposList");
const teacherPortalGruposEmptyState = document.getElementById("teacherPortalGruposEmptyState");
const teacherPortalActividadesList = document.getElementById("teacherPortalActividadesList");
const teacherPortalActividadesSummary = document.getElementById("teacherPortalActividadesSummary");
const teacherPortalOpenActividadesButton = document.getElementById("teacherPortalOpenActividadesButton");
const teacherPortalCloseActividadesButton = document.getElementById("teacherPortalCloseActividadesButton");
const teacherPortalActividadesView = document.getElementById("teacherPortalActividadesView");
const teacherPortalAvisosList = document.getElementById("teacherPortalAvisosList");
const teacherPortalAvisosEmptyState = document.getElementById("teacherPortalAvisosEmptyState");
const teacherPortalQuincenasList = document.getElementById("teacherPortalQuincenasList");
const teacherPortalTemarioView = document.getElementById("teacherPortalTemarioView");
const teacherPortalTemarioTitle = document.getElementById("teacherPortalTemarioTitle");
const teacherPortalTemarioMeta = document.getElementById("teacherPortalTemarioMeta");
const teacherPortalTemarioDescripcion = document.getElementById("teacherPortalTemarioDescripcion");
const teacherPortalTemarioProtected = document.getElementById("teacherPortalTemarioProtected");
const teacherPortalTemarioWatermark = document.getElementById("teacherPortalTemarioWatermark");
const teacherPortalTemarioClases = document.getElementById("teacherPortalTemarioClases");
const teacherPortalTemarioObjetivoPanel = document.getElementById("teacherPortalTemarioObjetivoPanel");
const teacherPortalTemarioObjetivo = document.getElementById("teacherPortalTemarioObjetivo");
const webLeadForm = document.getElementById("webLeadForm");
const webSuccessAlert = document.getElementById("webSuccessAlert");
const webErrorAlert = document.getElementById("webErrorAlert");
const webVeneziaSection = document.getElementById("webVeneziaSection");
const webTipoSolicitud = document.getElementById("webTipoSolicitud");
const webHorarioCitaField = document.getElementById("webHorarioCitaField");
const webHorarioCita = document.getElementById("webHorarioCita");
const webHoraSugeridaField = document.getElementById("webHoraSugeridaField");
const webHoraSugerida = document.getElementById("webHoraSugerida");
const webLeadSubmitButton = document.getElementById("webLeadSubmitButton");
const webGeneralInfoButton = document.getElementById("webGeneralInfoButton");
const webCoursesGrid = document.getElementById("webCoursesGrid");
const webCourseButtons = document.querySelectorAll(".web-course-btn");
const webAccessButtons = document.querySelectorAll(".web-access-btn");
const webScrollButtons = document.querySelectorAll("[data-web-scroll]");
const webScholarshipCard = document.getElementById("webScholarshipCard");
const webWhatsappLinks = document.querySelectorAll(".web-whatsapp-link");
const heroSlider = document.getElementById("heroSlider");
const heroSlides = heroSlider ? Array.from(heroSlider.querySelectorAll(".hero-slide")) : [];
const heroSliderDots = heroSlider ? Array.from(heroSlider.querySelectorAll("[data-hero-slider-dot]")) : [];
const heroSliderPrevButton = heroSlider ? heroSlider.querySelector("[data-hero-slider-prev]") : null;
const heroSliderNextButton = heroSlider ? heroSlider.querySelector("[data-hero-slider-next]") : null;

function bindStudentAvatarImage(imageElement) {
  if (!imageElement || imageElement.dataset.avatarBound === "true") {
    return;
  }

  imageElement.addEventListener("load", () => {
    imageElement.hidden = false;
    imageElement.classList.add("is-ready");
  });

  imageElement.addEventListener("error", () => {
    const fallbackSrc = imageElement.dataset.fallbackSrc || "";
    if (fallbackSrc && imageElement.src !== new URL(fallbackSrc, window.location.href).href) {
      imageElement.hidden = true;
      imageElement.classList.remove("is-ready");
      imageElement.src = fallbackSrc;
      imageElement.dataset.currentSrc = fallbackSrc;
      imageElement.dataset.fallbackSrc = "";
      return;
    }

    imageElement.hidden = true;
    imageElement.classList.remove("is-ready");
    imageElement.removeAttribute("src");
    imageElement.dataset.currentSrc = "";
    imageElement.dataset.fallbackSrc = "";
  });

  imageElement.dataset.avatarBound = "true";
}

[miVeneziaAvatarImage, miVeneziaSidebarAvatarImage].forEach(bindStudentAvatarImage);

const moduleSections = {
  "access-selector": document.getElementById("accessSelectorSection"),
  dashboard: document.getElementById("dashboardSection"),
  "crm-prospectos": document.getElementById("crmSection"),
  altas: document.getElementById("altasSection"),
  asistencias: document.getElementById("asistenciasSection"),
  maestras: document.getElementById("maestrasSection"),
  pagos: document.getElementById("pagosSection"),
  balance: document.getElementById("balanceSection"),
  finanzas: document.getElementById("finanzasSection"),
  "usuarios-accesos": document.getElementById("usersAccessSection"),
  personal: document.getElementById("personalSection"),
  "mi-venezia": document.getElementById("miVeneziaSection"),
  "portal-maestras": document.getElementById("teacherPortalSection"),
  "web-venezia": document.getElementById("webVeneziaSection"),
};

function mountTeacherPortalShell() {
  const teacherPortalSection = moduleSections["portal-maestras"];
  if (!teacherPortalShell || !teacherPortalSection) {
    return;
  }

  if (teacherPortalSection.parentElement !== teacherPortalShell) {
    teacherPortalShell.appendChild(teacherPortalSection);
  }
}

const statIngresosDashboard = document.getElementById("statIngresosDashboard");
const statEgresosDashboard = document.getElementById("statEgresosDashboard");
const statBalanceDashboard = document.getElementById("statBalanceDashboard");
const statAnnualUtilityDashboard = document.getElementById("statAnnualUtilityDashboard");
const statInscriptionIncomeDashboard = document.getElementById("statInscriptionIncomeDashboard");
const statInscriptionIncomeMeta = document.getElementById("statInscriptionIncomeMeta");
const statActiveForCollectionDashboard = document.getElementById("statActiveForCollectionDashboard");
const statFinalMonthlyPaidDashboard = document.getElementById("statFinalMonthlyPaidDashboard");
const statPendingFollowupDashboard = document.getElementById("statPendingFollowupDashboard");
const statWillContinueDashboard = document.getElementById("statWillContinueDashboard");
const statNoContinueDashboard = document.getElementById("statNoContinueDashboard");
const statTlaxcalaIncomeDashboard = document.getElementById("statTlaxcalaIncomeDashboard");
const statPueblaIncomeDashboard = document.getElementById("statPueblaIncomeDashboard");
const dashboardFinancialAlerts = document.getElementById("dashboardFinancialAlerts");
const dashboardOpenFinanceButton = document.getElementById("dashboardOpenFinanceButton");
const dashboardFinanceComparisonMeta = document.getElementById("dashboardFinanceComparisonMeta");
const dashboardFinanceComparisonChart = document.getElementById("dashboardFinanceComparisonChart");
const dashboardInscriptionScopeButtons = Array.from(document.querySelectorAll("[data-dashboard-inscription-scope]"));

const attendanceAsistencias = document.getElementById("attendanceAsistencias");
const attendanceFaltas = document.getElementById("attendanceFaltas");
const attendanceRetardos = document.getElementById("attendanceRetardos");
const attendanceRecuperaciones = document.getElementById("attendanceRecuperaciones");

const DASHBOARD_ORIGIN_BUCKETS = [
  "TikTok",
  "Facebook",
  "Instagram",
  "Abordaje en calle",
  "Referido",
  "Web",
  "WhatsApp directo",
  "Otro",
];

const DASHBOARD_ADVISORS = [
  "Ismael Capir",
  "Mari Flores",
  "Moises Velazco",
  "Ysela Herrera",
  "Yuritzi Pertupe",
];

const ACTIVE_SYSTEM_BRANCHES = ["Tlaxcala"];
const DASHBOARD_BRANCHES = getActiveSystemBranches();
const OFFICIAL_WHATSAPP_LOCAL_NUMBER = "2464663437";
const OFFICIAL_WHATSAPP_NUMBER = "522464663437";
const WEB_DEFAULT_WHATSAPP_NUMBER = OFFICIAL_WHATSAPP_NUMBER;
const DIRECTOR_CONTACT_BOOTSTRAP_RULES = [
  { branch: "Tlaxcala", scheduleType: "weekday", phone: OFFICIAL_WHATSAPP_LOCAL_NUMBER },
  { branch: "Tlaxcala", scheduleType: "weekend", phone: OFFICIAL_WHATSAPP_LOCAL_NUMBER },
];
const WEB_DEFAULT_COURSES = [
  {
    name: "Manicura y Uñas Acrílicas Profesionales",
    icon: "💅",
    description: "Domina técnicas profesionales desde cero y empieza a atender clientas con seguridad.",
    statusLabel: "ACTIVO",
    categoryLabel: "",
    visualTone: "green",
    imagePath: "images/unas.jpg",
    enrollmentOpen: true,
  },
  {
    name: "Corte y Barbería Profesional",
    icon: "💈",
    description: "Aprende corte, técnica y servicio profesional para iniciar en barbería.",
    statusLabel: "ACTIVO",
    categoryLabel: "",
    visualTone: "electric",
    imagePath: "images/barberia.jpg",
    enrollmentOpen: true,
  },
  {
    name: "Diseño de Ceja y Lashista Profesional",
    icon: "👁️",
    description: "",
    statusLabel: "PRÓXIMAMENTE",
    categoryLabel: "",
    visualTone: "lash",
    imagePath: "images/pestanas.jpg",
    availabilityTitle: "PRÓXIMAMENTE",
    comingSoon: "",
    enrollmentOpen: false,
    isMiniCard: true,
  },
  {
    name: "Maquillaje Profesional",
    icon: "💄",
    description: "",
    statusLabel: "PRÓXIMAMENTE",
    categoryLabel: "",
    visualTone: "makeup",
    imagePath: "images/ahora-magina%20-esto.png",
    availabilityTitle: "PRÓXIMAMENTE",
    comingSoon: "",
    enrollmentOpen: false,
    isMiniCard: true,
  },
];

function applyDataResetIfNeeded() {
  const storage = window.localStorage;
  const resetKey = `venezia-one-v2-reset-${DATA_RESET_VERSION}`;
  if (!storage || storage.getItem(resetKey)) {
    return;
  }

  [
    dataService.keys.prospects,
    dataService.keys.students,
    dataService.keys.attendance,
    dataService.keys.payments,
    dataService.keys.studentPortalAccess,
    dataService.keys.webRequests,
    dataService.keys.internalSession,
    dataService.keys.studentSession,
  ].forEach((key) => storage.removeItem(key));

  storage.setItem(resetKey, "true");
}

applyDataResetIfNeeded();

// Supabase-backed modules now hydrate from local cache first and refresh from
// Supabase during init; `students` is revalidated against the shared source.
let prospects = dataService.entities.prospects.getAll(() => []);
let students = dataService.entities.students.getAll(() => []);
let attendanceRecords = dataService.entities.attendance.getAll(() => []);
let paymentRecords = dataService.entities.payments.getAll(() => []);
let teacherRecords = dataService.entities.teachers.getAll(() => []);
let teacherAttendanceRecords = dataService.entities.teacherAttendance.getAll(() => []);
let teacherPaymentRecords = dataService.entities.teacherPayments.getAll(() => []);
let balanceExpenses = dataService.entities.balanceExpenses.getAll(() => []);
let financeRecords = dataService.entities.financialMovements.getAll(() => []);
let studentAccessRecords = dataService.entities.studentPortalAccess.getAll(() => []);
let internalUsers = dataService.entities.internalUsers.getAll(() => []);
let staffRecords = dataService.entities.staff.getAll(() => []);
let directorAvisos = dataService.entities.directorAvisos.getAll(() => []);
let webSettings = dataService.entities.webSettings.getAll(() => ({
  scholarshipActive: true,
  title: "Beca activa para nuevo ingreso",
  description: "Pregunta por beneficios especiales en inscripción y mensualidades para tu curso.",
  availability: "Consulta disponibilidad vigente",
}));
let activeSearch = "";
let activeCrmQuickFilter = "";
let crmProspectsTableExpanded = false;
let activeModule = "crm-prospectos";
let selectedMonth = getCurrentMonthValue();
let selectedPaymentsMonth = selectedMonth;
let dashboardSelectedMonth = selectedMonth;
let dashboardInscriptionScope = "month";
let selectedAttendanceStudentId = "";
let activeAttendanceSearch = "";
let attendanceTableExpanded = false;
let activeAttendanceQuickFilter = null;
let selectedAltaDateFilter = "";
let activeAltaPendingFilter = "all";
let activePaymentsSearch = "";
let paymentsTableExpanded = false;
let paymentsLateFeeOnlyFilter = false;
let paymentsMonthWasManuallySelected = false;
let paymentsReviewHighlightTimer = null;
let paymentLocalAutoSyncPromise = null;
let paymentAutoSyncNoticeTimer = null;
let activeStudentFileId = "";
let activeAttendanceSessionCount = DEFAULT_ATTENDANCE_SESSION_COUNT;
let currentPortalStudentId = "";
let miVeneziaAttendanceExpanded = false;
let currentMiVeneziaView = "dashboard";
let currentInternalUserId = "";
let currentAccessMode = "logged-out";
let publicAccessPanelOpen = false;
let activeAdvisorFilter = "";
let pendingAltaConfirmation = null;
const SHARED_DATA_REFRESH_INTERVAL_MS = 15000;
let sharedDataRefreshPromise = null;
let lastSharedDataRefreshAt = 0;
let sharedDataRefreshRequestSeq = 0;
let balanceDateWasManuallySelected = false;
let miVeneziaRenderCycleId = 0;
let miVeneziaLoginAttemptInProgress = false;
let miVeneziaLastLoginAttemptAt = 0;

monthFilter.value = selectedMonth;
paymentsMonthFilter.value = selectedPaymentsMonth;
attendanceDate.value = formatDateForInput(new Date());
financeMonthFilter.value = selectedMonth;
teacherAttendanceDate.value = formatDateForInput(new Date());
teacherSummaryMonthFilter.value = selectedMonth;
syncTeacherSummaryDateRangeFromMonth({ force: true });
if (teacherPaymentDate) {
  teacherPaymentDate.value = formatDateForInput(new Date());
}
if (teacherPaymentMonth) {
  teacherPaymentMonth.value = selectedMonth;
}

function seedProspects() {
  return [];
}

function seedInternalUsers() {
  return [];
}

async function saveProspects() {
  // Supabase-based module with local cache fallback.
  await dataService.entities.prospects.setAll(prospects);
}

async function saveProspectRecord(record, options = {}) {
  const { keepLocalOnFailure = true } = options;
  const result = await dataService.entities.prospects.upsertOne(record, { alertOnFailure: false });
  const nextRecord = result.record;
  const existingIndex = prospects.findIndex((item) => item.id === nextRecord.id);

  if (result.synced || keepLocalOnFailure) {
    if (existingIndex >= 0) {
      prospects[existingIndex] = nextRecord;
    } else {
      prospects.unshift(nextRecord);
    }
  }

  if (!result.synced) {
    console.warn(
      keepLocalOnFailure
        ? "Prospect saved only to local fallback cache after Supabase write failure."
        : "Prospect write failed in Supabase and was removed from local cache for Web Venezia.",
      {
      id: nextRecord.id,
      nombre: nextRecord.nombre,
      }
    );

    if (!keepLocalOnFailure) {
      prospects = prospects.filter((item) => item.id !== nextRecord.id);
      localStorage.setItem(dataService.keys.prospects, JSON.stringify(prospects));
    }
  }

  return result;
}

async function saveStudentRecord(record) {
  const existingRecord = students.find((student) => student.id === record.id);
  const normalizedRecord = {
    ...record,
    createdAt: __veneziaGet(existingRecord, "createdAt") || record.createdAt || new Date().toISOString(),
  };

  console.log('Altas module target table: "students"');
  console.log("ALTA -> students payload", {
    id: normalizedRecord.id,
    full_name: normalizedRecord.nombre || "",
    phone: normalizedRecord.telefono || "",
    branch: normalizedRecord.sucursal || "",
    course: normalizedRecord.curso || "",
    schedule: normalizedRecord.horario || "",
    start_date: normalizedRecord.fechaInicio || null,
    access_selected: normalizedRecord.accesoElegido || "",
    password: normalizedRecord.portalPassword || "",
    status: normalizedRecord.estado || "Activa",
    source_prospect_id: normalizedRecord.prospectId || null,
    notes: normalizedRecord.observaciones || "",
    created_at: normalizedRecord.createdAt || null,
  });
  const result = await dataService.entities.students.upsertOne(normalizedRecord, { alertOnFailure: false });

  if (!result.synced) {
    console.log('Supabase write to "students" failed.');
    console.log('Supabase response for "students" write:', result.response);
    console.error('Supabase error for "students" write:', result.error);
    console.error(
      'Supabase error message for "students" write:',
      __veneziaGet(result.error, "message") || __veneziaGet(result.error, "details") || String(result.error)
    );
    console.warn("Alta write rejected because Supabase could not confirm the shared record.", {
      id: record.id,
      nombre: record.nombre,
    });
  } else {
    students = await dataService.entities.students.getAllPrimary(() => []);
    console.log('Supabase write to "students" succeeded.', {
      id: result.record.id,
    });
    console.log('Supabase response for "students" write:', result.response);
    console.log("ALTA -> students success", {
      id: result.record.id,
    });
  }

  return result;
}

// Blindaje Etapa 0 (CEO, 04/dic/2026): al abrir el sistema o regresar a la
// pestaña YA NO se corren "reparaciones" automáticas de Pagos ↔ Finanzas ni de
// inscripciones de Altas. Esas escrituras en segundo plano corrían en cualquier
// computadora o celular, y con datos viejos en caché podían pisar datos buenos
// (el 3/dic se reescribieron 89 pagos en 47 s). Ahora solo Dirección las corre
// desde Pagos > Herramientas de Dirección, viendo antes qué va a cambiar.
async function refreshSharedSupabaseState({
  force = false,
  render = true,
  syncLocalPayments = true,
  reconcilePaymentsFinance = false,
  reconcileAltaInscription = false,
} = {}) {
  if (!dataService.supabaseReady) {
    return false;
  }

  const now = Date.now();
  if (!force && sharedDataRefreshPromise) {
    return sharedDataRefreshPromise;
  }

  if (!force && now - lastSharedDataRefreshAt < SHARED_DATA_REFRESH_INTERVAL_MS) {
    return false;
  }

  const requestId = ++sharedDataRefreshRequestSeq;
  console.log("refreshSharedSupabaseState inicio", {
    requestId,
    force,
    render,
    hasInFlightRefresh: Boolean(sharedDataRefreshPromise),
    paymentRecordsBeforeRefresh: paymentRecords.length,
    financeRecordsBeforeRefresh: financeRecords.length,
  });

  let refreshPromise = null;
  refreshPromise = (async () => {
    const [
      nextInternalUsers,
      nextStudents,
      nextAttendanceRecords,
      nextPaymentRecords,
      nextFinanceRecords,
      nextStudentAccessRecords,
      nextStaffRecords,
      nextProspects,
      nextDirectorAvisos,
    ] = await Promise.all([
      dataService.entities.internalUsers.getAllPrimary(() => []),
      dataService.entities.students.getAllPrimary(() => []),
      dataService.entities.attendance.getAllPrimary(() => []),
      dataService.entities.payments.getAllPrimary(() => []),
      dataService.entities.financialMovements.getAllPrimary(() => []),
      dataService.entities.studentPortalAccess.getAllPrimary(() => []),
      dataService.entities.staff.getAllPrimary(() => []),
      dataService.entities.prospects.getAllPrimary(() => []),
      dataService.entities.directorAvisos.getAllPrimary(() => []),
    ]);

    if (requestId !== sharedDataRefreshRequestSeq) {
      console.log("refreshSharedSupabaseState descartado por respuesta obsoleta", {
        requestId,
        latestRequestId: sharedDataRefreshRequestSeq,
        nextStudents: nextStudents.length,
        nextPaymentRecords: nextPaymentRecords.length,
        nextFinanceRecords: nextFinanceRecords.length,
      });
      return false;
    }

    internalUsers = nextInternalUsers;
    students = nextStudents;
    attendanceRecords = nextAttendanceRecords;
    paymentRecords = nextPaymentRecords;
    financeRecords = nextFinanceRecords;
    studentAccessRecords = nextStudentAccessRecords;
    staffRecords = nextStaffRecords;
    prospects = nextProspects;
    directorAvisos = nextDirectorAvisos;

    await normalizeInternalUsers();
    if (syncLocalPayments) {
      const autoSyncResult = await autoSyncLocalPaymentFallbacks({
        showMessage: activeModule === "pagos",
      });
      if (autoSyncResult.changed) {
        const [syncedPaymentRecords, syncedFinanceRecords] = await Promise.all([
          dataService.entities.payments.getAllPrimary(() => []),
          dataService.entities.financialMovements.getAllPrimary(() => []),
        ]);
        paymentRecords = syncedPaymentRecords;
        financeRecords = syncedFinanceRecords;
      }
    }
    if (reconcilePaymentsFinance) {
      await reconcilePaymentFinanceRecords();
    }
    if (reconcileAltaInscription) {
      await reconcileAltaInscriptionRecords();
    }
    lastSharedDataRefreshAt = Date.now();

    console.log("refreshSharedSupabaseState ejecutado", {
      requestId,
      force,
      render,
      students: students.length,
      paymentRecords: paymentRecords.length,
      paidPaymentRecords: paymentRecords.filter((record) => isRealPaidPaymentRecord(record)).length,
      financeRecords: financeRecords.length,
      linkedPaymentFinanceRecords: financeRecords.filter((record) => record.relatedPaymentId).length,
      trackedPayments: getTrackedPaymentSnapshots(students),
    });

    if (render) {
      renderAll();
    }

    return true;
  })()
    .catch((error) => {
      console.error("No se pudieron refrescar los datos compartidos desde Supabase.", error);
      console.log("refreshSharedSupabaseState error", {
        requestId,
        force,
        render,
        message: __veneziaGet(error, "message") || __veneziaGet(error, "details") || String(error),
      });
      return false;
    })
    .finally(() => {
      if (sharedDataRefreshPromise === refreshPromise) {
        sharedDataRefreshPromise = null;
      }
    });

  sharedDataRefreshPromise = refreshPromise;
  return refreshPromise;
}

function saveAttendanceRecords() {
  dataService.entities.attendance.setAll(attendanceRecords);
}

async function saveAttendanceRecord(record, options = {}) {
  const recordDate = normalizeLocalDateKey(record.fecha) || record.fecha;
  const remoteRecord = options.remoteRecordsByDate instanceof Map
    ? options.remoteRecordsByDate.get(recordDate)
    : null;
  const safeRecord = mergeAttendanceRecordForSync(remoteRecord, {
    ...record,
    fecha: recordDate,
  });

  console.log('Asistencias module target table: "attendance_records"');
  console.log("ASISTENCIA payload", {
    id: safeRecord.id,
    student_id: safeRecord.studentId || null,
    attendance_date: safeRecord.fecha || null,
    status: safeRecord.estado || "",
    notes: safeRecord.observaciones || "",
    recorded_by: safeRecord.recordedBy || "",
    created_at: safeRecord.createdAt || null,
  });

  let result = await dataService.entities.attendance.upsertOne(safeRecord, { alertOnFailure: false });

  if (!result.synced && isDuplicateKeySupabaseError(result.error)) {
    try {
      const refreshedRemoteRecords = await fetchRemoteAttendanceRecordsByStudentDates(safeRecord.studentId, [safeRecord.fecha]);
      const refreshedRemoteRecord = refreshedRemoteRecords.get(safeRecord.fecha);
      if (refreshedRemoteRecord && refreshedRemoteRecord.id !== safeRecord.id) {
        const retryRecord = mergeAttendanceRecordForSync(refreshedRemoteRecord, safeRecord);
        console.warn("ASISTENCIA duplicate key recuperado usando registro remoto por alumna y fecha.", {
          studentId: retryRecord.studentId,
          attendanceDate: retryRecord.fecha,
          previousId: safeRecord.id,
          reusedId: retryRecord.id,
        });
        result = await dataService.entities.attendance.upsertOne(retryRecord, { alertOnFailure: false });
      }
    } catch (recoveryError) {
      console.error("No se pudo recuperar el conflicto de asistencia por alumna y fecha.", recoveryError);
    }
  }

  if (!result.synced) {
    console.error("ASISTENCIA error", result.error);
    console.error(
      "ASISTENCIA error message",
      __veneziaGet(result.error, "message") || __veneziaGet(result.error, "details") || String(result.error)
    );
    console.warn("Attendance Supabase write failed; the UI did not confirm this record as persisted.", {
      id: safeRecord.id,
      studentId: safeRecord.studentId,
    });
    return result;
  }

  const nextRecord = result.record;
  mergeAttendanceRecordIntoMemory(nextRecord);

  console.log("ASISTENCIA success", result.response || nextRecord);
  return result;
}

function savePaymentRecords() {
  dataService.entities.payments.setAll(paymentRecords);
}

function toNullablePaymentNumber(value) {
  const normalized = String(__veneziaCoalesce(value, "")).trim();
  if (!normalized) {
    return null;
  }

  const numericValue = Number(normalized.replace(/,/g, ""));
  return Number.isFinite(numericValue) ? numericValue : null;
}

function isUuidValue(value) {
  return /^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(
    String(value || "").trim()
  );
}

function createPaymentUuid() {
  const cryptoObject = window.crypto || window.msCrypto;
  if (cryptoObject && typeof cryptoObject.randomUUID === "function") {
    try {
      const id = cryptoObject.randomUUID();
      if (isUuidValue(id)) {
        return id;
      }
    } catch (error) {
      console.warn("[Pagos] crypto.randomUUID no disponible.", error);
    }
  }

  const bytes = new Uint8Array(16);
  if (cryptoObject && typeof cryptoObject.getRandomValues === "function") {
    try {
      cryptoObject.getRandomValues(bytes);
    } catch (error) {
      console.warn("[Pagos] crypto.getRandomValues no disponible.", error);
    }
  }

  for (let index = 0; index < bytes.length; index += 1) {
    if (!bytes[index]) {
      bytes[index] = Math.floor(Math.random() * 256);
    }
  }

  bytes[6] = (bytes[6] & 0x0f) | 0x40;
  bytes[8] = (bytes[8] & 0x3f) | 0x80;
  const hex = Array.from(bytes).map((byte) => byte.toString(16).padStart(2, "0"));
  return `${hex.slice(0, 4).join("")}-${hex.slice(4, 6).join("")}-${hex.slice(6, 8).join("")}-${hex.slice(8, 10).join("")}-${hex.slice(10, 16).join("")}`;
}

function buildPaymentNotes(record = {}) {
  const directNotes = [record.observaciones, record.notes].find(
    (value) => value !== null && value !== undefined && String(value).trim()
  );
  return directNotes ? String(directNotes).trim() : "";
}

function buildPaymentSupabasePayload(record) {
  return {
    id: record.id,
    student_id: record.studentId || null,
    tuition_amount: toNullablePaymentNumber(record.mensualidadPactada),
    certificate_p1_amount: toNullablePaymentNumber(record.certificadoP1),
    certificate_p2_amount: toNullablePaymentNumber(record.certificadoP2),
    first_month_amount: toNullablePaymentNumber(record.mensualidad1),
    second_month_amount: toNullablePaymentNumber(record.mensualidad2),
    third_month_amount: toNullablePaymentNumber(record.mensualidad3),
    fourth_month_amount: toNullablePaymentNumber(record.mensualidad4),
    fifth_month_amount: toNullablePaymentNumber(record.mensualidad5),
    sixth_month_amount: toNullablePaymentNumber(record.mensualidad6),
    pending_payments: record.pagosPendientes || "",
    payment_method: record.metodoPago || "",
    reports: record.reportes || "",
    notes: buildPaymentNotes(record),
    updated_at: record.updatedAt || null,
    created_at: record.createdAt || null,
  };
}

function buildPaymentSupabaseTrace({
  functionName,
  table,
  record,
  payload,
  student = null,
  result = null,
  error = null,
}) {
  const currentUser = getCurrentInternalUser();
  return {
    functionName,
    table,
    paymentId: __veneziaGet(record, "id") || __veneziaGet(payload, "id") || "",
    studentId: __veneziaGet(record, "studentId") || __veneziaGet(payload, "student_id") || "",
    studentName: __veneziaGet(student, "nombre") || "",
    paymentMonth: __veneziaGet(record, "mesPago") || "",
    currentUser: {
      id: __veneziaGet(currentUser, "id") || "",
      username: __veneziaGet(currentUser, "username") || "",
      role: __veneziaGet(currentUser, "role") || "",
      branch: __veneziaGet(currentUser, "branch") || "",
      allowedBranch: getAllowedBranch(),
    },
    student: student
      ? {
          id: student.id || "",
          nombre: student.nombre || "",
          sucursal: student.sucursal || "",
        }
      : null,
    payload: payload || null,
    rawResult: result || null,
    status: __veneziaCoalesce(__veneziaGet(__veneziaGet(result, "response"), "status"), __veneziaCoalesce(__veneziaGet(error, "status"), null)),
    statusText: __veneziaGet(__veneziaGet(result, "response"), "statusText") || __veneziaGet(error, "statusText") || "",
    message: __veneziaGet(error, "message") || "",
    details: __veneziaGet(error, "details") || "",
    hint: __veneziaGet(error, "hint") || "",
    supabaseError: error
      ? {
          code: error.code || "",
          message: error.message || "",
          details: error.details || "",
          hint: error.hint || "",
        }
      : null,
  };
}

function registerPaymentComparisonTrace(trace) {
  const studentName = String(__veneziaGet(trace, "studentName") || "").trim().toUpperCase();
  if (!PAYMENT_COMPARISON_STUDENT_NAMES.has(studentName)) {
    return;
  }

  paymentComparisonSnapshots.set(studentName, trace);
  console.log("PAGO comparación Helen vs Jaquelin", {
    helen: paymentComparisonSnapshots.get("HELEN KARINA QUINTERO DURAN") || null,
    jaquelin: paymentComparisonSnapshots.get("JAQUELIN HUERTA RODRIGUEZ") || null,
  });
}

function buildVisiblePaymentConsoleTrace({
  stage,
  studentName = "",
  studentId = "",
  paymentId = "",
  payload = null,
  response = null,
  error = null,
}) {
  return {
    stage,
    studentName,
    studentId,
    paymentId,
    payload,
    status: __veneziaCoalesce(__veneziaGet(response, "status"), __veneziaCoalesce(__veneziaGet(error, "status"), null)),
    statusText: __veneziaGet(response, "statusText") || __veneziaGet(error, "statusText") || "",
    message: __veneziaGet(error, "message") || "",
    details: __veneziaGet(error, "details") || "",
    hint: __veneziaGet(error, "hint") || "",
    rawResponse: response || null,
  };
}

function getCanonicalPaymentRecord(studentId, month = selectedPaymentsMonth) {
  return (
    getPaymentRecordsForStudentIdentity(studentId)
      .filter((record) => getPaymentRecordMonth(record) === month && isUuidValue(record.id))
      .sort((left, right) =>
        String(right.updatedAt || right.createdAt || "").localeCompare(String(left.updatedAt || left.createdAt || ""))
      )[0] || null
  );
}

function getPaymentRecordForDisplay(studentId, month = selectedPaymentsMonth) {
  return (
    getPaymentRecordsForStudentIdentity(studentId)
      .filter((record) => getPaymentRecordMonth(record) === month)
      .sort((left, right) =>
        String(right.updatedAt || right.createdAt || "").localeCompare(String(left.updatedAt || left.createdAt || ""))
      )[0] || null
  );
}

function summarizePaymentRecordForTrace(record = {}) {
  return {
    id: record.id || "",
    studentId: record.studentId || "",
    mesPago: record.mesPago || "",
    metodoPago: record.metodoPago || "",
    cantidadPagada: record.cantidadPagada || "",
    mensualidadPactada: record.mensualidadPactada || "",
    certificadoP1: record.certificadoP1 || "",
    certificadoP2: record.certificadoP2 || "",
    mensualidad1: record.mensualidad1 || "",
    mensualidad2: record.mensualidad2 || "",
    mensualidad3: record.mensualidad3 || "",
    mensualidad4: record.mensualidad4 || "",
    mensualidad5: record.mensualidad5 || "",
    mensualidad6: record.mensualidad6 || "",
    reportes: record.reportes || "",
    observaciones: record.observaciones || "",
    nextCourseStartDate: record.nextCourseStartDate || "",
    paymentRealDate: record.paymentRealDate || "",
    paymentMovementConcept: record.paymentMovementConcept || "",
    updatedAt: record.updatedAt || "",
    createdAt: record.createdAt || "",
  };
}

function summarizePaymentSaveDebugRecord(record = {}) {
  return {
    mensualidad1: __veneziaGet(record, "mensualidad1") || "",
    mensualidad2: __veneziaGet(record, "mensualidad2") || "",
    certificadoP1: __veneziaGet(record, "certificadoP1") || "",
    mensualidad3: __veneziaGet(record, "mensualidad3") || "",
    certificadoP2: __veneziaGet(record, "certificadoP2") || "",
    mensualidad4: __veneziaGet(record, "mensualidad4") || "",
    mensualidad5: __veneziaGet(record, "mensualidad5") || "",
    mensualidad6: __veneziaGet(record, "mensualidad6") || "",
    paymentRealDate: __veneziaGet(record, "paymentRealDate") || "",
    payment_method: __veneziaGet(record, "metodoPago") || "",
    amount: __veneziaGet(record, "cantidadPagada") || "",
    notes: __veneziaGet(record, "observaciones") || "",
    paymentMovementConcept: __veneziaGet(record, "paymentMovementConcept") || "",
    updated_at: __veneziaGet(record, "updatedAt") || "",
  };
}

function summarizePaymentConceptsForDebug(concepts = []) {
  return concepts.map((concept) => ({
    conceptKey: concept.key || "",
    label: concept.label || "",
    movementLabel: concept.movementLabel || concept.label || "",
  }));
}

function summarizePaymentRenderSourcesForDebug(paymentRecord = {}) {
  return getPaymentConceptDetails(paymentRecord).map((detail) => ({
    conceptKey: detail.conceptKey || "",
    status: detail.status || "",
    source: detail.source || "",
    reference: detail.reference || "",
    record_date: detail.paymentRealDate || "",
    amount: detail.amount || "",
    payment_method: detail.paymentMethod || "",
  }));
}

function summarizeFinanceConceptResultForDebug(result = {}) {
  const resultRecords = Array.isArray(result.records)
    ? result.records
    : result.record
      ? [result.record]
      : [];

  return {
    synced: Boolean(result.synced),
    reference: resultRecords.map((record) => record.reference || "").filter(Boolean).join(", "),
    record_date: resultRecords.map((record) => record.fecha || "").filter(Boolean).join(", "),
    amount: resultRecords.map((record) => record.monto || "").filter((value) => value !== "").join(", "),
    payment_method: resultRecords.map((record) => record.metodoPago || "").filter(Boolean).join(", "),
    created_updated: resultRecords.map((record) => record.createdAt || "").filter(Boolean).join(", "),
    duplicatesRemoved: result.duplicatesRemoved || 0,
    error: result.error
      ? {
          code: result.error.code || "",
          message: result.error.message || "",
          details: result.error.details || "",
          hint: result.error.hint || "",
        }
      : null,
  };
}

function summarizePaymentEligibilityForTrace(record = {}) {
  const paidConcepts = getPaidPaymentConcepts(record).map(({ key, label, movementLabel }) => ({
    field: key,
    status: String(__veneziaGet(record, key) || "").trim(),
    label,
    movementLabel: movementLabel || label,
  }));

  return {
    id: record.id || "",
    studentId: record.studentId || "",
    mesPago: getPaymentRecordMonth(record),
    cantidadPagada: record.cantidadPagada || "",
    parsedAmount: parsePaymentAmount(record.cantidadPagada),
    paymentRealDate: getPaymentEffectiveDate(record),
    paidConcepts,
    isRealPaid: Boolean(__veneziaGet(record, "id")) && parsePaymentAmount(__veneziaGet(record, "cantidadPagada")) > 0 && paidConcepts.length > 0,
  };
}

function getTrackedPaymentSnapshots(studentsList = students) {
  return studentsList
    .filter((student) => PAYMENT_TRACE_STUDENT_NAMES.has(String(__veneziaGet(student, "nombre") || "").trim().toUpperCase()))
    .map((student) => {
      const aliasIds = Array.from(getPaymentStudentAliasIds(student.id));
      const historyRecord = getPersistentPaymentRecord(student.id);
      const displayRecord = getPaymentDisplayRecord(student.id);
      const canonicalMonthRecord = getCanonicalPaymentRecord(student.id, resolvePaymentSaveMonth());
      const latestRecord = getCanonicalPaymentRecordForStudent(student.id);

      return {
        student: student.nombre || "",
        studentId: student.id || "",
        aliasIds,
        branch: student.sucursal || "",
        history: summarizePaymentRecordForTrace(historyRecord),
        display: summarizePaymentRecordForTrace(displayRecord),
        canonicalMonthRecord: summarizePaymentRecordForTrace(canonicalMonthRecord || {}),
        latestRecord: summarizePaymentRecordForTrace(latestRecord || {}),
        displayEligibility: summarizePaymentEligibilityForTrace(displayRecord),
        latestEligibility: summarizePaymentEligibilityForTrace(latestRecord || {}),
      };
    });
}

function getPaymentFieldChanges(currentRecord = {}, nextRecord = {}) {
  const fields = [
    "mensualidadPactada",
    "certificadoP1",
    "certificadoP2",
    "mensualidad1",
    "mensualidad2",
    "mensualidad3",
    "mensualidad4",
    "mensualidad5",
    "mensualidad6",
    "metodoPago",
    "cantidadPagada",
    "reportes",
    "observaciones",
    "paymentRealDate",
    "paymentMovementConcept",
    "nextCourseStartDate",
    "mesPago",
  ];

  return fields
    .filter((field) => String(__veneziaGet(currentRecord, field) || "") !== String(__veneziaGet(nextRecord, field) || ""))
    .map((field) => ({
      field,
      before: __veneziaGet(currentRecord, field) || "",
      after: __veneziaGet(nextRecord, field) || "",
    }));
}

async function savePaymentRecord(record) {
  const student = getStudentById(record.studentId);
  const studentName = __veneziaGet(student, "nombre") || "";
  const payload = buildPaymentSupabasePayload(record);
  console.log("=== PAGO SAVE START ===", {
    studentName,
    studentId: record.studentId || "",
    paymentId: record.id || "",
    payload,
  });
  console.log('Pagos module target table: "student_payments"');
  console.log("PAGO payload", payload);
  console.log("PAGO savePaymentRecord entrada", summarizePaymentRecordForTrace(record));

  const result = await dataService.entities.payments.upsertOne(record, { alertOnFailure: false });
  const finalSupabasePayload = __veneziaGet(__veneziaGet(result.response, "payload"), 0) || payload;
  const trace = buildPaymentSupabaseTrace({
    functionName: "savePaymentRecord",
    table: "student_payments",
    record,
    payload: finalSupabasePayload,
    student,
    result,
    error: result.error,
  });
  const visibleTrace = buildVisiblePaymentConsoleTrace({
    stage: "savePaymentRecord:result",
    studentName,
    studentId: record.studentId || "",
    paymentId: record.id || "",
    payload: finalSupabasePayload,
    response: result.response || null,
    error: result.error,
  });

  console.log("=== PAGO SAVE RESULT ===", visibleTrace);
  console.log("PAGO savePaymentRecord resultado", {
    synced: result.synced,
    studentId: record.studentId || "",
    paymentId: record.id || "",
    studentName,
    payload: finalSupabasePayload,
    rawUpsertOneResult: result,
    rawSupabaseResponse: result.response || null,
    record: summarizePaymentRecordForTrace(result.record),
    error: result.error
      ? {
          status: __veneziaCoalesce(__veneziaGet(result.response, "status"), __veneziaCoalesce(result.error.status, null)),
          code: result.error.code || "",
          message: result.error.message || "",
          details: result.error.details || "",
          hint: result.error.hint || "",
        }
      : null,
  });
  registerPaymentComparisonTrace(trace);

  if (!result.synced) {
    console.error("=== PAGO SUPABASE ERROR ===", visibleTrace);
    console.error("=== PAGO SUPABASE ERROR RAW ===", result.error);
    console.error("=== PAGO SUPABASE RESPONSE RAW ===", result.response || null);
    console.error("PAGO error", result.error);
    console.error(
      "PAGO error message",
      __veneziaGet(result.error, "message") || __veneziaGet(result.error, "details") || String(result.error)
    );
    console.error("PAGO Supabase trace", trace);
    console.warn("Payment saved only to local fallback cache after Supabase write failure.", {
      id: record.id,
      studentId: record.studentId,
    });
    return result;
  }

  const nextRecord = result.record;
  const existingIndex = paymentRecords.findIndex((item) => item.id === nextRecord.id);
  if (existingIndex >= 0) {
    paymentRecords[existingIndex] = nextRecord;
  } else {
    paymentRecords.unshift(nextRecord);
  }

  console.log("PAGO success", result.response || nextRecord);
  return result;
}

function saveFinanceRecords() {
  dataService.entities.financialMovements.setAll(financeRecords);
}

async function saveFinanceRecord(record) {
  console.log('Finanzas module target table: "finance_records"');
  console.log("finance payload", {
    id: record.id,
    record_date: record.fecha || null,
    branch: record.sucursal || "",
    type: record.tipo || "",
    category: record.categoria || "",
    amount: Number(record.monto || 0),
    payment_method: record.metodoPago || "",
    notes: [
      `Concepto: ${record.concepto || ""}`,
      `Observaciones: ${record.observaciones || ""}`,
    ].join(" | "),
    recorded_by: record.usuario || "",
    created_at: record.createdAt || null,
  });

  const result = await dataService.entities.financialMovements.upsertOne(record, { alertOnFailure: false });

  if (!result.synced) {
    console.error("finance error", result.error);
    console.error(
      "finance error message",
      __veneziaGet(result.error, "message") || __veneziaGet(result.error, "details") || String(result.error)
    );
    console.error("finance Supabase trace", {
      functionName: "saveFinanceRecord",
      table: "finance_records",
      financeRecordId: record.id,
      relatedPaymentId: record.relatedPaymentId || "",
      relatedStudentId: record.relatedStudentId || "",
      currentUser: {
        id: __veneziaGet(getCurrentInternalUser(), "id") || "",
        username: __veneziaGet(getCurrentInternalUser(), "username") || "",
        role: __veneziaGet(getCurrentInternalUser(), "role") || "",
        branch: __veneziaGet(getCurrentInternalUser(), "branch") || "",
        allowedBranch: getAllowedBranch(),
      },
      payloadSummary: {
        fecha: record.fecha || "",
        sucursal: record.sucursal || "",
        tipo: record.tipo || "",
        categoria: record.categoria || "",
        monto: Number(record.monto || 0),
        metodoPago: record.metodoPago || "",
      },
      supabaseError: {
        code: __veneziaGet(result.error, "code") || "",
        message: __veneziaGet(result.error, "message") || "",
        details: __veneziaGet(result.error, "details") || "",
        hint: __veneziaGet(result.error, "hint") || "",
      },
    });
    console.warn("Finance record saved only to local fallback cache after Supabase write failure.", {
      id: record.id,
    });
    return result;
  }

  const nextRecord = result.record;
  const existingIndex = financeRecords.findIndex((item) => item.id === nextRecord.id);
  if (existingIndex >= 0) {
    financeRecords[existingIndex] = nextRecord;
  } else {
    financeRecords.unshift(nextRecord);
  }

  console.log("finance success", result.response || nextRecord);
  return result;
}

function saveStudentAccessRecords() {
  dataService.entities.studentPortalAccess.setAll(studentAccessRecords);
}

async function saveStudentPortalAccessRecord(record) {
  const result = await dataService.entities.studentPortalAccess.upsertOne(record, { alertOnFailure: false });
  const nextRecord = result.record;
  const existingIndex = studentAccessRecords.findIndex((item) => item.id === nextRecord.id);

  if (existingIndex >= 0) {
    studentAccessRecords[existingIndex] = nextRecord;
  } else {
    studentAccessRecords.unshift(nextRecord);
  }

  return result;
}

function getInternalUserPermissionOverrides() {
  try {
    return JSON.parse(localStorage.getItem(INTERNAL_USER_PERMISSIONS_STORAGE_KEY) || "{}");
  } catch (error) {
    console.error("No se pudieron cargar los permisos locales de usuarios internos.", error);
    return {};
  }
}

function saveInternalUserPermissionOverrides(overrides) {
  localStorage.setItem(INTERNAL_USER_PERMISSIONS_STORAGE_KEY, JSON.stringify(overrides));
}

function setInternalUserPermissionOverride(userId, permissions = []) {
  if (!userId) {
    return;
  }
  const overrides = getInternalUserPermissionOverrides();
  overrides[userId] = Array.from(new Set((permissions || []).filter(Boolean)));
  saveInternalUserPermissionOverrides(overrides);
}

function removeInternalUserPermissionOverride(userId) {
  if (!userId) {
    return;
  }
  const overrides = getInternalUserPermissionOverrides();
  delete overrides[userId];
  saveInternalUserPermissionOverrides(overrides);
}

async function saveInternalUsers() {
  // Supabase-based module with local cache fallback.
  internalUsers.forEach((user) => {
    if (Array.isArray(user.permissions) && user.permissions.length > 0) {
      setInternalUserPermissionOverride(user.id, user.permissions);
    }
  });
  await dataService.entities.internalUsers.setAll(internalUsers);
}

async function saveInternalUserRecord(record) {
  const result = await dataService.entities.internalUsers.upsertOne(record, { alertOnFailure: false });
  const nextUser = {
    ...record,
    ...result.record,
    permissions: Array.isArray(record.permissions) ? [...record.permissions] : [],
  };
  const existingIndex = internalUsers.findIndex((user) => user.id === nextUser.id);

  if (existingIndex >= 0) {
    internalUsers[existingIndex] = nextUser;
  } else {
    internalUsers.unshift(nextUser);
  }

  setInternalUserPermissionOverride(nextUser.id, nextUser.permissions);

  return {
    ...result,
    record: nextUser,
  };
}

function cloneSerializable(value) {
  return JSON.parse(JSON.stringify(__veneziaCoalesce(value, [])));
}

function restoreCollectionFromSnapshot(key, snapshot) {
  const restored = cloneSerializable(snapshot);
  localStorage.setItem(key, JSON.stringify(restored));
  return restored;
}

function getSupabaseClientOrThrow() {
  const client = __veneziaGet(window.VeneziaSupabase, "client");
  if (!client) {
    throw new Error("No hay conexión disponible con el registro principal.");
  }
  return client;
}

async function validateSupabasePassword({ table, id, passwordField = "password", currentPassword, entityLabel }) {
  const client = getSupabaseClientOrThrow();
  const { data, error } = await client
    .from(table)
    .select(`id, ${passwordField}`)
    .eq("id", id)
    .maybeSingle();

  if (error) {
    throw new Error(`No se pudo validar la contraseña actual en el registro principal de ${entityLabel}.`);
  }

  if (!data) {
    throw new Error(`No se encontró el registro principal de ${entityLabel}.`);
  }

  if (String(data[passwordField] || "") !== String(currentPassword || "")) {
    throw new Error("La contraseña actual no coincide.");
  }
}

function getPasswordChangeValidationError({ currentPassword, newPassword, confirmPassword }) {
  if (!currentPassword) {
    return "Escribe tu contraseña actual.";
  }

  if (!newPassword) {
    return "Escribe una nueva contraseña.";
  }

  if (newPassword.length < 6) {
    return "La nueva contraseña debe tener mínimo 6 caracteres.";
  }

  if (!confirmPassword) {
    return "Confirma la nueva contraseña.";
  }

  if (newPassword !== confirmPassword) {
    return "La nueva contraseña y la confirmación no coinciden.";
  }

  return "";
}

function setPortalPasswordFeedback(element, message = "", tone = "") {
  if (!element) {
    return;
  }

  element.hidden = !message;
  element.textContent = message;
  element.classList.remove("is-error", "is-success", "is-warning");

  if (message && tone) {
    element.classList.add(`is-${tone}`);
  }
}

function resetPortalPasswordForm(form, feedbackElement) {
  if (form) {
    form.reset();
  }
  setPortalPasswordFeedback(feedbackElement);
}

function isMiVeneziaDebugEnabled() {
  try {
    return /(?:^|[?&])miVeneziaDebug=(1|true|yes)(?:&|$)/i.test(window.location.search || "");
  } catch (error) {
    return false;
  }
}

function getMiVeneziaErrorMessage(error, fallback = "Error desconocido") {
  if (!error) {
    return fallback;
  }
  return error.message || __veneziaGet(error.reason, "message") || String(error) || fallback;
}

function createMiVeneziaFallbackId() {
  const cryptoObject = window.crypto || window.msCrypto;
  if (cryptoObject && typeof cryptoObject.getRandomValues === "function") {
    try {
      const bytes = new Uint8Array(16);
      cryptoObject.getRandomValues(bytes);
      bytes[6] = (bytes[6] & 0x0f) | 0x40;
      bytes[8] = (bytes[8] & 0x3f) | 0x80;
      const hex = Array.from(bytes).map((byte) => byte.toString(16).padStart(2, "0"));
      return `${hex.slice(0, 4).join("")}-${hex.slice(4, 6).join("")}-${hex.slice(6, 8).join("")}-${hex.slice(8, 10).join("")}-${hex.slice(10, 16).join("")}`;
    } catch (error) {
      console.warn("[Mi Venezia] crypto.getRandomValues no disponible en este navegador.", error);
    }
  }

  return `mi-venezia-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 10)}`;
}

function createMiVeneziaCompatibleId() {
  const cryptoObject = window.crypto || window.msCrypto;
  if (cryptoObject && typeof cryptoObject.randomUUID === "function") {
    try {
      return cryptoObject.randomUUID();
    } catch (error) {
      console.warn("[Mi Venezia] crypto.randomUUID no disponible en este navegador.", error);
    }
  }

  return createMiVeneziaFallbackId();
}

function installMiVeneziaCryptoRandomUuidFallback() {
  const cryptoObject = window.crypto || window.msCrypto;
  if (!cryptoObject || typeof cryptoObject.randomUUID === "function") {
    return;
  }

  try {
    cryptoObject.randomUUID = createMiVeneziaFallbackId;
  } catch (error) {
    console.warn("[Mi Venezia] No se pudo instalar fallback para crypto.randomUUID.", error);
  }
}

installMiVeneziaCryptoRandomUuidFallback();

function getMiVeneziaRuntimeAlertElement() {
  let alertElement = document.getElementById("miVeneziaRuntimeAlert");
  const dashboardVisible = miVeneziaDashboard && miVeneziaDashboard.hidden === false;
  const host =
    dashboardVisible
      ? miVeneziaStudentMain ||
        (miVeneziaDashboard ? miVeneziaDashboard.querySelector(".student-main") : null) ||
        miVeneziaDashboard
      : miVeneziaLoginPanel || miVeneziaDashboard;

  if (alertElement) {
    if (host && alertElement.parentNode !== host) {
      host.insertBefore(alertElement, host.firstChild);
    }
    return alertElement;
  }

  alertElement = document.createElement("div");
  alertElement.id = "miVeneziaRuntimeAlert";
  alertElement.className = "mi-venezia-runtime-alert";
  alertElement.setAttribute("role", "alert");
  alertElement.setAttribute("aria-live", "assertive");
  alertElement.hidden = true;

  if (host) {
    host.insertBefore(alertElement, host.firstChild);
  }

  return alertElement;
}

function showMiVeneziaRuntimeError(message, error = null) {
  const alertElement = getMiVeneziaRuntimeAlertElement();
  if (!alertElement) {
    return;
  }

  const debugMarkup = isMiVeneziaDebugEnabled()
    ? `<small>${escapeHtml(getMiVeneziaErrorMessage(error))}</small>`
    : "";

  alertElement.innerHTML = `
    <strong>${escapeHtml(message || "Mi Venezia no pudo cargar un bloque.")}</strong>
    <span>Tu sesión sigue abierta. Puedes intentar cambiar de sección, recargar la página o abrir el enlace desde Chrome.</span>
    ${debugMarkup}
  `;
  alertElement.hidden = false;
}

function clearMiVeneziaRuntimeError() {
  const alertElement = document.getElementById("miVeneziaRuntimeAlert");
  if (!alertElement) {
    return;
  }
  alertElement.hidden = true;
  alertElement.innerHTML = "";
}

function handleMiVeneziaPortalRenderFailure(stepName, error) {
  console.error(`[Mi Venezia] Falló ${stepName}.`, error);
  if (miVeneziaDashboard) {
    miVeneziaDashboard.hidden = false;
    miVeneziaDashboard.setAttribute("aria-busy", "false");
  }
  showMiVeneziaRuntimeError(`No se pudo cargar ${stepName}.`, error);
}

function renderMiVeneziaInfoFallback(container, label, message) {
  if (!container) {
    return;
  }
  renderInfoList(container, [
    {
      label,
      value: message,
    },
  ]);
}

function renderMiVeneziaBlockFallback(container, title, message) {
  if (!container) {
    return;
  }
  container.innerHTML = `
    <div class="mi-venezia-block-fallback">
      <strong>${escapeHtml(title)}</strong>
      <p>${escapeHtml(message)}</p>
    </div>
  `;
}

function renderMiVeneziaTableFallback(tableBody, colspan, message) {
  if (!tableBody) {
    return;
  }
  tableBody.innerHTML = createMiVeneziaLoadingTableRow(colspan, message);
}

function stripDiacritics(value) {
  const normalized = String(value || "");

  if (typeof normalized.normalize !== "function") {
    return normalized;
  }

  try {
    return normalized.normalize("NFD").replace(/[\u0300-\u036f]/g, "");
  } catch (error) {
    console.warn("No se pudo normalizar texto con diacríticos.", error);
    return normalized;
  }
}

function normalizeInternalLookupValue(value) {
  return stripDiacritics(value)
    .replace(/[\u0300-\u036f]/g, "")
    .trim()
    .toLowerCase();
}

function isTeacherRoleLabel(role) {
  return TEACHER_ACCESS_ROLE_LABELS.has(normalizeInternalLookupValue(role));
}

function getLinkedTeacherStaffRecordForUser(user) {
  if (!user) {
    return null;
  }

  const normalizedUsername = normalizeInternalLookupValue(user.username);
  const normalizedFullName = normalizeInternalLookupValue(user.fullName);
  const normalizedBranch = normalizeInternalLookupValue(user.branch);

  return (
    staffRecords.find(
      (record) => isEligibleTeacherStaffPosition(record.puesto) && record.linkedUserId === user.id
    ) ||
    staffRecords.find(
      (record) =>
        isEligibleTeacherStaffPosition(record.puesto) &&
        normalizedUsername &&
        normalizeInternalLookupValue(getTeacherStaffAccessUsername(record)) === normalizedUsername
    ) ||
    staffRecords.find(
      (record) =>
        isEligibleTeacherStaffPosition(record.puesto) &&
        normalizedFullName &&
        normalizeInternalLookupValue(record.nombre) === normalizedFullName &&
        (!normalizedBranch || normalizeInternalLookupValue(record.sucursal) === normalizedBranch)
    ) ||
    null
  );
}

function getLinkedTeacherConfigForUser(user) {
  if (!user) {
    return null;
  }

  const normalizedUsername = normalizeInternalLookupValue(user.username);
  const normalizedFullName = normalizeInternalLookupValue(user.fullName);
  const normalizedBranch = normalizeInternalLookupValue(user.branch);

  return (
    teacherRecords.find((record) => record.linkedUserId && record.linkedUserId === user.id) ||
    teacherRecords.find(
      (record) =>
        normalizedUsername &&
        normalizeInternalLookupValue(record.legacyUsuario || record.usuario) === normalizedUsername
    ) ||
    teacherRecords.find(
      (record) =>
        normalizedFullName &&
        normalizeInternalLookupValue(
          record.nombreCompleto || record.legacyNombreCompleto || record.nombre || record.teacherName
        ) === normalizedFullName &&
        (!normalizedBranch || normalizeInternalLookupValue(record.sucursal) === normalizedBranch)
    ) ||
    null
  );
}

function isTeacherInternalUser(user) {
  return Boolean(
    user &&
      (isTeacherRoleLabel(user.role) ||
        getLinkedTeacherStaffRecordForUser(user) ||
        getLinkedTeacherConfigForUser(user))
  );
}

function getBasePermissionsForRole(role) {
  if (role === "Director General") {
    return [...ALL_MODULE_PERMISSIONS];
  }

  if (isTeacherRoleLabel(role)) {
    return [...(BASE_ROLE_PERMISSIONS.Maestra || [])];
  }

  return [...(BASE_ROLE_PERMISSIONS[role] || [])];
}

function getStaffRoleFromPosition(position) {
  const normalizedPosition = String(position || "").trim().toLowerCase();

  if (normalizedPosition === "gerente de ventas") {
    return "Gerente";
  }

  if (normalizedPosition === "asesor de ventas") {
    return "Asesora";
  }

  if (
    normalizedPosition === "gerente de sucursal" ||
    normalizedPosition === "director administrativo de sucursal"
  ) {
    return "Director de sucursal";
  }

  return "Maestra";
}

function getPermissionFallbackFromStaff(user) {
  if (!user) {
    return [];
  }

  const linkedStaffRecord =
    staffRecords.find((record) => record.linkedUserId === user.id) ||
    staffRecords.find((record) => record.username && record.username === user.username);

  if (!linkedStaffRecord) {
    return [];
  }

  const normalizedPosition = String(linkedStaffRecord.puesto || "").trim().toLowerCase();
  if (normalizedPosition === "coordinadora de maestras") {
    return ["maestras", "asistencias", "crm-prospectos", "altas"];
  }

  return [];
}

function isCoordinatorTeacherStaff(user = getCurrentInternalUser()) {
  const linkedStaffRecord = getLinkedTeacherStaffRecordForUser(user);
  const normalizedPosition = String(__veneziaGet(linkedStaffRecord, "puesto") || "").trim().toLowerCase();
  return normalizedPosition === "coordinadora de maestras";
}

function canViewTeacherHistoryAndSummary(user = getCurrentInternalUser()) {
  if (!user || user.status !== "Activo") {
    return false;
  }

  return (
    user.role === "Director General" ||
    user.role === "Director de sucursal" ||
    isCoordinatorTeacherStaff(user)
  );
}

function getStaffBranchPrefix(branch) {
  const normalizedBranch = String(branch || "").trim().toLowerCase();
  if (normalizedBranch === "tlaxcala") return "tlx";
  if (normalizedBranch === "puebla") return "pue";
  return "ven";
}

function getStaffBirthYear(value) {
  const normalizedValue = String(value || "").trim();
  if (/^\d{4}-\d{2}-\d{2}$/.test(normalizedValue)) {
    return normalizedValue.slice(0, 4);
  }
  if (/^\d{4}$/.test(normalizedValue)) {
    return normalizedValue;
  }
  return "";
}

function slugifyStaffUsername(value) {
  return stripDiacritics(value)
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "")
    .trim();
}

function generateStaffUsername({ nombre, telefono, sucursal, staffId = "", linkedUserId = "" }) {
  const firstName = String(nombre || "").trim().split(/\s+/)[0] || "staff";
  const phoneDigits = normalizePhone(telefono);
  const lastFour = phoneDigits.slice(-4) || "0000";
  const prefix = getStaffBranchPrefix(sucursal);
  const usernameBase = `${prefix}.${slugifyStaffUsername(firstName) || "staff"}${lastFour}`;
  const reservedUsernames = new Set();

  internalUsers.forEach((user) => {
    if (user.id !== linkedUserId && user.username) {
      reservedUsernames.add(user.username.toLowerCase());
    }
  });

  staffRecords.forEach((record) => {
    if (record.id !== staffId && record.username) {
      reservedUsernames.add(String(record.username).toLowerCase());
    }
  });

  if (!reservedUsernames.has(usernameBase.toLowerCase())) {
    return usernameBase;
  }

  let suffix = 2;
  let nextCandidate = `${usernameBase}-${suffix}`;
  while (reservedUsernames.has(nextCandidate.toLowerCase())) {
    suffix += 1;
    nextCandidate = `${usernameBase}-${suffix}`;
  }

  return nextCandidate;
}

function buildStaffTemporaryPassword(value) {
  return `Venezia${getStaffBirthYear(value) || "0000"}`;
}

function syncStaffAccessFields() {
  const existingId = document.getElementById("staffId").value;
  const linkedUserId = document.getElementById("staffLinkedUser").value;
  const allowedBranch = getAllowedBranch();
  const username = generateStaffUsername({
    nombre: document.getElementById("staffNombre").value,
    telefono: document.getElementById("staffTelefono").value,
    sucursal: allowedBranch || document.getElementById("staffSucursal").value,
    staffId: existingId,
    linkedUserId,
  });
  const password = buildStaffTemporaryPassword(staffFechaNacimiento.value);

  staffAccessUsername.value = username;
  staffTemporaryPassword.value = password;
}

async function syncStaffInternalAccess(record) {
  const mappedRole = getStaffRoleFromPosition(record.puesto);
  const existingUser =
    internalUsers.find((user) => user.id === record.linkedUserId) ||
    internalUsers.find((user) => user.username === record.username);
  const preservedAllBranchesScope = isAllBranchesScope(__veneziaGet(existingUser, "branch")) ? "Todas" : "";
  const internalUserPayload = {
    id: __veneziaGet(existingUser, "id") || record.linkedUserId || createMiVeneziaCompatibleId(),
    fullName: record.nombre || "",
    username: record.username || "",
    phone: record.telefono || "",
    // Etapa 1: vacío = conservar la contraseña actual (la base la tiene cifrada).
    password: record.password || __veneziaGet(existingUser, "password") || "",
    role: __veneziaGet(existingUser, "role") || mappedRole,
    branch: preservedAllBranchesScope || record.sucursal || __veneziaGet(existingUser, "branch") || "",
    status: record.estado || __veneziaGet(existingUser, "status") || "Activo",
    permissions:
      Array.isArray(__veneziaGet(existingUser, "permissions")) && existingUser.permissions.length > 0
        ? existingUser.permissions
        : [...(BASE_ROLE_PERMISSIONS[__veneziaGet(existingUser, "role") || mappedRole] || [])],
  };
  const saveResult = await dataService.entities.internalUsers.upsertOne(internalUserPayload, { alertOnFailure: false });
  const nextUser = {
    ...internalUserPayload,
    ...saveResult.record,
    permissions: internalUserPayload.permissions,
  };
  const existingIndex = internalUsers.findIndex((user) => user.id === nextUser.id);

  if (existingIndex >= 0) {
    internalUsers[existingIndex] = nextUser;
  } else {
    internalUsers.unshift(nextUser);
  }

  setInternalUserPermissionOverride(nextUser.id, nextUser.permissions);

  return {
    ...saveResult,
    record: nextUser,
  };
}

async function saveStaffRecord(record) {
  console.log('Personal module target table: "staff"');
  const result = await dataService.entities.staff.upsertOne(record, { alertOnFailure: false });
  const nextRecord = result.record;
  const existingIndex = staffRecords.findIndex((item) => item.id === nextRecord.id);

  if (existingIndex >= 0) {
    staffRecords[existingIndex] = nextRecord;
  } else {
    staffRecords.unshift(nextRecord);
  }

  if (!result.synced) {
    console.log('Supabase write to "staff" failed.');
    console.warn("Staff record saved only to local fallback cache after Supabase write failure.", {
      id: nextRecord.id,
      nombre: nextRecord.nombre,
    });
  } else {
    console.log('Supabase write to "staff" succeeded.', {
      id: nextRecord.id,
    });
  }

  return result;
}

async function saveDirectorAvisoRecord(record) {
  const result = await dataService.entities.directorAvisos.upsertOne(record, { alertOnFailure: false });
  const nextRecord = result.record;
  const existingIndex = directorAvisos.findIndex((item) => item.id === nextRecord.id);

  if (existingIndex >= 0) {
    directorAvisos[existingIndex] = nextRecord;
  } else {
    directorAvisos.unshift(nextRecord);
  }

  if (!result.synced) {
    console.warn("Aviso de Dirección guardado solo en caché local tras fallo de Supabase.", {
      id: nextRecord.id,
    });
  }

  return result;
}

async function deleteDirectorAvisoRecord(id) {
  const result = await dataService.entities.directorAvisos.deleteOne(id, { alertOnFailure: false });
  directorAvisos = directorAvisos.filter((item) => item.id !== id);
  return result;
}

function renderDirectorAvisosAdminTable() {
  if (!directorAvisosTableBody || !directorAvisosEmptyState) {
    return;
  }

  const avisos = [...directorAvisos].sort((left, right) =>
    String(right.createdAt || right.fecha || "").localeCompare(String(left.createdAt || left.fecha || ""))
  );

  directorAvisosTableBody.innerHTML = avisos
    .map(
      (aviso) => `
        <tr>
          <td>${escapeHtml(aviso.fecha || "-")}</td>
          <td>${escapeHtml(aviso.titulo || "-")}</td>
          <td>${escapeHtml(aviso.mensaje || "-")}</td>
          <td>${escapeHtml(aviso.publicadoPor || "-")}</td>
          <td><button class="secondary-btn" type="button" data-delete-aviso-id="${escapeHtml(aviso.id)}">Eliminar</button></td>
        </tr>
      `
    )
    .join("");
  directorAvisosEmptyState.hidden = avisos.length > 0;
}

async function handleDirectorAvisoSubmit(event) {
  event.preventDefault();

  const titulo = String(directorAvisoTitulo.value || "").trim();
  const mensaje = String(directorAvisoMensaje.value || "").trim();

  if (!titulo || !mensaje) {
    setPortalPasswordFeedback(directorAvisoFeedback, "Escribe un título y un mensaje antes de publicar.", "error");
    return;
  }

  const user = getCurrentInternalUser();
  const originalLabel = directorAvisoSubmitButton.textContent;
  directorAvisoSubmitButton.disabled = true;
  directorAvisoSubmitButton.textContent = "Publicando...";

  try {
    const nowIso = new Date().toISOString();
    await saveDirectorAvisoRecord({
      id: createMiVeneziaCompatibleId(),
      titulo,
      mensaje,
      sucursal: "Tlaxcala",
      publicadoPor: __veneziaGet(user, "fullName") || __veneziaGet(user, "username") || "Dirección",
      createdAt: nowIso,
      fecha: nowIso.slice(0, 10),
    });

    directorAvisoForm.reset();
    setPortalPasswordFeedback(directorAvisoFeedback, "Aviso publicado. Ya aparece en el Portal Docente.", "success");
    renderDirectorAvisosAdminTable();
    renderTeacherPortalAvisos();
  } catch (error) {
    setPortalPasswordFeedback(
      directorAvisoFeedback,
      __veneziaGet(error, "message") || "No se pudo publicar el aviso.",
      "error"
    );
  } finally {
    directorAvisoSubmitButton.disabled = false;
    directorAvisoSubmitButton.textContent = originalLabel;
  }
}

async function handleDirectorAvisoDeleteClick(event) {
  const button = event.target.closest("[data-delete-aviso-id]");
  if (!button) {
    return;
  }

  const id = button.getAttribute("data-delete-aviso-id");
  if (!id || !window.confirm("¿Eliminar este aviso? Las maestras ya no lo verán en su portal.")) {
    return;
  }

  button.disabled = true;
  try {
    await deleteDirectorAvisoRecord(id);
    renderDirectorAvisosAdminTable();
    renderTeacherPortalAvisos();
  } catch (error) {
    console.error("No se pudo eliminar el aviso de Dirección.", error);
    button.disabled = false;
  }
}

function saveTeachersCollection() {
  dataService.entities.teachers.setAll(teacherRecords);
}

function saveTeacherAttendanceCollection() {
  dataService.entities.teacherAttendance.setAll(teacherAttendanceRecords);
}

function saveTeacherPaymentsCollection() {
  dataService.entities.teacherPayments.setAll(teacherPaymentRecords);
}

function normalizeTeacherSpecialty(value) {
  const normalized = stripDiacritics(value)
    .trim()
    .toLowerCase();

  if (normalized === "unas" || normalized === "una" || normalized === "uñas") return "Uñas";
  if (normalized === "pestanas" || normalized === "pestañas") return "Pestañas";
  if (normalized === "maquillaje") return "Maquillaje";
  if (normalized === "barberia" || normalized === "barbería") return "Barbería";
  if (
    normalized === "coord de maestras" ||
    normalized === "coordinadora de maestras" ||
    normalized === "coord maestras"
  ) {
    return "COORD de maestras";
  }
  return "";
}

function normalizeTeacherCoverageSpecialty(value) {
  return normalizeTeacherSpecialty(value);
}

function normalizeTeacherShift(value) {
  const normalized = stripDiacritics(value)
    .trim()
    .toLowerCase();

  if (normalized === "matutino") return "Matutino";
  if (normalized === "vespertino") return "Vespertino";
  if (normalized === "ambos") return "Ambos";
  return "";
}

function normalizeTeacherAttendanceStatus(value) {
  const normalized = stripDiacritics(value)
    .trim()
    .toLowerCase();

  if (normalized === "asistio" || normalized === "asistió") return "Asistió";
  if (normalized === "falta") return "Falta";
  if (normalized === "permiso") return "Permiso";
  return "";
}

function normalizeTeacherPaymentType(value) {
  return String(value || "").trim() ? TEACHER_PAYMENT_TYPE : TEACHER_PAYMENT_TYPE;
}

function normalizeTeacherOperationalStatus(value) {
  return String(value || "").trim().toLowerCase() === "inactivo" ? "Inactivo" : "Activo";
}

function getTeacherOperationalSpecialty(record) {
  const coverageSpecialty = normalizeTeacherCoverageSpecialty(__veneziaGet(record, "coberturaEspecialidad"));
  const primarySpecialty = normalizeTeacherSpecialty(__veneziaGet(record, "especialidad"));

  if (coverageSpecialty && (!primarySpecialty || primarySpecialty === "COORD de maestras")) {
    return coverageSpecialty;
  }

  return primarySpecialty;
}

function getTeacherCoverageDisplay(record) {
  return normalizeTeacherCoverageSpecialty(__veneziaGet(record, "coberturaEspecialidad"));
}

function getTeacherSpecialtyDisplay(record) {
  const primarySpecialty = normalizeTeacherSpecialty(__veneziaGet(record, "especialidad"));
  const coverageSpecialty = getTeacherCoverageDisplay(record);

  if (!coverageSpecialty) {
    return primarySpecialty || "-";
  }

  return primarySpecialty ? `${primarySpecialty} · Cubre ${coverageSpecialty}` : coverageSpecialty;
}

// Solo para MOSTRAR valores que en los datos siguen guardando "...maestras..."
// (role "Maestra", especialidad "COORD de maestras", puesto "coordinadora de
// maestras") -- esos valores NO se tocan (romperia el acceso de maestras/
// maestros ya dados de alta y los <select> de edición, que siguen usando el
// valor original), esto solo cambia lo que se le enseña a la persona en
// pantalla. Petición del CEO (30/oct/2026): tenemos maestras y maestros, así
// que en la UI ya no debe decir "maestras".
function toTeacherFacingLabel(value) {
  return String(value || "")
    .replace(/^\s*miss(?=\s+de\s)/i, "docente")
    .replace(/COORD de maestras/g, "COORD de docentes")
    .replace(/coordinadora de maestras/g, "coordinadora de docentes")
    .replace(/^Maestra$/, "Docente");
}

function normalizeTeacherPosition(value) {
  return stripDiacritics(value)
    .trim()
    .toLowerCase();
}

function isEligibleTeacherStaffPosition(position) {
  const normalizedPosition = normalizeTeacherPosition(position);
  if (!normalizedPosition) {
    return false;
  }

  return (
    TEACHER_ELIGIBLE_POSITIONS.has(normalizedPosition) ||
    TEACHER_ELIGIBLE_POSITION_FRAGMENTS.some((fragment) => normalizedPosition.includes(fragment))
  );
}

function getDefaultTeacherSpecialtyFromPosition(position) {
  const normalizedPosition = normalizeTeacherPosition(position);
  if (!normalizedPosition) {
    return "";
  }
  if (normalizedPosition.includes("coord de maestras") || normalizedPosition.includes("coordinadora de maestras")) {
    return "COORD de maestras";
  }
  if (normalizedPosition.includes("barberia") || normalizedPosition.includes("barbería")) return "Barbería";
  if (normalizedPosition.includes("pestanas") || normalizedPosition.includes("pestañas")) return "Pestañas";
  if (normalizedPosition.includes("maquillaje")) return "Maquillaje";
  if (normalizedPosition.includes("unas") || normalizedPosition.includes("uñas")) return "Uñas";
  return "";
}

function getTeacherDisplayName(record) {
  return __veneziaGet(record, "nombreCompleto") || __veneziaGet(record, "nombre") || __veneziaGet(record, "teacherName") || __veneziaGet(record, "legacyNombreCompleto") || "Docente";
}

function getTeacherConfigTimestamp(record) {
  return String(__veneziaGet(record, "updatedAt") || __veneziaGet(record, "createdAt") || "");
}

function getTeacherStaffAccessUsername(staffRecord) {
  if (__veneziaGet(staffRecord, "username")) {
    return staffRecord.username;
  }

  const linkedUser = internalUsers.find((user) => user.id === __veneziaGet(staffRecord, "linkedUserId"));
  return __veneziaGet(linkedUser, "username") || "";
}

function getTeacherConfigById(id, configs = teacherRecords) {
  return configs.find((record) => record.id === id) || null;
}

function getTeacherConfigByStaffId(staffId, configs = teacherRecords) {
  return configs.find((record) => record.staffId === staffId || record.id === staffId) || null;
}

function getTeacherConfigForStaffRecord(staffRecord, configs = teacherRecords) {
  if (!staffRecord) {
    return null;
  }

  const directMatch = getTeacherConfigByStaffId(staffRecord.id, configs);
  if (directMatch) {
    return directMatch;
  }

  const linkedUserId = String(staffRecord.linkedUserId || "").trim();
  if (linkedUserId) {
    const linkedUserMatch = configs.find((record) => String(record.linkedUserId || "").trim() === linkedUserId);
    if (linkedUserMatch) {
      return linkedUserMatch;
    }
  }

  const normalizedUsername = normalizeInternalLookupValue(getTeacherStaffAccessUsername(staffRecord));
  if (normalizedUsername) {
    const usernameMatch = configs.find(
      (record) => normalizedUsername === normalizeInternalLookupValue(record.legacyUsuario || record.usuario)
    );
    if (usernameMatch) {
      return usernameMatch;
    }
  }

  const normalizedName = normalizeInternalLookupValue(staffRecord.nombre);
  const normalizedBranch = normalizeInternalLookupValue(staffRecord.sucursal);
  return (
    configs.find((record) => {
      const recordName = normalizeInternalLookupValue(
        record.nombreCompleto || record.legacyNombreCompleto || record.nombre || record.teacherName
      );
      const recordBranch = normalizeInternalLookupValue(record.legacySucursal || record.sucursal);
      return (
        normalizedName &&
        recordName === normalizedName &&
        (!normalizedBranch || !recordBranch || recordBranch === normalizedBranch)
      );
    }) || null
  );
}

function getEligibleTeacherStaffRecords() {
  return staffRecords
    .filter(
      (record) =>
        isEligibleTeacherStaffPosition(record.puesto) &&
        matchesCurrentBranch(record.sucursal)
    )
    .sort((left, right) => String(left.nombre || "").localeCompare(String(right.nombre || ""), "es-MX"));
}

function findMatchingStaffForTeacherRecord(record) {
  const explicitStaff =
    staffRecords.find((staffRecord) => staffRecord.id === record.staffId) ||
    staffRecords.find((staffRecord) => staffRecord.id === record.id);
  if (explicitStaff && isEligibleTeacherStaffPosition(explicitStaff.puesto)) {
    return explicitStaff;
  }

  const linkedUserMatch = staffRecords.find(
    (staffRecord) =>
      isEligibleTeacherStaffPosition(staffRecord.puesto) &&
      record.linkedUserId &&
      staffRecord.linkedUserId === record.linkedUserId
  );
  if (linkedUserMatch) {
    return linkedUserMatch;
  }

  const normalizedUsername = String(record.usuario || "").trim().toLowerCase();
  if (normalizedUsername) {
    const usernameMatch = staffRecords.find(
      (staffRecord) =>
        isEligibleTeacherStaffPosition(staffRecord.puesto) &&
        String(getTeacherStaffAccessUsername(staffRecord) || "").trim().toLowerCase() === normalizedUsername
    );
    if (usernameMatch) {
      return usernameMatch;
    }
  }

  const normalizedName = stripDiacritics(getTeacherDisplayName(record))
    .trim()
    .toLowerCase();
  const normalizedBranch = String(record.sucursal || "").trim().toLowerCase();
  return (
    staffRecords.find((staffRecord) => {
      if (!isEligibleTeacherStaffPosition(staffRecord.puesto)) {
        return false;
      }
      const staffName = stripDiacritics(String(staffRecord.nombre || ""))
        .trim()
        .toLowerCase();
      const sameBranch =
        !normalizedBranch ||
        String(staffRecord.sucursal || "").trim().toLowerCase() === normalizedBranch;
      return staffName === normalizedName && sameBranch;
    }) || null
  );
}

function buildLegacyTeacherProfile(configRecord) {
  return {
    id: configRecord.id,
    staffId: configRecord.staffId || "",
    linkedUserId: configRecord.linkedUserId || "",
    nombreCompleto: configRecord.legacyNombreCompleto || getTeacherDisplayName(configRecord),
    puesto: configRecord.legacyPuesto || "Registro legado sin enlace",
    sucursal: configRecord.legacySucursal || configRecord.sucursal || "",
    usuario: configRecord.legacyUsuario || configRecord.usuario || "",
    especialidad: normalizeTeacherSpecialty(configRecord.especialidad),
    coberturaEspecialidad: normalizeTeacherCoverageSpecialty(configRecord.coberturaEspecialidad),
    tipoPago: normalizeTeacherPaymentType(configRecord.tipoPago),
    estadoDocente: normalizeTeacherOperationalStatus(configRecord.estadoDocente),
    configuracionOperativa: configRecord.configuracionOperativa || "",
    isConfigured: true,
    source: "legacy",
  };
}

function buildTeacherProfileFromStaff(staffRecord, configRecord = null) {
  const resolvedConfig = configRecord || getTeacherConfigForStaffRecord(staffRecord);
  return {
    id: staffRecord.id,
    staffId: staffRecord.id,
    linkedUserId: staffRecord.linkedUserId || __veneziaGet(resolvedConfig, "linkedUserId") || "",
    nombreCompleto: staffRecord.nombre || "",
    puesto: staffRecord.puesto || "",
    sucursal: staffRecord.sucursal || "",
    usuario: getTeacherStaffAccessUsername(staffRecord),
    especialidad:
      normalizeTeacherSpecialty(__veneziaGet(resolvedConfig, "especialidad")) ||
      getDefaultTeacherSpecialtyFromPosition(staffRecord.puesto),
    coberturaEspecialidad: normalizeTeacherCoverageSpecialty(__veneziaGet(resolvedConfig, "coberturaEspecialidad")),
    tipoPago: normalizeTeacherPaymentType(__veneziaGet(resolvedConfig, "tipoPago") || TEACHER_PAYMENT_TYPE),
    estadoDocente: normalizeTeacherOperationalStatus(
      __veneziaGet(resolvedConfig, "estadoDocente") || staffRecord.estado || "Activo"
    ),
    configuracionOperativa: __veneziaGet(resolvedConfig, "configuracionOperativa") || "",
    isConfigured: Boolean(resolvedConfig),
    source: "staff",
  };
}

function getTeacherProfileById(teacherId, configs = teacherRecords) {
  const staffRecord = staffRecords.find((record) => record.id === teacherId);
  if (staffRecord && isEligibleTeacherStaffPosition(staffRecord.puesto)) {
    return buildTeacherProfileFromStaff(staffRecord, getTeacherConfigForStaffRecord(staffRecord, configs));
  }

  const configRecord = getTeacherConfigById(teacherId, configs);
  if (!configRecord) {
    return null;
  }

  const matchedStaff = staffRecords.find((record) => record.id === configRecord.staffId);
  if (matchedStaff && isEligibleTeacherStaffPosition(matchedStaff.puesto)) {
    return buildTeacherProfileFromStaff(matchedStaff, configRecord);
  }

  return buildLegacyTeacherProfile(configRecord);
}

function normalizeTeacherDataAgainstStaff() {
  const legacyToCanonicalTeacherId = new Map();
  const groupedRecords = new Map();

  teacherRecords.forEach((record) => {
    const matchedStaff = findMatchingStaffForTeacherRecord(record);
    const canonicalId = __veneziaGet(matchedStaff, "id") || record.staffId || record.id;
    legacyToCanonicalTeacherId.set(record.id, canonicalId);
    if (!groupedRecords.has(canonicalId)) {
      groupedRecords.set(canonicalId, []);
    }
    groupedRecords.get(canonicalId).push({ record, matchedStaff });
  });

  const nextTeacherRecords = Array.from(groupedRecords.entries()).map(([canonicalId, entries]) => {
    const latestEntry = [...entries].sort(
      (left, right) => getTeacherConfigTimestamp(right.record).localeCompare(getTeacherConfigTimestamp(left.record))
    )[0];
    const matchedStaff = entries.map((entry) => entry.matchedStaff).find(Boolean) || null;
    const preservedOperationalStatus =
      __veneziaGet(__veneziaGet(entries.find((entry) => String(entry.record.estadoDocente || "").trim()), "record"), "estadoDocente") ||
      latestEntry.record.estadoDocente ||
      latestEntry.record.status ||
      __veneziaGet(matchedStaff, "estado") ||
      "Activo";
    const specialty =
      normalizeTeacherSpecialty(
        latestEntry.record.especialidad ||
          __veneziaGet(__veneziaGet(entries.find((entry) => normalizeTeacherSpecialty(entry.record.especialidad)), "record"), "especialidad") ||
          getDefaultTeacherSpecialtyFromPosition(__veneziaGet(matchedStaff, "puesto"))
      ) || "";

    return {
      id: canonicalId,
      staffId: __veneziaGet(matchedStaff, "id") || latestEntry.record.staffId || "",
      linkedUserId: __veneziaGet(matchedStaff, "linkedUserId") || latestEntry.record.linkedUserId || "",
      especialidad: specialty,
      coberturaEspecialidad: normalizeTeacherCoverageSpecialty(
        latestEntry.record.coberturaEspecialidad ||
          __veneziaGet(__veneziaGet(entries.find((entry) => normalizeTeacherCoverageSpecialty(entry.record.coberturaEspecialidad)), "record"), "coberturaEspecialidad")
      ),
      tipoPago: normalizeTeacherPaymentType(latestEntry.record.tipoPago || TEACHER_PAYMENT_TYPE),
      estadoDocente: normalizeTeacherOperationalStatus(preservedOperationalStatus),
      configuracionOperativa:
        latestEntry.record.configuracionOperativa ||
        latestEntry.record.observacionesOperativas ||
        latestEntry.record.notes ||
        "",
      legacyNombreCompleto: matchedStaff ? "" : getTeacherDisplayName(latestEntry.record),
      legacySucursal: matchedStaff ? "" : latestEntry.record.sucursal || "",
      legacyUsuario: matchedStaff ? "" : latestEntry.record.usuario || "",
      legacyPuesto: matchedStaff ? "" : latestEntry.record.puesto || "",
      createdAt: latestEntry.record.createdAt || new Date().toISOString(),
      updatedAt: latestEntry.record.updatedAt || latestEntry.record.createdAt || new Date().toISOString(),
    };
  });

  const nextTeacherAttendanceRecords = teacherAttendanceRecords.map((record) => {
    const canonicalTeacherId = legacyToCanonicalTeacherId.get(record.teacherId) || record.teacherId;
    const teacherProfile = getTeacherProfileById(canonicalTeacherId, nextTeacherRecords);
    return {
      ...record,
      teacherId: canonicalTeacherId,
      teacherName: __veneziaGet(teacherProfile, "nombreCompleto") || record.teacherName || "",
      sucursal: __veneziaGet(teacherProfile, "sucursal") || record.sucursal || "",
      especialidad: normalizeTeacherSpecialty(__veneziaGet(teacherProfile, "especialidad") || record.especialidad),
      turno: normalizeTeacherShift(record.turno),
      estatus: normalizeTeacherAttendanceStatus(record.estatus),
    };
  });

  const nextTeacherPaymentRecords = teacherPaymentRecords.map((record) => {
    const canonicalTeacherId = legacyToCanonicalTeacherId.get(record.teacherId) || record.teacherId;
    const teacherProfile = getTeacherProfileById(canonicalTeacherId, nextTeacherRecords);
    return {
      ...record,
      teacherId: canonicalTeacherId,
      teacherName: __veneziaGet(teacherProfile, "nombreCompleto") || record.teacherName || "",
      sucursal: __veneziaGet(teacherProfile, "sucursal") || record.sucursal || "",
    };
  });

  const previousTeacherSnapshot = JSON.stringify(teacherRecords);
  const nextTeacherSnapshot = JSON.stringify(nextTeacherRecords);
  const previousAttendanceSnapshot = JSON.stringify(teacherAttendanceRecords);
  const nextAttendanceSnapshot = JSON.stringify(nextTeacherAttendanceRecords);
  const previousPaymentsSnapshot = JSON.stringify(teacherPaymentRecords);
  const nextPaymentsSnapshot = JSON.stringify(nextTeacherPaymentRecords);

  if (previousTeacherSnapshot !== nextTeacherSnapshot) {
    teacherRecords = nextTeacherRecords;
    saveTeachersCollection();
  } else {
    teacherRecords = nextTeacherRecords;
  }

  if (previousAttendanceSnapshot !== nextAttendanceSnapshot) {
    teacherAttendanceRecords = nextTeacherAttendanceRecords;
    saveTeacherAttendanceCollection();
  } else {
    teacherAttendanceRecords = nextTeacherAttendanceRecords;
  }

  if (previousPaymentsSnapshot !== nextPaymentsSnapshot) {
    teacherPaymentRecords = nextTeacherPaymentRecords;
    saveTeacherPaymentsCollection();
  } else {
    teacherPaymentRecords = nextTeacherPaymentRecords;
  }
}

function getTeacherSpecialtyKey(value) {
  const normalized = normalizeTeacherSpecialty(value);
  if (normalized === "Uñas") return "unas";
  if (normalized === "Pestañas") return "pestanas";
  if (normalized === "Maquillaje") return "maquillaje";
  if (normalized === "Barbería") return "barberia";
  return "";
}

function getTeacherShiftPriority(specialty, shift) {
  const normalizedShift = normalizeTeacherShift(shift);
  const specialtyKey = getTeacherSpecialtyKey(specialty);
  if (specialtyKey === "barberia") {
    return {
      Ambos: 3,
      Vespertino: 2,
      Matutino: 1,
    }[normalizedShift] || 0;
  }
  return {
    Ambos: 3,
    Vespertino: 2,
    Matutino: 1,
  }[normalizedShift] || 0;
}

function resolveTeacherShiftForPayroll(specialty, shifts = []) {
  const normalizedShifts = Array.from(new Set(shifts.map((value) => normalizeTeacherShift(value)).filter(Boolean)));

  if (normalizedShifts.length === 0) {
    return "";
  }

  if (normalizedShifts.includes("Ambos")) {
    return "Ambos";
  }

  if (normalizedShifts.includes("Matutino") && normalizedShifts.includes("Vespertino")) {
    return "Ambos";
  }

  return normalizedShifts.sort(
    (left, right) => getTeacherShiftPriority(specialty, right) - getTeacherShiftPriority(specialty, left)
  )[0];
}

function getTeacherEstimatedPay(specialty, shift, status = "Asistió") {
  if (normalizeTeacherAttendanceStatus(status) !== "Asistió") {
    return 0;
  }

  const specialtyKey = getTeacherSpecialtyKey(specialty);
  const normalizedShift = normalizeTeacherShift(shift);

  if (!specialtyKey || !normalizedShift) {
    return 0;
  }

  if (specialtyKey === "barberia") {
    if (normalizedShift === "Matutino") return 500;
    if (normalizedShift === "Vespertino") return 0;
    if (normalizedShift === "Ambos") return 700;
    return 0;
  }

  if (normalizedShift === "Ambos") return 400;
  if (normalizedShift === "Matutino" || normalizedShift === "Vespertino") return 200;
  return 0;
}

function getTeacherAutoPaymentAmountForForm(specialty, shift) {
  const normalizedSpecialty = normalizeTeacherSpecialty(specialty);
  const normalizedShift = normalizeTeacherShift(shift);

  if (!normalizedSpecialty || !normalizedShift) {
    return null;
  }

  if (normalizedSpecialty === "Barbería" && normalizedShift === "Vespertino") {
    return null;
  }

  const amount = getTeacherEstimatedPay(normalizedSpecialty, normalizedShift, "Asistió");
  return amount > 0 ? amount : null;
}

function getTeacherCoveredTurnUnits(shift) {
  return normalizeTeacherShift(shift) === "Ambos" ? 2 : normalizeTeacherShift(shift) ? 1 : 0;
}

function getTeacherAttendanceLogicalKey(record) {
  return `${record.teacherId || ""}::${record.fecha || ""}`;
}

function getVisibleTeacherRecords() {
  return getEligibleTeacherStaffRecords().map((staffRecord) =>
    buildTeacherProfileFromStaff(staffRecord, getTeacherConfigForStaffRecord(staffRecord))
  );
}

function getSelectableTeacherProfiles({ includeInactive = true } = {}) {
  const configuredProfiles = getVisibleTeacherRecords().filter(
    (record) =>
      record.isConfigured &&
      (includeInactive || normalizeTeacherOperationalStatus(record.estadoDocente) === "Activo")
  );
  const legacyProfiles = teacherRecords
    .filter((record) => !record.staffId || !staffRecords.some((staffRecord) => staffRecord.id === record.staffId))
    .map((record) => buildLegacyTeacherProfile(record))
    .filter(
      (record) =>
        includeInactive || normalizeTeacherOperationalStatus(record.estadoDocente) === "Activo"
    );

  return configuredProfiles
    .concat(legacyProfiles)
    .filter((record) => matchesCurrentBranch(record.sucursal))
    .sort((left, right) => getTeacherDisplayName(left).localeCompare(getTeacherDisplayName(right), "es-MX"));
}

function buildTeacherStaffOptions(records, selectedValue, defaultLabel = "Selecciona desde Personal") {
  return [`<option value="">${escapeHtml(defaultLabel)}</option>`]
    .concat(
      records.map((record) => {
        const profile = buildTeacherProfileFromStaff(record, getTeacherConfigForStaffRecord(record));
        const statusLabel = profile.isConfigured ? "Configurada" : "Pendiente";
        return `<option value="${escapeHtml(record.id)}" ${record.id === selectedValue ? "selected" : ""}>${escapeHtml(
          `${record.nombre || "-"} · ${toTeacherFacingLabel(record.puesto) || "-"} · ${record.sucursal || "-"} · ${statusLabel}`
        )}</option>`;
      })
    )
    .join("");
}

function buildTeacherSelectOptions(records, selectedValue, defaultLabel = "Selecciona una opcion") {
  return [`<option value="">${escapeHtml(defaultLabel)}</option>`]
    .concat(
      records.map(
        (record) =>
          `<option value="${escapeHtml(record.id)}" ${record.id === selectedValue ? "selected" : ""}>${escapeHtml(
            `${getTeacherDisplayName(record)} · ${record.sucursal || "-"} · ${toTeacherFacingLabel(getTeacherSpecialtyDisplay(record))}${record.source === "legacy" ? " · Legado" : ""}`
          )}</option>`
      )
    )
    .join("");
}

function populateTeacherConfigStaffOptions() {
  const visibleStaff = getEligibleTeacherStaffRecords();
  const previousValue = teacherStaffId.value;
  teacherStaffId.innerHTML = buildTeacherStaffOptions(
    visibleStaff,
    visibleStaff.some((record) => record.id === previousValue) ? previousValue : ""
  );
}

function populateTeacherSelects() {
  const visibleTeachers = getSelectableTeacherProfiles({ includeInactive: true });
  const attendanceBranchValue = teacherAttendanceBranch.value;
  const filteredForAttendance = visibleTeachers.filter(
    (record) => matchesOperationalSystemBranch(record.sucursal, attendanceBranchValue)
  );
  const summaryBranchValue = teacherSummaryBranchFilter.value;
  const filteredForSummary = visibleTeachers.filter(
    (record) => matchesOperationalSystemBranch(record.sucursal, summaryBranchValue)
  );

  const previousAttendanceTeacher = teacherAttendanceTeacherId.value;
  teacherAttendanceTeacherId.innerHTML = buildTeacherSelectOptions(
    filteredForAttendance,
    filteredForAttendance.some((record) => record.id === previousAttendanceTeacher) ? previousAttendanceTeacher : "",
    "Selecciona una opcion"
  );

  const previousSummaryTeacher = teacherSummaryTeacherFilter.value;
  teacherSummaryTeacherFilter.innerHTML = buildTeacherSelectOptions(
    filteredForSummary,
    filteredForSummary.some((record) => record.id === previousSummaryTeacher) ? previousSummaryTeacher : "",
    "Todas"
  );
}

function populateTeacherPaymentSelects() {
  if (!teacherPaymentTeacherId || !teacherPaymentBranch) {
    return;
  }

  const visibleTeachers = getSelectableTeacherProfiles({ includeInactive: true });
  const paymentBranchValue = teacherPaymentBranch.value;
  const filteredForPayments = visibleTeachers.filter(
    (record) => !paymentBranchValue || record.sucursal === paymentBranchValue
  );
  const previousPaymentTeacher = teacherPaymentTeacherId.value;

  teacherPaymentTeacherId.innerHTML = buildTeacherSelectOptions(
    filteredForPayments,
    filteredForPayments.some((record) => record.id === previousPaymentTeacher) ? previousPaymentTeacher : "",
    "Selecciona una opcion"
  );
}

function getTeacherPeriodRange(monthValue, fortnight) {
  if (!monthValue || !fortnight) {
    return { from: "", to: "" };
  }

  const [year, month] = String(monthValue).split("-").map(Number);
  if (!year || !month) {
    return { from: "", to: "" };
  }

  const lastDay = new Date(year, month, 0).getDate();
  if (String(fortnight) === "1") {
    return {
      from: `${monthValue}-01`,
      to: `${monthValue}-15`,
    };
  }

  return {
    from: `${monthValue}-16`,
    to: `${monthValue}-${String(lastDay).padStart(2, "0")}`,
  };
}

function buildTeacherPaymentPeriodLabel(monthValue, fortnight) {
  const range = getTeacherPeriodRange(monthValue, fortnight);
  if (!range.from || !range.to) {
    return "";
  }

  const monthLabel = new Date(`${range.from}T12:00:00`).toLocaleDateString("es-MX", {
    month: "long",
    year: "numeric",
  });

  return String(fortnight) === "1"
    ? `${monthLabel} · 1 al 15`
    : `${monthLabel} · 16 al ${range.to.slice(-2)}`;
}

function getTeacherFormData() {
  const formData = new FormData(teacherForm);
  const selectedStaffId = String(formData.get("staffId") || "").trim();
  const selectedStaff = staffRecords.find((record) => record.id === selectedStaffId);
  const existingRecord = selectedStaff ? getTeacherConfigForStaffRecord(selectedStaff) : null;

  if (!selectedStaff) {
    return null;
  }

  return {
    id: selectedStaff.id,
    staffId: selectedStaff.id,
    linkedUserId: selectedStaff.linkedUserId || __veneziaGet(existingRecord, "linkedUserId") || "",
    especialidad:
      normalizeTeacherSpecialty(formData.get("especialidad")) ||
      getDefaultTeacherSpecialtyFromPosition(selectedStaff.puesto),
    coberturaEspecialidad: normalizeTeacherCoverageSpecialty(formData.get("coberturaEspecialidad")),
    tipoPago: normalizeTeacherPaymentType(formData.get("tipoPago")),
    estadoDocente: normalizeTeacherOperationalStatus(formData.get("estadoDocente")),
    configuracionOperativa: String(formData.get("configuracionOperativa") || "").trim(),
    createdAt: __veneziaGet(existingRecord, "createdAt") || new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    legacyNombreCompleto: "",
    legacySucursal: "",
    legacyUsuario: "",
    legacyPuesto: "",
  };
}

function getTeacherAttendanceFormData() {
  const formData = new FormData(teacherAttendanceForm);
  const selectedTeacher = getTeacherProfileById(String(formData.get("maestraId") || "").trim());
  const existingId = document.getElementById("teacherAttendanceId").value;
  const existingRecord = teacherAttendanceRecords.find((record) => record.id === existingId);
  const existingLogicalRecord = teacherAttendanceRecords.find(
    (record) =>
      record.teacherId === String(formData.get("maestraId") || "").trim() &&
      record.fecha === String(formData.get("fecha") || "").trim()
  );
  const allowedBranch = getAllowedBranch();

  return {
    id: __veneziaGet(existingLogicalRecord, "id") || __veneziaGet(existingRecord, "id") || existingId || createMiVeneziaCompatibleId(),
    teacherId: __veneziaGet(selectedTeacher, "id") || "",
    teacherName: __veneziaGet(selectedTeacher, "nombreCompleto") || "",
    fecha: String(formData.get("fecha") || "").trim(),
    sucursal: allowedBranch || __veneziaGet(selectedTeacher, "sucursal") || String(formData.get("sucursal") || "").trim(),
    especialidad: getTeacherOperationalSpecialty(selectedTeacher) || normalizeTeacherSpecialty(formData.get("especialidad")),
    turno: normalizeTeacherShift(formData.get("turno")),
    estatus: normalizeTeacherAttendanceStatus(formData.get("estatus")),
    observacion: String(formData.get("observacion") || "").trim(),
    recordedBy: __veneziaGet(getCurrentInternalUser(), "id") || "",
    createdAt: __veneziaGet(existingLogicalRecord, "createdAt") || __veneziaGet(existingRecord, "createdAt") || new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  };
}

function getTeacherPaymentFormData() {
  if (!teacherPaymentForm) {
    return null;
  }

  const formData = new FormData(teacherPaymentForm);
  const teacherId = String(formData.get("maestraId") || "").trim();
  const selectedTeacher = getTeacherProfileById(teacherId);
  const existingId = document.getElementById("teacherPaymentId").value;
  const existingRecord = teacherPaymentRecords.find((record) => record.id === existingId);
  const allowedBranch = getAllowedBranch();
  const periodMonth = String(formData.get("periodoMes") || "").trim();
  const fortnight = String(formData.get("quincena") || "").trim();
  const periodRange = getTeacherPeriodRange(periodMonth, fortnight);

  return {
    id: __veneziaGet(existingRecord, "id") || existingId || createMiVeneziaCompatibleId(),
    teacherId: __veneziaGet(selectedTeacher, "id") || teacherId,
    teacherName: __veneziaGet(selectedTeacher, "nombreCompleto") || __veneziaGet(existingRecord, "teacherName") || "",
    sucursal: allowedBranch || __veneziaGet(selectedTeacher, "sucursal") || String(formData.get("sucursal") || "").trim(),
    especialidadOperativa:
      normalizeTeacherSpecialty(formData.get("especialidadOperativa")) ||
      getTeacherOperationalSpecialty(selectedTeacher) ||
      __veneziaGet(existingRecord, "especialidadOperativa") ||
      "",
    turno: normalizeTeacherShift(formData.get("turno")) || __veneziaGet(existingRecord, "turno") || "",
    fechaPago: String(formData.get("fechaPago") || "").trim(),
    periodMonth,
    fortnight,
    periodLabel: buildTeacherPaymentPeriodLabel(periodMonth, fortnight),
    periodFrom: periodRange.from,
    periodTo: periodRange.to,
    montoPagado: Number(formData.get("montoPagado") || 0),
    metodoPago: String(formData.get("metodoPago") || "").trim(),
    nota: String(formData.get("nota") || "").trim(),
    recordedBy: __veneziaGet(getCurrentInternalUser(), "id") || "",
    createdAt: __veneziaGet(existingRecord, "createdAt") || new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  };
}

async function saveTeacherRecord(record) {
  const matchedStaff = staffRecords.find((item) => item.id === record.staffId || item.id === record.id) || null;
  const existingRecord =
    (matchedStaff ? getTeacherConfigForStaffRecord(matchedStaff) : null) ||
    getTeacherConfigByStaffId(record.staffId || record.id) ||
    getTeacherConfigById(record.id);
  const normalizedName = normalizeInternalLookupValue(
    record.legacyNombreCompleto || record.nombreCompleto || record.nombre || record.teacherName
  );
  const normalizedBranch = normalizeInternalLookupValue(record.legacySucursal || record.sucursal);

  const nextRecord = {
    ...existingRecord,
    ...record,
    id: __veneziaGet(matchedStaff, "id") || record.staffId || record.id || __veneziaGet(existingRecord, "id") || createMiVeneziaCompatibleId(),
    staffId: __veneziaGet(matchedStaff, "id") || record.staffId || record.id || __veneziaGet(existingRecord, "staffId") || "",
    linkedUserId: record.linkedUserId || __veneziaGet(existingRecord, "linkedUserId") || __veneziaGet(matchedStaff, "linkedUserId") || "",
    estadoDocente: normalizeTeacherOperationalStatus(record.estadoDocente || __veneziaGet(existingRecord, "estadoDocente") || "Activo"),
    createdAt: __veneziaGet(existingRecord, "createdAt") || record.createdAt || new Date().toISOString(),
    updatedAt: record.updatedAt || new Date().toISOString(),
  };

  teacherRecords = teacherRecords.filter(
    (item) =>
      item.id !== nextRecord.id &&
      item.staffId !== nextRecord.staffId &&
      !(nextRecord.linkedUserId && item.linkedUserId === nextRecord.linkedUserId) &&
      !(
        normalizedName &&
        normalizeInternalLookupValue(
          item.legacyNombreCompleto || item.nombreCompleto || item.nombre || item.teacherName
        ) === normalizedName &&
        (!normalizedBranch ||
          !normalizeInternalLookupValue(item.legacySucursal || item.sucursal) ||
          normalizeInternalLookupValue(item.legacySucursal || item.sucursal) === normalizedBranch)
      )
  );
  teacherRecords.unshift(nextRecord);
  saveTeachersCollection();
  return {
    record: nextRecord,
    synced: true,
  };
}

function saveTeacherAttendanceRecord(record) {
  const teacherProfile = getTeacherProfileById(record.teacherId);
  const nextRecord = {
    ...record,
    teacherName: __veneziaGet(teacherProfile, "nombreCompleto") || record.teacherName || "",
    sucursal: __veneziaGet(teacherProfile, "sucursal") || record.sucursal || "",
    especialidad: normalizeTeacherSpecialty(__veneziaGet(teacherProfile, "especialidad") || record.especialidad),
    turno: normalizeTeacherShift(record.turno),
    estatus: normalizeTeacherAttendanceStatus(record.estatus),
  };

  teacherAttendanceRecords = teacherAttendanceRecords.filter(
    (item) =>
      item.id !== nextRecord.id &&
      !(
        item.teacherId === nextRecord.teacherId &&
        item.fecha === nextRecord.fecha
      )
  );
  teacherAttendanceRecords.unshift(nextRecord);
  saveTeacherAttendanceCollection();
  return nextRecord;
}

function saveTeacherPaymentRecord(record) {
  const teacherProfile = getTeacherProfileById(record.teacherId);
  const nextRecord = {
    ...record,
    teacherName: __veneziaGet(teacherProfile, "nombreCompleto") || record.teacherName || "",
    sucursal: __veneziaGet(teacherProfile, "sucursal") || record.sucursal || "",
    especialidadOperativa:
      normalizeTeacherSpecialty(record.especialidadOperativa) ||
      getTeacherOperationalSpecialty(teacherProfile) ||
      "",
    turno: normalizeTeacherShift(record.turno),
  };

  teacherPaymentRecords = teacherPaymentRecords.filter((item) => item.id !== nextRecord.id);
  teacherPaymentRecords.unshift(nextRecord);
  saveTeacherPaymentsCollection();
  return nextRecord;
}

function getLatestTeacherObservation(records = []) {
  return __veneziaGet((
    [...records]
      .sort((left, right) =>
        String(right.updatedAt || right.createdAt || "").localeCompare(String(left.updatedAt || left.createdAt || ""))
      )
      .find((record) => String(record.observacion || "").trim()), "observacion") || ""
  );
}

function consolidateTeacherAttendanceGroup(records = []) {
  if (records.length === 0) {
    return null;
  }

  const latestRecord = [...records].sort((left, right) =>
    String(right.updatedAt || right.createdAt || "").localeCompare(String(left.updatedAt || left.createdAt || ""))
  )[0];
  const teacher = getTeacherProfileById(latestRecord.teacherId);
  const specialty = normalizeTeacherSpecialty(
    latestRecord.especialidad || __veneziaGet(teacher, "especialidad") || __veneziaGet(records.find((record) => record.especialidad), "especialidad")
  );
  const attendedRecords = records.filter(
    (record) => normalizeTeacherAttendanceStatus(record.estatus) === "Asistió"
  );
  let status = "Falta";

  if (attendedRecords.length > 0) {
    status = "Asistió";
  } else if (records.some((record) => normalizeTeacherAttendanceStatus(record.estatus) === "Permiso")) {
    status = "Permiso";
  }

  const shift = resolveTeacherShiftForPayroll(
    specialty,
    (attendedRecords.length > 0 ? attendedRecords : records).map((record) => record.turno)
  );
  const estimatedPay = getTeacherEstimatedPay(specialty, shift, status);

  return {
    id: getTeacherAttendanceLogicalKey(latestRecord),
    rawIds: records.map((record) => record.id),
    duplicateCount: records.length,
    teacherId: latestRecord.teacherId || "",
    teacherName: latestRecord.teacherName || getTeacherDisplayName(teacher),
    fecha: latestRecord.fecha || "",
    sucursal: latestRecord.sucursal || __veneziaGet(teacher, "sucursal") || "",
    especialidad: specialty,
    turno: shift,
    estatus: status,
    observacion: getLatestTeacherObservation(records),
    estimatedPay,
  };
}

function getConsolidatedTeacherAttendanceEntries(sourceRecords = teacherAttendanceRecords) {
  const groupedRecords = sourceRecords.reduce((accumulator, record) => {
    const teacherId = record.teacherId || "";
    const fecha = record.fecha || "";
    if (!teacherId || !fecha) {
      return accumulator;
    }
    const key = `${teacherId}::${fecha}`;
    if (!accumulator.has(key)) {
      accumulator.set(key, []);
    }
    accumulator.get(key).push(record);
    return accumulator;
  }, new Map());

  return Array.from(groupedRecords.values())
    .map((records) => consolidateTeacherAttendanceGroup(records))
    .filter(Boolean)
    .sort((left, right) => {
      const dateCompare = String(right.fecha || "").localeCompare(String(left.fecha || ""));
      if (dateCompare !== 0) {
        return dateCompare;
      }
      return String(left.teacherName || "").localeCompare(String(right.teacherName || ""), "es-MX");
    });
}

function getTeacherSummaryDefaultRange(monthValue = "") {
  const selectedMonthValue = monthValue || teacherSummaryMonthFilter.value || getCurrentMonthValue();
  if (!selectedMonthValue) {
    return { from: "", to: "" };
  }

  const [year, month] = selectedMonthValue.split("-");
  const lastDay = new Date(Number(year), Number(month), 0).getDate();
  const currentDate = getCurrentMexicoDateValue();
  const currentMonth = currentDate.slice(0, 7);

  return {
    from: `${selectedMonthValue}-01`,
    to: selectedMonthValue === currentMonth ? currentDate : `${selectedMonthValue}-${String(lastDay).padStart(2, "0")}`,
  };
}

function syncTeacherSummaryDateRangeFromMonth({ force = false } = {}) {
  if (!teacherSummaryDateFromFilter || !teacherSummaryDateToFilter) {
    return;
  }

  const defaultRange = getTeacherSummaryDefaultRange();
  const alreadyInitialized = teacherSummaryDateFromFilter.dataset.initialized === "true";
  if (force || (!alreadyInitialized && !teacherSummaryDateFromFilter.value && !teacherSummaryDateToFilter.value)) {
    teacherSummaryDateFromFilter.value = defaultRange.from;
    teacherSummaryDateToFilter.value = defaultRange.to;
    teacherSummaryDateFromFilter.dataset.initialized = "true";
    teacherSummaryDateToFilter.dataset.initialized = "true";
  }
}

function getTeacherSummaryRange() {
  const dateFrom = __veneziaGet(teacherSummaryDateFromFilter, "value") || "";
  const dateTo = __veneziaGet(teacherSummaryDateToFilter, "value") || "";

  if (!dateFrom || !dateTo) {
    return {
      from: dateFrom,
      to: dateTo,
      error: "Selecciona fecha de inicio y fecha final para calcular la nómina.",
    };
  }

  if (dateTo < dateFrom) {
    return {
      from: dateFrom,
      to: dateTo,
      error: "La fecha final no puede ser menor que la fecha de inicio.",
    };
  }

  return {
    from: dateFrom,
    to: dateTo,
    error: "",
  };
}

function isTeacherDateWithinRange(dateValue, range) {
  if (!dateValue) {
    return false;
  }
  if (range.from && dateValue < range.from) {
    return false;
  }
  if (range.to && dateValue > range.to) {
    return false;
  }
  return true;
}

function getFilteredTeacherSummaryEntries() {
  const range = getTeacherSummaryRange();
  if (range.error) {
    return [];
  }
  return getConsolidatedTeacherAttendanceEntries().filter((entry) => {
    if (!matchesCurrentBranch(entry.sucursal)) {
      return false;
    }
    if (!matchesOperationalSystemBranch(entry.sucursal, teacherSummaryBranchFilter.value)) {
      return false;
    }
    if (teacherSummaryTeacherFilter.value && entry.teacherId !== teacherSummaryTeacherFilter.value) {
      return false;
    }
    return isTeacherDateWithinRange(entry.fecha, range);
  });
}

function doesTeacherPaymentMatchRange(record, range) {
  const paymentRange = {
    from: String(record.periodFrom || "").trim(),
    to: String(record.periodTo || "").trim(),
  };

  if (!range.from && !range.to) {
    return true;
  }

  if (!paymentRange.from || !paymentRange.to) {
    return false;
  }

  const effectiveFrom = range.from || paymentRange.from;
  const effectiveTo = range.to || paymentRange.to;
  return paymentRange.from <= effectiveTo && paymentRange.to >= effectiveFrom;
}

function getFilteredTeacherPaymentRecords() {
  const range = getTeacherSummaryRange();
  if (range.error) {
    return [];
  }
  return teacherPaymentRecords
    .filter((record) => matchesCurrentBranch(record.sucursal))
    .filter((record) => matchesOperationalSystemBranch(record.sucursal, teacherSummaryBranchFilter.value))
    .filter((record) => !teacherSummaryTeacherFilter.value || record.teacherId === teacherSummaryTeacherFilter.value)
    .filter((record) => doesTeacherPaymentMatchRange(record, range))
    .sort((left, right) => {
      const dateCompare = String(right.fechaPago || "").localeCompare(String(left.fechaPago || ""));
      if (dateCompare !== 0) {
        return dateCompare;
      }
      return String(left.teacherName || "").localeCompare(String(right.teacherName || ""), "es-MX");
    });
}

function getTeacherPaymentTotalsByTeacherId(records = getFilteredTeacherPaymentRecords()) {
  return records.reduce((accumulator, record) => {
    const teacherKey = record.teacherId || "";
    if (!teacherKey) {
      return accumulator;
    }

    accumulator.set(teacherKey, (accumulator.get(teacherKey) || 0) + Number(record.montoPagado || 0));
    return accumulator;
  }, new Map());
}

function getTeacherSummaryRows() {
  const summaryMap = getFilteredTeacherSummaryEntries().reduce((accumulator, entry) => {
    const key = entry.teacherId || entry.teacherName;
    if (!accumulator.has(key)) {
      accumulator.set(key, {
        teacherId: entry.teacherId,
        teacherName: entry.teacherName,
        sucursal: entry.sucursal,
        especialidad: entry.especialidad,
        diasLaborados: 0,
        turnosCubiertos: 0,
        turnosMatutinos: 0,
        turnosVespertinos: 0,
        turnosAmbos: 0,
        turnosSinMontoAutomatico: 0,
        totalEstimado: 0,
      });
    }

    const row = accumulator.get(key);
    row.sucursal = row.sucursal || entry.sucursal;
    row.especialidad = row.especialidad || entry.especialidad;

    if (entry.estatus === "Asistió") {
      row.diasLaborados += 1;
      row.turnosCubiertos += getTeacherCoveredTurnUnits(entry.turno);
      if (entry.turno === "Matutino") row.turnosMatutinos += 1;
      if (entry.turno === "Vespertino") row.turnosVespertinos += 1;
      if (entry.turno === "Ambos") row.turnosAmbos += 1;
      if (Number(entry.estimatedPay || 0) === 0) {
        row.turnosSinMontoAutomatico += getTeacherCoveredTurnUnits(entry.turno);
      }
      row.totalEstimado += entry.estimatedPay;
    }

    return accumulator;
  }, new Map());

  return Array.from(summaryMap.values()).sort((left, right) => {
    const payCompare = right.totalEstimado - left.totalEstimado;
    if (payCompare !== 0) {
      return payCompare;
    }
    return String(left.teacherName || "").localeCompare(String(right.teacherName || ""), "es-MX");
  });
}

function updateTeacherAttendanceHelper() {
  const teacherId = teacherAttendanceTeacherId.value;
  const dateValue = teacherAttendanceDate.value;

  if (!teacherId || !dateValue) {
    teacherAttendanceHelper.textContent =
      "Sólo aparecen docentes configuradas desde Personal. Si ya existe una fecha, el registro se actualiza.";
    return;
  }

  const duplicates = teacherAttendanceRecords.filter(
    (record) => record.teacherId === teacherId && record.fecha === dateValue
  );

  if (duplicates.length > 1) {
    teacherAttendanceHelper.textContent =
      "Se detectaron registros viejos duplicados para esa fecha. Al guardar se consolidarán en un solo registro seguro.";
    return;
  }

  if (duplicates.length === 1) {
    teacherAttendanceHelper.textContent =
      "Ya existe una asistencia para esa maestra y fecha. Guardar actualizará el registro existente.";
    return;
  }

  teacherAttendanceHelper.textContent =
    "Si ya existe un registro para la misma maestra y fecha, se actualizará el registro existente.";
}

function syncTeacherConfigFields() {
  const selectedStaff = staffRecords.find((record) => record.id === teacherStaffId.value);
  const existingConfig = selectedStaff ? getTeacherConfigForStaffRecord(selectedStaff) : null;

  if (!selectedStaff) {
    document.getElementById("teacherId").value = "";
    document.getElementById("teacherLinkedUserId").value = "";
    document.getElementById("teacherFullName").value = "";
    teacherPosition.value = "";
    document.getElementById("teacherBranch").value = getAllowedBranch() || "";
    document.getElementById("teacherUsername").value = "";
    document.getElementById("teacherSpecialty").value = "";
    teacherCoverageSpecialty.value = "";
    document.getElementById("teacherPaymentType").value = TEACHER_PAYMENT_TYPE;
    teacherOperationalStatus.value = "Activo";
    document.getElementById("teacherOperationalNotes").value = "";
    teacherSubmitButton.textContent = "Guardar configuración";
    teacherConfigHelper.textContent =
      "La identidad base se administra desde Personal. Aquí sólo configuras datos docentes y operativos.";
    return;
  }

  document.getElementById("teacherId").value = __veneziaGet(existingConfig, "id") || "";
  document.getElementById("teacherLinkedUserId").value = selectedStaff.linkedUserId || __veneziaGet(existingConfig, "linkedUserId") || "";
  document.getElementById("teacherFullName").value = selectedStaff.nombre || "";
  teacherPosition.value = toTeacherFacingLabel(selectedStaff.puesto) || "";
  document.getElementById("teacherBranch").value = selectedStaff.sucursal || "";
  document.getElementById("teacherUsername").value = getTeacherStaffAccessUsername(selectedStaff);
  document.getElementById("teacherSpecialty").value =
    normalizeTeacherSpecialty(__veneziaGet(existingConfig, "especialidad")) ||
    getDefaultTeacherSpecialtyFromPosition(selectedStaff.puesto) ||
    "";
  teacherCoverageSpecialty.value = normalizeTeacherCoverageSpecialty(__veneziaGet(existingConfig, "coberturaEspecialidad")) || "";
  document.getElementById("teacherPaymentType").value = TEACHER_PAYMENT_TYPE;
  teacherOperationalStatus.value = normalizeTeacherOperationalStatus(
    __veneziaGet(existingConfig, "estadoDocente") || selectedStaff.estado || "Activo"
  );
  document.getElementById("teacherOperationalNotes").value = __veneziaGet(existingConfig, "configuracionOperativa") || "";
  teacherSubmitButton.textContent = existingConfig ? "Actualizar configuración" : "Guardar configuración";
  teacherConfigHelper.textContent = existingConfig
    ? "Esta docente ya está enlazada con Personal. Aquí sólo ajustas especialidad, estatus y operación."
    : "Se creará sólo la configuración docente. Nombre, sucursal y acceso interno seguirán viniendo desde Personal.";
}

function syncTeacherAttendanceFields() {
  const selectedTeacher = getTeacherProfileById(teacherAttendanceTeacherId.value);
  const allowedBranch = getAllowedBranch();

  if (selectedTeacher) {
    teacherAttendanceBranch.value = allowedBranch || selectedTeacher.sucursal || teacherAttendanceBranch.value;
    teacherAttendanceSpecialty.value = getTeacherOperationalSpecialty(selectedTeacher) || "";
  } else {
    teacherAttendanceSpecialty.value = "";
  }

  updateTeacherAttendanceHelper();
}

function syncTeacherPaymentFields() {
  if (
    !teacherPaymentTeacherId ||
    !teacherPaymentBranch ||
    !teacherPaymentMonth ||
    !teacherPaymentFortnight ||
    !teacherPaymentSpecialty ||
    !teacherPaymentShift
  ) {
    return;
  }

  const selectedTeacher = getTeacherProfileById(teacherPaymentTeacherId.value);
  const allowedBranch = getAllowedBranch();
  const operationalSpecialty = getTeacherOperationalSpecialty(selectedTeacher);

  if (selectedTeacher) {
    teacherPaymentBranch.value = allowedBranch || selectedTeacher.sucursal || teacherPaymentBranch.value;
    if (!teacherPaymentSpecialty.value) {
      teacherPaymentSpecialty.value = operationalSpecialty || "";
    }
  } else if (!teacherPaymentTeacherId.value) {
    teacherPaymentSpecialty.value = "";
    teacherPaymentShift.value = "";
  }

  populateTeacherPaymentSelects();

  const periodLabel = buildTeacherPaymentPeriodLabel(teacherPaymentMonth.value, teacherPaymentFortnight.value);
  const autoAmount = getTeacherAutoPaymentAmountForForm(teacherPaymentSpecialty.value, teacherPaymentShift.value);
  const specialtyLabel = operationalSpecialty || teacherPaymentSpecialty.value || "";
  const autoAmountLabel =
    autoAmount === null
      ? specialtyLabel && normalizeTeacherSpecialty(specialtyLabel) === "Barbería" && normalizeTeacherShift(teacherPaymentShift.value) === "Vespertino"
        ? " En Barbería vespertino no se autocompleta monto; queda editable para captura manual."
        : ""
      : ` Monto sugerido automático: ${formatCurrency(autoAmount)}.`;

  teacherPaymentHelper.textContent = periodLabel
    ? `El pago real quedará ligado al periodo ${periodLabel}. La nómina estimada sigue calculándose aparte con jornadas válidas.${autoAmountLabel}`
    : `Registra aquí pagos reales ya entregados. La nómina estimada se sigue calculando aparte con jornadas y turnos.${autoAmountLabel}`;

  if (teacherPaymentAmountHint) {
    teacherPaymentAmountHint.textContent =
      autoAmount === null &&
      normalizeTeacherSpecialty(teacherPaymentSpecialty.value) === "Barbería" &&
      normalizeTeacherShift(teacherPaymentShift.value) === "Vespertino"
        ? "Barbería vespertino no tiene monto automático. Puedes capturarlo manualmente."
        : "Calculado automáticamente según especialidad y turno. Puedes ajustarlo manualmente si hay una excepción.";
  }
}

function applyTeacherPaymentAutoAmount({ force = false } = {}) {
  if (!teacherPaymentSpecialty || !teacherPaymentShift || !teacherPaymentAmount) {
    return;
  }

  const autoAmount = getTeacherAutoPaymentAmountForForm(teacherPaymentSpecialty.value, teacherPaymentShift.value);

  if (autoAmount === null) {
    if (force) {
      teacherPaymentAmount.value = "";
    }
    return;
  }

  if (force || !String(teacherPaymentAmount.value || "").trim()) {
    teacherPaymentAmount.value = String(autoAmount);
  }
}

function resetTeacherForm() {
  teacherForm.reset();
  document.getElementById("teacherId").value = "";
  document.getElementById("teacherLinkedUserId").value = "";
  teacherCoverageSpecialty.value = "";
  document.getElementById("teacherPaymentType").value = TEACHER_PAYMENT_TYPE;
  teacherOperationalStatus.value = "Activo";
  populateTeacherConfigStaffOptions();
  syncTeacherConfigFields();
  teacherSubmitButton.textContent = "Guardar configuración";
}

function resetTeacherAttendanceForm() {
  const allowedBranch = getAllowedBranch();
  teacherAttendanceForm.reset();
  document.getElementById("teacherAttendanceId").value = "";
  teacherAttendanceDate.value = formatDateForInput(new Date());
  teacherAttendanceBranch.value = allowedBranch || "";
  populateTeacherSelects();
  teacherAttendanceSubmitButton.textContent = "Guardar asistencia";
  syncTeacherAttendanceFields();
}

function resetTeacherPaymentForm() {
  if (!teacherPaymentForm || !teacherPaymentDate || !teacherPaymentMonth || !teacherPaymentFortnight || !teacherPaymentBranch || !teacherPaymentSpecialty || !teacherPaymentShift || !teacherPaymentAmount || !teacherPaymentSubmitButton) {
    return;
  }

  const allowedBranch = getAllowedBranch();
  teacherPaymentForm.reset();
  document.getElementById("teacherPaymentId").value = "";
  teacherPaymentDate.value = formatDateForInput(new Date());
  teacherPaymentMonth.value = teacherSummaryMonthFilter.value || getCurrentMonthValue();
  teacherPaymentFortnight.value = teacherSummaryFortnightFilter.value || "";
  teacherPaymentBranch.value = allowedBranch || "";
  teacherPaymentSpecialty.value = "";
  teacherPaymentShift.value = "";
  teacherPaymentAmount.value = "";
  populateTeacherPaymentSelects();
  teacherPaymentSubmitButton.textContent = "Guardar pago";
  syncTeacherPaymentFields();
}

function renderTeachersTable() {
  const visibleTeachers = getVisibleTeacherRecords();

  teachersTableBody.innerHTML = visibleTeachers
    .map(
      (record) => `
        <tr>
          <td>${escapeHtml(getTeacherDisplayName(record))}</td>
          <td>${escapeHtml(toTeacherFacingLabel(record.puesto) || "-")}</td>
          <td>${escapeHtml(record.sucursal || "-")}</td>
          <td>${escapeHtml(record.usuario || "-")}</td>
          <td>${escapeHtml(toTeacherFacingLabel(record.especialidad) || "-")}</td>
          <td>${escapeHtml(toTeacherFacingLabel(getTeacherCoverageDisplay(record)) || "-")}</td>
          <td>${escapeHtml(record.tipoPago || TEACHER_PAYMENT_TYPE)}</td>
          <td><span class="status-pill">${escapeHtml(record.isConfigured ? record.estadoDocente : "Pendiente")}</span></td>
          <td>
            <div class="actions-cell">
              <button class="table-action action-edit" type="button" data-action="edit-teacher" data-id="${record.id}">${record.isConfigured ? "Editar" : "Configurar"}</button>
            </div>
          </td>
        </tr>
      `
    )
    .join("");

  teachersEmptyState.hidden = visibleTeachers.length > 0;
}

function renderTeacherAttendanceTable() {
  const entries = getConsolidatedTeacherAttendanceEntries().filter((entry) => matchesCurrentBranch(entry.sucursal));

  teacherAttendanceTableBody.innerHTML = entries
    .map(
      (entry) => `
        <tr>
          <td>${escapeHtml(entry.fecha || "-")}</td>
          <td>${escapeHtml(entry.teacherName || "-")}</td>
          <td>${escapeHtml(entry.sucursal || "-")}</td>
          <td>${escapeHtml(toTeacherFacingLabel(entry.especialidad) || "-")}</td>
          <td>${escapeHtml(entry.turno || "-")}</td>
          <td>${escapeHtml(entry.estatus || "-")}${entry.duplicateCount > 1 ? ` <small>(${entry.duplicateCount} registros)</small>` : ""}</td>
          <td>${formatCurrency(entry.estimatedPay || 0)}</td>
          <td>${escapeHtml(entry.observacion || "-")}</td>
          <td>
            <div class="actions-cell">
              <button class="table-action action-edit" type="button" data-action="edit-teacher-attendance" data-teacher-id="${entry.teacherId}" data-date="${entry.fecha}">Editar</button>
            </div>
          </td>
        </tr>
      `
    )
    .join("");

  teacherAttendanceEmptyState.hidden = entries.length > 0;
}

function renderTeacherPaymentsTable() {
  if (!teacherPaymentsTableBody || !teacherPaymentsEmptyState) {
    return;
  }

  const paymentRows = getFilteredTeacherPaymentRecords();

  teacherPaymentsTableBody.innerHTML = paymentRows
    .map(
      (record) => `
        <tr>
          <td>${escapeHtml(formatDisplayDate(record.fechaPago) || "-")}</td>
          <td>${escapeHtml(record.teacherName || "-")}</td>
          <td>${escapeHtml(record.sucursal || "-")}</td>
          <td>${escapeHtml(record.periodLabel || "-")}</td>
          <td>${formatCurrency(record.montoPagado || 0)}</td>
          <td>${escapeHtml(record.metodoPago || "-")}</td>
          <td>${escapeHtml(record.nota || "-")}</td>
          <td>
            <div class="actions-cell">
              <button class="table-action action-edit" type="button" data-action="edit-teacher-payment" data-id="${record.id}">Editar</button>
            </div>
          </td>
        </tr>
      `
    )
    .join("");

  teacherPaymentsEmptyState.hidden = paymentRows.length > 0;
}

function renderTeacherSummaryTable() {
  const range = getTeacherSummaryRange();
  if (range.error) {
    teacherSummaryTableBody.innerHTML = "";
    teacherSummaryEmptyState.textContent = range.error;
    teacherSummaryEmptyState.hidden = false;
    return;
  }

  const summaryRows = getTeacherSummaryRows();

  teacherSummaryTableBody.innerHTML = summaryRows
    .map(
      (row) => `
        <tr>
          <td>${escapeHtml(row.teacherName || "-")}</td>
          <td>${escapeHtml(row.sucursal || "-")}</td>
          <td>${escapeHtml(toTeacherFacingLabel(row.especialidad) || "-")}</td>
          <td>${escapeHtml(String(row.diasLaborados))}</td>
          <td>${escapeHtml(String(row.turnosCubiertos))}</td>
          <td>${escapeHtml(
            `Mat ${row.turnosMatutinos} · Ves ${row.turnosVespertinos} · Ambos ${row.turnosAmbos}${
              row.turnosSinMontoAutomatico ? ` · Sin auto ${row.turnosSinMontoAutomatico}` : ""
            }`
          )}</td>
          <td>${formatCurrency(row.totalEstimado || 0)}</td>
        </tr>
      `
    )
    .join("");

  teacherSummaryEmptyState.textContent = "No hay jornadas válidas para los filtros seleccionados.";
  teacherSummaryEmptyState.hidden = summaryRows.length > 0;
}

function updateTeacherModuleStats() {
  return;
}

function renderTeachersModule() {
  const canViewRestrictedTeacherPanels = canViewTeacherHistoryAndSummary();
  normalizeTeacherDataAgainstStaff();
  populateTeacherConfigStaffOptions();
  populateTeacherSelects();
  syncTeacherConfigFields();
  syncTeacherAttendanceFields();
  syncTeacherSummaryDateRangeFromMonth();
  if (teacherPaymentForm) {
    populateTeacherPaymentSelects();
    syncTeacherPaymentFields();
  }
  if (teacherAttendanceHistoryPanel) {
    teacherAttendanceHistoryPanel.hidden = !canViewRestrictedTeacherPanels;
  }
  if (teacherPaymentsHistoryPanel) {
    teacherPaymentsHistoryPanel.hidden = !canViewRestrictedTeacherPanels;
  }
  if (teacherQuincenalSummaryPanel) {
    teacherQuincenalSummaryPanel.hidden = !canViewRestrictedTeacherPanels;
  }
  renderTeachersTable();
  if (canViewRestrictedTeacherPanels) {
    renderTeacherAttendanceTable();
    renderTeacherSummaryTable();
    if (teacherPaymentsHistoryPanel) {
      renderTeacherPaymentsTable();
    }
  } else {
    teacherAttendanceTableBody.innerHTML = "";
    teacherSummaryTableBody.innerHTML = "";
    teacherAttendanceEmptyState.hidden = false;
    teacherSummaryEmptyState.hidden = false;
    if (teacherPaymentsTableBody) {
      teacherPaymentsTableBody.innerHTML = "";
    }
    if (teacherPaymentsEmptyState) {
      teacherPaymentsEmptyState.hidden = false;
    }
    updateTeacherModuleStats();
  }
}

function editTeacherRecord(id) {
  const record = getTeacherProfileById(id);
  if (!record) {
    return;
  }

  teacherStaffId.value = record.staffId || record.id;
  syncTeacherConfigFields();
  document.getElementById("teacherSpecialty").value = record.especialidad || "";
  teacherCoverageSpecialty.value = getTeacherCoverageDisplay(record) || "";
  document.getElementById("teacherPaymentType").value = record.tipoPago || TEACHER_PAYMENT_TYPE;
  teacherOperationalStatus.value = normalizeTeacherOperationalStatus(record.estadoDocente);
  document.getElementById("teacherOperationalNotes").value = record.configuracionOperativa || "";
  teacherSubmitButton.textContent = "Actualizar configuración";
  setActiveModule("maestras");
  scrollWindowToTopCompat();
}

function editTeacherAttendanceRecord(teacherId, dateValue) {
  const entry = getConsolidatedTeacherAttendanceEntries().find(
    (record) => record.teacherId === teacherId && record.fecha === dateValue
  );

  if (!entry) {
    return;
  }

  document.getElementById("teacherAttendanceId").value = entry.rawIds[0] || "";
  teacherAttendanceDate.value = entry.fecha || "";
  teacherAttendanceBranch.value = entry.sucursal || "";
  populateTeacherSelects();
  teacherAttendanceTeacherId.value = entry.teacherId || "";
  teacherAttendanceSpecialty.value = entry.especialidad || "";
  teacherAttendanceShift.value = entry.turno || "";
  teacherAttendanceStatus.value = entry.estatus || "";
  document.getElementById("teacherAttendanceObservation").value = entry.observacion || "";
  teacherAttendanceSubmitButton.textContent = "Actualizar asistencia";
  updateTeacherAttendanceHelper();
  setActiveModule("maestras");
  scrollWindowToTopCompat();
}

function editTeacherPaymentRecord(paymentId) {
  if (!teacherPaymentForm || !teacherPaymentBranch || !teacherPaymentTeacherId || !teacherPaymentDate || !teacherPaymentMonth || !teacherPaymentFortnight || !teacherPaymentSpecialty || !teacherPaymentShift || !teacherPaymentSubmitButton) {
    return;
  }

  const record = teacherPaymentRecords.find((item) => item.id === paymentId);
  if (!record) {
    return;
  }

  document.getElementById("teacherPaymentId").value = record.id;
  teacherPaymentBranch.value = record.sucursal || "";
  populateTeacherPaymentSelects();
  teacherPaymentTeacherId.value = record.teacherId || "";
  teacherPaymentDate.value = record.fechaPago || "";
  teacherPaymentMonth.value = record.periodMonth || "";
  teacherPaymentFortnight.value = record.fortnight || "";
  teacherPaymentSpecialty.value = normalizeTeacherSpecialty(record.especialidadOperativa) || "";
  teacherPaymentShift.value = normalizeTeacherShift(record.turno) || "";
  document.getElementById("teacherPaymentAmount").value = record.montoPagado || "";
  document.getElementById("teacherPaymentMethod").value = record.metodoPago || "";
  document.getElementById("teacherPaymentNote").value = record.nota || "";
  teacherPaymentSubmitButton.textContent = "Actualizar pago";
  syncTeacherPaymentFields();
  setActiveModule("maestras");
  scrollWindowToTopCompat();
}

function getCurrentMonthValue() {
  const today = new Date();
  return `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, "0")}`;
}

function formatDateForInput(date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

function parseLocalDateKey(dateKey) {
  const match = String(dateKey || "").trim().match(/^(\d{4})-(\d{2})-(\d{2})$/);
  if (!match) {
    return null;
  }

  const year = Number(match[1]);
  const month = Number(match[2]);
  const day = Number(match[3]);
  const date = new Date(year, month - 1, day);

  if (
    date.getFullYear() !== year ||
    date.getMonth() !== month - 1 ||
    date.getDate() !== day
  ) {
    return null;
  }

  return date;
}

function normalizeLocalDateKey(value) {
  const normalizedValue = String(value || "").trim();
  const localDate = parseLocalDateKey(normalizedValue);
  if (localDate) {
    return formatDateForInput(localDate);
  }

  const slicedLocalDate = parseLocalDateKey(normalizedValue.slice(0, 10));
  return slicedLocalDate ? formatDateForInput(slicedLocalDate) : "";
}

function getCurrentMexicoDateValue(date = new Date()) {
  try {
    const parts = new Intl.DateTimeFormat("en-US", {
      timeZone: "America/Mexico_City",
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
    }).formatToParts(date);
    const byType = Object.fromEntries(parts.map((part) => [part.type, part.value]));
    if (byType.year && byType.month && byType.day) {
      return `${byType.year}-${byType.month}-${byType.day}`;
    }
  } catch (error) {
    console.warn("No se pudo calcular la fecha local de Mexico para Balance.", error);
  }

  return formatDateForInput(date);
}

function getCurrentMexicoDateTimeParts(date = new Date()) {
  try {
    const parts = new Intl.DateTimeFormat("en-US", {
      timeZone: "America/Mexico_City",
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
      hourCycle: "h23",
    }).formatToParts(date);
    const byType = Object.fromEntries(parts.map((part) => [part.type, part.value]));
    if (byType.year && byType.month && byType.day && byType.hour && byType.minute) {
      return {
        dateValue: `${byType.year}-${byType.month}-${byType.day}`,
        hour: Number(byType.hour),
        minute: Number(byType.minute),
        second: Number(byType.second || "0"),
      };
    }
  } catch (error) {
    console.warn("No se pudo calcular la hora local de Mexico para el moratorio.", error);
  }
  return {
    dateValue: formatDateForInput(date),
    hour: date.getHours(),
    minute: date.getMinutes(),
    second: date.getSeconds(),
  };
}

// "9am a 1pm" -> 13*60, "9am a 11am" -> 11*60, "12pm a 3pm" -> 15*60.
// Toma la hora FINAL del horario. Devuelve null si no se puede leer.
function getClassEndMinutesFromSchedule(horario) {
  const parts = String(horario || "").split(/\s+a\s+|\s*-\s*|\s+al?\s+/i);
  const endText = parts.length > 1 ? parts[parts.length - 1] : "";
  const match = endText.match(/(\d{1,2})(?::(\d{2}))?\s*(am|pm|a\.\s*m\.|p\.\s*m\.)?/i);
  if (!match) {
    return null;
  }
  let hours = Number(match[1]) % 12;
  const minutes = Number(match[2] || 0);
  const meridiem = String(match[3] || "").toLowerCase().replace(/[^ap]/g, "");
  if (meridiem === "p" || (!meridiem && hours >= 1 && hours <= 8)) {
    hours += 12;
  }
  return hours * 60 + minutes;
}

// Horario que tenía la alumna en una fecha dada (respeta "Cambio de grupo":
// antes del cambio vale el horario anterior, después el nuevo).
function getStudentScheduleOnDate(student, dateValue) {
  const changes = getStudentGroupChanges(student);
  if (!changes.length || !dateValue) {
    return __veneziaGet(student, "horario") || "";
  }
  let schedule = changes[0].previousSchedule;
  changes.forEach((change) => {
    if (change.startDate && dateValue >= change.startDate) {
      schedule = change.schedule;
    }
  });
  return schedule || __veneziaGet(student, "horario") || "";
}

// Minuto del día en que empieza a correr el moratorio para esa alumna en
// esa fecha de pago: cuando termina su clase.
function getLateFeeCutoffMinutes(student, dueDateValue) {
  const endMinutes = student ? getClassEndMinutesFromSchedule(getStudentScheduleOnDate(student, dueDateValue)) : null;
  return endMinutes === null ? LATE_FEE_GRACE_CUTOFF_HOUR * 60 : endMinutes;
}

function getLateFeeAmountForDays(days) {
  return Math.max(0, days) * LATE_FEE_DAILY_AMOUNT;
}

function getLateFeeDaysForDueDate(dueDateValue, now = new Date(), cutoffMinutes = LATE_FEE_GRACE_CUTOFF_HOUR * 60) {
  // "Moratorio": corte a las 12:00pm (hora CDMX) del día de vencimiento. En
  // cuanto se cruza ese corte sin que el pago se refleje, ya cuenta como 1
  // día de atraso ($100); cada 24hrs completas después del corte suma otro
  // día ($100 más), tal como dice el aviso del reglamento en Mi Venezia
  // ("cargo moratorio de $100 diarios hasta cubrir el pago pendiente").
  if (!dueDateValue) {
    return 0;
  }
  const cutoffHour = Math.floor(cutoffMinutes / 60);
  const cutoffMinute = cutoffMinutes % 60;
  const cutoff = new Date(
    `${dueDateValue}T${String(cutoffHour).padStart(2, "0")}:${String(cutoffMinute).padStart(2, "0")}:00`
  );
  if (Number.isNaN(cutoff.getTime())) {
    return 0;
  }
  const nowParts = getCurrentMexicoDateTimeParts(now);
  const nowAsLocal = new Date(
    `${nowParts.dateValue}T${String(nowParts.hour).padStart(2, "0")}:${String(nowParts.minute).padStart(2, "0")}:${String(nowParts.second).padStart(2, "0")}`
  );
  if (Number.isNaN(nowAsLocal.getTime()) || nowAsLocal < cutoff) {
    return 0;
  }
  const diffDays = Math.floor((nowAsLocal.getTime() - cutoff.getTime()) / (24 * 60 * 60 * 1000));
  return diffDays + 1;
}

function getLateFeeAmountForDueDate(dueDateValue, now = new Date(), cutoffMinutes) {
  return getLateFeeAmountForDays(getLateFeeDaysForDueDate(dueDateValue, now, cutoffMinutes));
}

function getProspectDate(prospect) {
  return prospect.fechaContacto || (prospect.createdAt ? prospect.createdAt.slice(0, 10) : "");
}

function normalizeLeadOrigin(value) {
  const normalized = String(value || "").trim().toLowerCase();

  if (!normalized) return "";
  if (normalized === "web") return "Web";
  if (normalized.includes("pagina web") || normalized.includes("página web") || normalized.includes("formulario web")) return "Pagina web";
  if (normalized.includes("whatsapp")) return "WhatsApp";
  if (normalized.includes("asesora")) return "Presencial";
  if (
    normalized.includes("instagram") ||
    normalized.includes("tiktok") ||
    normalized.includes("facebook") ||
    normalized.includes("redes")
  ) {
    return "Redes sociales";
  }
  if (normalized.includes("refer")) return "Referido";
  if (normalized.includes("evento")) return "Evento";
  if (normalized.includes("walk")) return "Walk-in";
  if (normalized.includes("presencial")) return "Presencial";
  return String(value || "").trim();
}

function normalizeLeadChannel(value, origin = "") {
  const normalized = String(value || "").trim().toLowerCase();
  const normalizedOrigin = normalizeLeadOrigin(origin);

  if (!normalized) {
    return normalizedOrigin === "Presencial" || normalizedOrigin === "Walk-in" ? "Presencial" : "";
  }

  if (normalized.includes("whatsapp")) return "WhatsApp";
  if (normalized === "facebook messenger" || normalized === "instagram dm") return "Redes sociales";
  if (normalized.includes("formulario web") || normalized === "web") return "";
  if (
    normalized.includes("instagram") ||
    normalized.includes("tiktok") ||
    normalized.includes("facebook") ||
    normalized.includes("redes")
  ) {
    return "Redes sociales";
  }
  if (normalized === "llamada") return "Llamada";
  if (normalized === "presencial") return "Presencial";
  if (normalized.includes("walk")) return "Presencial";
  return ["WhatsApp", "Presencial", "Llamada", "Redes sociales"].includes(String(value || "").trim())
    ? String(value || "").trim()
    : "";
}

function normalizeProspectState(value, options = {}) {
  const { preserveOperationalState = true } = options;
  const normalized = String(value || "").trim().toLowerCase();

  if (!normalized) return "";
  if (normalized === "prospecto nuevo" || normalized === "nuevo" || normalized === "nuevo prospecto") return "Prospecto nuevo";
  if (normalized === "seguimiento" || normalized === "interesado" || normalized === "inscripción web pendiente") return "Seguimiento";
  if (normalized === "cita agendada") return "Cita agendada";
  if (normalized === "inscrita") return "Inscrita";
  if (normalized === "alta completada") return preserveOperationalState ? "Alta completada" : "Inscrita";
  if (normalized === "no interesado") return "Seguimiento";
  return String(value || "").trim();
}

function normalizeTemperatureValue(value) {
  const normalized = String(value || "").trim().toLowerCase();

  if (normalized === "caliente") return "Caliente";
  if (normalized === "tibia") return "Tibia";
  if (normalized === "fría" || normalized === "fria") return "Fría";
  if (normalized === "sin respuesta") return "Sin respuesta";
  return "";
}

function getAutoFollowupDate(baseDate = new Date()) {
  const nextDate = new Date(baseDate);
  nextDate.setDate(nextDate.getDate() + 3);
  return formatDateForInput(nextDate);
}

function shouldAutoAssignFollowup(state) {
  return state === "Prospecto nuevo" || state === "Seguimiento";
}

function syncProspectFollowupField() {
  const estadoField = document.getElementById("estado");
  const followupField = document.getElementById("proximoSeguimiento");
  if (!estadoField || !followupField) {
    return;
  }

  const autoManaged = shouldAutoAssignFollowup(estadoField.value);
  followupField.readOnly = autoManaged;

  if (autoManaged) {
    followupField.value = getAutoFollowupDate(new Date());
  }
}

function getTemperatureTone(temperature) {
  const normalized = String(temperature || "").trim().toLowerCase();

  if (normalized === "caliente") return "hot";
  if (normalized === "tibia") return "warm";
  if (normalized === "fría" || normalized === "fria") return "cold";
  if (normalized === "sin respuesta") return "quiet";
  if (normalized === "reagendar") return "reschedule";
  if (normalized === "interesada en beca") return "scholarship";
  return "default";
}

function formatDisplayDate(dateValue) {
  if (!dateValue) {
    return "";
  }

  const normalizedDateKey = normalizeLocalDateKey(dateValue);
  const date = parseLocalDateKey(normalizedDateKey);
  if (!date) {
    return dateValue;
  }

  try {
    return date.toLocaleDateString("es-MX", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });
  } catch (error) {
    console.warn("No se pudo formatear la fecha visible.", error);
    return dateValue;
  }
}

function getWeekRangeForDate(dateValue) {
  const normalizedDate = normalizeLocalDateKey(dateValue) || dateValue || getCurrentMexicoDateValue();
  const baseDate = parseLocalDateKey(normalizedDate);
  if (!baseDate) {
    return {
      from: normalizedDate,
      to: normalizedDate,
      label: normalizedDate,
    };
  }

  const day = baseDate.getDay();
  const diffToMonday = day === 0 ? -6 : 1 - day;
  const start = new Date(baseDate);
  start.setDate(baseDate.getDate() + diffToMonday);
  const end = new Date(start);
  end.setDate(start.getDate() + 6);
  const from = formatDateForInput(start);
  const to = formatDateForInput(end);

  return {
    from,
    to,
    label: `${formatDisplayDate(from)} - ${formatDisplayDate(to)}`,
  };
}

function formatMonthLabelEs(monthValue) {
  if (!monthValue) {
    return "-";
  }

  const monthDate = new Date(`${monthValue}-01T12:00:00`);
  if (Number.isNaN(monthDate.getTime())) {
    return monthValue;
  }

  let label = monthValue;
  try {
    label = monthDate.toLocaleDateString("es-MX", {
      month: "long",
      year: "numeric",
    });
  } catch (error) {
    console.warn("No se pudo formatear el mes visible.", error);
  }
  return label.charAt(0).toUpperCase() + label.slice(1);
}

function normalizeLooseText(value) {
  return stripDiacritics(value)
    .trim()
    .toLowerCase();
}

function formatDisplayDateTime(dateValue) {
  if (!dateValue) {
    return "";
  }

  const date = new Date(dateValue);
  if (Number.isNaN(date.getTime())) {
    return dateValue;
  }

  try {
    return date.toLocaleString("es-MX", {
      day: "2-digit",
      month: "short",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  } catch (error) {
    console.warn("No se pudo formatear fecha y hora visibles.", error);
    return date.toISOString();
  }
}

function getProspectFollowupMeta(dateValue) {
  if (!dateValue) {
    return {
      tone: "neutral",
      label: "Sin fecha",
      detail: "Agrega una fecha para priorizar el seguimiento.",
    };
  }

  const today = formatDateForInput(new Date());

  if (dateValue < today) {
    return {
      tone: "late",
      label: "Seguimiento atrasado",
      detail: `Debió atenderse el ${formatDisplayDate(dateValue)}.`,
    };
  }

  if (dateValue === today) {
    return {
      tone: "today",
      label: "Hoy toca seguimiento",
      detail: "Conviene contactarla hoy.",
    };
  }

  return {
    tone: "upcoming",
    label: "Próximo seguimiento",
    detail: formatDisplayDate(dateValue),
  };
}

function getProspectWhatsAppUrl(prospect) {
  const phone = normalizePhone(prospect.telefono);
  return getWhatsAppUrlByPhone(phone);
}

function normalizeWhatsAppPhoneNumber(phone) {
  const digits = normalizePhone(phone);
  if (!digits) {
    return "";
  }
  if (digits.length === 10) {
    return `52${digits}`;
  }
  if (digits.length === 13 && digits.startsWith("521")) {
    return `52${digits.slice(-10)}`;
  }
  return digits;
}

function getWhatsAppUrlByPhone(
  phone,
  message = "Hola, te contacto de Instituto Venezia para dar seguimiento a la información que pediste sobre nuestros cursos. 💜"
) {
  const normalizedPhone = normalizeWhatsAppPhoneNumber(phone);
  if (!normalizedPhone) {
    return "";
  }
  return `https://wa.me/${normalizedPhone}?text=${encodeURIComponent(message)}`;
}

// --- Beca Venezia (aplicación en línea) ------------------------------------
// Las solicitudes del micro-sitio público "beca-venezia" (proyecto aparte,
// igual que landing-page-venezia-3) caen directo a esta misma tabla
// "prospects" via Supabase, con origen fijo BECA_ORIGIN y datos extra
// (ocupación, edad, dependientes, timestamp de registro, bandera de
// confirmación) codificados como líneas "Etiqueta: valor" dentro de notas
// -- ese micro-sitio no pasa por dataService.js, así que esas etiquetas no
// las conoce stripProspectMetadata y quedan tal cual dentro de
// prospect.notas. Petición del CEO (28/oct/2026): a los 10 minutos de
// registrarse, la asesora que le da seguimiento le manda la confirmación por
// SU PROPIO WhatsApp (no hay automatización ni número de empresa de por
// medio) con el link de su pase.
const BECA_ORIGIN = "Beca Venezia — Aplicación en línea";
const BECA_CONFIRM_WAIT_MINUTES = 10;
const BECA_SITE_URL = "https://beca-venezia.vercel.app";

function extractBecaNotesField(notas, label) {
  const source = String(notas || "");
  const segments = source.split(" | ");
  const prefix = `${label}: `;
  for (const segment of segments) {
    if (segment.indexOf(prefix) === 0) {
      return segment.slice(prefix.length).trim();
    }
  }
  return "";
}

function isBecaApplicationProspect(prospect) {
  return Boolean(prospect) && prospect.origen === BECA_ORIGIN;
}

function isBecaConfirmationPending(prospect) {
  if (!isBecaApplicationProspect(prospect)) {
    return false;
  }
  const confirmado = extractBecaNotesField(prospect.notas, "Confirmación beca enviada").toLowerCase();
  return confirmado !== "sí" && confirmado !== "si";
}

function getBecaReminderMeta(prospect) {
  if (!isBecaConfirmationPending(prospect)) {
    return null;
  }
  const registroRaw = extractBecaNotesField(prospect.notas, "Registro beca");
  const registroDate = registroRaw ? new Date(registroRaw) : null;
  if (!registroDate || isNaN(registroDate.getTime())) {
    // Si por algún motivo no se pudo leer el timestamp de registro, se deja
    // ver el botón directo en vez de bloquear la confirmación.
    return { ready: true, minutesLeft: 0 };
  }
  const elapsedMinutes = (Date.now() - registroDate.getTime()) / 60000;
  const minutesLeft = Math.max(0, Math.ceil(BECA_CONFIRM_WAIT_MINUTES - elapsedMinutes));
  return { ready: elapsedMinutes >= BECA_CONFIRM_WAIT_MINUTES, minutesLeft };
}

function getBecaPaseUrl(prospect) {
  return `${BECA_SITE_URL}/pase.html?id=${encodeURIComponent(prospect.id)}`;
}

// --- Cupo de becas (petición del CEO, 19/nov/2026) --------------------------
// A partir de BECA_CUPO_INICIO solo hay BECA_CUPO_TOTAL becas. Cuentan las
// solicitudes a las que YA se les mandó la confirmación ("Apoyo aprobado:
// Beca" + "Confirmada el" desde el inicio). De la 13 en adelante, la
// confirmación es de DESCUENTO (otro precio en el pase). Las confirmadas
// antes del inicio no cuentan y su pase sigue siendo de beca.
const BECA_CUPO_TOTAL = 12;
const BECA_CUPO_INICIO = "2026-11-19T21:20:00Z"; // 19/nov/2026 3:20 pm (Tlaxcala)
const BECA_APOYO_BECA = "Beca";
const BECA_APOYO_DESCUENTO = "Descuento";

function getBecaApprovedSupport(prospect) {
  const value = normalizeLooseText(extractBecaNotesField(__veneziaGet(prospect, "notas"), "Apoyo aprobado"));
  if (value === normalizeLooseText(BECA_APOYO_DESCUENTO)) return BECA_APOYO_DESCUENTO;
  if (value === normalizeLooseText(BECA_APOYO_BECA)) return BECA_APOYO_BECA;
  return "";
}

function countBecaCupoUsed(excludeId = "") {
  const start = new Date(BECA_CUPO_INICIO).getTime();
  return prospects.filter((prospect) => {
    if (!prospect || prospect.id === excludeId || !isBecaApplicationProspect(prospect)) return false;
    if (isBecaConfirmationPending(prospect)) return false;
    if (getBecaApprovedSupport(prospect) !== BECA_APOYO_BECA) return false;
    const confirmedAt = new Date(extractBecaNotesField(prospect.notas, "Confirmada el")).getTime();
    return Number.isFinite(confirmedAt) && confirmedAt >= start;
  }).length;
}

// Qué apoyo le toca a esta prospecta si se le confirma ahorita. Si ya tenía
// uno asignado (p. ej. se reabrió para reenviar), se respeta el mismo.
function resolveBecaSupportForConfirmation(prospect) {
  const existing = getBecaApprovedSupport(prospect);
  if (existing) return existing;
  return countBecaCupoUsed(prospect.id) < BECA_CUPO_TOTAL ? BECA_APOYO_BECA : BECA_APOYO_DESCUENTO;
}

function buildBecaConfirmationMessage(prospect, support = BECA_APOYO_BECA) {
  const firstName = String(prospect.nombre || "").trim().split(" ")[0] || "";
  const curso = prospect.curso || "tu curso";
  const paseUrl = getBecaPaseUrl(prospect);
  if (support === BECA_APOYO_DESCUENTO) {
    // Se acabaron las becas del periodo: se le aprueba un descuento. Igual
    // que con la beca, sin montos en el mensaje -- se ven al abrir el pase.
    return (
      `*¡Hola${firstName ? " " + firstName : ""}!*\n\n` +
      `Ya revisamos tu solicitud de la *Beca Venezia* para *${curso}*. Las becas de este periodo ya se asignaron, pero tengo buenas noticias: te aprobamos un *DESCUENTO ESPECIAL* para que puedas empezar tu curso.\n\n` +
      `Descarga tu pase aquí y entérate de cómo te quedó: ${paseUrl}\n\n` +
      `Tráelo al instituto (impreso o en tu celular) para confirmar tu lugar. Cualquier duda, aquí estoy para ayudarte.`
    );
  }
  // Sin montos aqui a proposito (petición del CEO, 29/oct/2026): el
  // mensaje solo anuncia la aprobación y manda al pase, que es donde se
  // revela cómo le quedó la beca -- efecto sorpresa al abrir el link.
  // Tambien sin emojis: WhatsApp Web a veces los corrompe al prellenar el
  // texto desde un link wa.me, así que el formato llamativo se logra con
  // *negritas* nativas de WhatsApp en vez de depender de emojis.
  return (
    `*¡Hola${firstName ? " " + firstName : ""}!*\n\n` +
    `Tengo buenas noticias: tu solicitud de la *Beca Venezia* para *${curso}* fue *¡APROBADA!*\n\n` +
    `Descarga tu pase aquí y entérate de cómo te quedó: ${paseUrl}\n\n` +
    `Tráelo al instituto (impreso o en tu celular) para confirmar tu lugar. Cualquier duda, aquí estoy para ayudarte.`
  );
}

// Inserta o reemplaza una línea "Etiqueta: valor" dentro de "notas" (mismo
// formato "Etiqueta: valor" separado por " | " que ya usa todo este módulo
// de Beca Venezia). Si la etiqueta ya existe, reemplaza su valor; si no, la
// agrega al final. Se usa para el timestamp "Confirmada el" que marca el
// inicio de la ventana de 24 horas del pase (petición del CEO, 29/oct/2026).
function upsertBecaNotesSegment(notas, label, value) {
  const source = String(notas || "");
  const segments = source ? source.split(" | ") : [];
  const prefix = `${label}: `;
  let found = false;
  const updated = segments.map((segment) => {
    if (segment.indexOf(prefix) === 0) {
      found = true;
      return `${prefix}${value}`;
    }
    return segment;
  });
  if (!found) {
    updated.push(`${prefix}${value}`);
  }
  return updated.filter(Boolean).join(" | ");
}

// Quita por completo una línea "Etiqueta: valor" de "notas" (si existe).
function removeBecaNotesSegment(notas, label) {
  const source = String(notas || "");
  if (!source) {
    return source;
  }
  const prefix = `${label}: `;
  return source
    .split(" | ")
    .filter((segment) => segment.indexOf(prefix) !== 0)
    .join(" | ");
}

function markBecaConfirmationSent(notas) {
  const source = String(notas || "");
  if (source.indexOf("Confirmación beca enviada: no") === -1) {
    return source;
  }
  const updated = source.replace("Confirmación beca enviada: no", "Confirmación beca enviada: sí");
  // Se guarda el momento exacto de la confirmación real (petición del CEO,
  // 29/oct/2026): el pase usa este timestamp para avisar que es válido solo
  // por 24 horas, para que no se presenten semanas o meses después
  // esperando que la beca siga en pie.
  return upsertBecaNotesSegment(updated, "Confirmada el", new Date().toISOString());
}

// Asesora que la solicitante eligió en el formulario de Beca Venezia
// ("Monserrat Hernandez :: Asesora" -> "Monserrat Hernandez | Asesora", el
// mismo formato que "Asesora asignada" en el CRM). Vacío si no eligió o si
// eligió "No lo sé" (opción que ya no existe desde el 19/nov/2026).
function getBecaDeclaredAdvisor(prospect) {
  const declared = extractBecaNotesField(__veneziaGet(prospect, "notas"), "Asesora que te atendió (según la solicitante)")
    .split(" :: ")
    .join(" | ")
    .trim();
  if (!declared || declared.indexOf("No lo sé") === 0) {
    return "";
  }
  return declared;
}

// Quién y cuándo mandó la confirmación de beca, para que TODO el que entra
// al CRM lo vea y nadie la vuelva a mandar (petición del CEO, 19/nov/2026).
function getBecaConfirmationSentInfo(prospect) {
  const notas = __veneziaGet(prospect, "notas");
  return {
    by: extractBecaNotesField(notas, "Confirmada por"),
    at: extractBecaNotesField(notas, "Confirmada el"),
  };
}

async function openBecaConfirmation(id) {
  const prospect = prospects.find((item) => item.id === id);
  if (!prospect) {
    return;
  }

  if (!getWhatsAppUrlByPhone(prospect.telefono, "x")) {
    alert("Esta prospecta no tiene un teléfono válido para enviarle WhatsApp.");
    return;
  }

  // Orden corregido (petición del CEO, 19/nov/2026): PRIMERO se guarda en
  // Supabase que la confirmación ya se envió y DESPUÉS se abre WhatsApp.
  // Antes era al revés y, desde el celular, al abrirse WhatsApp el navegador
  // se iba a segundo plano y cortaba el guardado: el mensaje sí salía pero
  // el CRM seguía marcándola como pendiente para todos (y el pase no se
  // activaba). La pestaña se abre en blanco aquí mismo, dentro del clic,
  // para que el navegador no la bloquee como ventana emergente; ya que el
  // guardado se confirma, se le pone el link de WhatsApp.
  let whatsappWindow = null;
  try {
    whatsappWindow = window.open("", "_blank");
  } catch (error) {
    whatsappWindow = null;
  }

  // Antes de decidir si va beca o descuento se trae lo último de Supabase,
  // para contar también lo que confirmaron las demás asesoras.
  try {
    await refreshSharedSupabaseState({ force: true, render: false });
  } catch (error) {
    console.warn("No se pudo actualizar el CRM antes de confirmar la beca.", error);
  }
  const freshProspect = prospects.find((item) => item.id === id) || prospect;
  if (!isBecaConfirmationPending(freshProspect)) {
    // Otra asesora la confirmó mientras tanto: no se manda dos veces.
    if (whatsappWindow && !whatsappWindow.closed) {
      whatsappWindow.close();
    }
    renderAll();
    const sentInfo = getBecaConfirmationSentInfo(freshProspect);
    alert(`Esta prospecta ya fue confirmada${sentInfo.by ? " por " + sentInfo.by : ""}. No se volvió a enviar.`);
    return;
  }
  const support = resolveBecaSupportForConfirmation(freshProspect);
  const whatsappUrl = getWhatsAppUrlByPhone(freshProspect.telefono, buildBecaConfirmationMessage(freshProspect, support));

  const currentUser = getCurrentInternalUser();
  const senderName = __veneziaGet(currentUser, "fullName") || __veneziaGet(currentUser, "username") || "";
  let updatedNotas = upsertBecaNotesSegment(markBecaConfirmationSent(freshProspect.notas), "Apoyo aprobado", support);
  if (senderName) {
    updatedNotas = upsertBecaNotesSegment(updatedNotas, "Confirmada por", senderName);
  }
  const updates = { notas: updatedNotas };
  // Si nadie la tenía asignada, queda con la asesora que ella eligió en el
  // formulario (o, si no hay, con quien manda la confirmación).
  if (!freshProspect.asesoraAsignada) {
    const declaredAdvisor = getBecaDeclaredAdvisor(freshProspect);
    if (declaredAdvisor) {
      updates.asesoraAsignada = declaredAdvisor;
    }
  }

  const originalIndex = prospects.findIndex((item) => item.id === id);
  const saveResult = await saveProspectRecord({ ...freshProspect, ...updates });

  if (!saveResult.synced) {
    // No se abre WhatsApp si no quedó registrado: así nunca sale un mensaje
    // que el resto del equipo no vea.
    if (originalIndex >= 0) {
      prospects[originalIndex] = freshProspect;
    }
    renderAll();
    if (whatsappWindow && !whatsappWindow.closed) {
      whatsappWindow.close();
    }
    alert(
      "No se pudo registrar la confirmación (revisa tu internet). No se abrió WhatsApp para que no se envíe sin quedar registrado. Intenta de nuevo."
    );
    return;
  }

  renderAll();
  if (whatsappWindow && !whatsappWindow.closed) {
    try {
      whatsappWindow.opener = null;
    } catch (error) {
      // sin acción
    }
    whatsappWindow.location.href = whatsappUrl;
  } else {
    window.location.href = whatsappUrl;
  }
}

// Si al abrir WhatsApp algo falla del lado de la asesora (ej. WhatsApp Web
// cerrado, se equivocó de prospecta, etc.) el sistema ya había marcado la
// confirmación como enviada y la prospecta perdía su lugar arriba del CRM,
// sin forma de volver a mandarle el mensaje. Esto regresa la bandera a "no"
// para que reaparezca el botón de confirmar y la prioridad -1 (petición del
// CEO, 29/oct/2026, tras un caso real con WhatsApp Web desconectado).
function reopenBecaConfirmationFlag(notas) {
  const source = String(notas || "");
  if (source.indexOf("Confirmación beca enviada: sí") === -1 && source.indexOf("Confirmación beca enviada: si") === -1) {
    return source;
  }
  const updated = source
    .replace("Confirmación beca enviada: sí", "Confirmación beca enviada: no")
    .replace("Confirmación beca enviada: si", "Confirmación beca enviada: no");
  // Al reabrir la confirmación (ej. el WhatsApp no se llegó a enviar) se
  // quita el timestamp "Confirmada el" viejo -- cuando se vuelva a
  // confirmar de verdad, markBecaConfirmationSent pone uno nuevo, para que
  // las 24 horas de vigencia del pase empiecen a contar desde la
  // confirmación real y no desde el intento fallido.
  return removeBecaNotesSegment(removeBecaNotesSegment(updated, "Confirmada el"), "Confirmada por");
}

async function reopenBecaConfirmation(id) {
  const prospect = prospects.find((item) => item.id === id);
  if (!prospect) {
    return;
  }

  // Candado contra duplicados (petición del CEO, 19/nov/2026): antes de
  // reabrir se avisa quién y cuándo ya la confirmó.
  const sentInfo = getBecaConfirmationSentInfo(prospect);
  const sentDetail = [
    sentInfo.by ? `por ${sentInfo.by}` : "",
    sentInfo.at ? `el ${formatDisplayDateTime(sentInfo.at)}` : "",
  ]
    .filter(Boolean)
    .join(" ");
  const confirmed = window.confirm(
    `Esta confirmación de beca ya se envió${sentDetail ? " " + sentDetail : ""}\n\n` +
      "Úsalo SOLO si el WhatsApp no le llegó a la prospecta. Si ya le llegó, mandarlo otra vez se ve poco profesional.\n\n" +
      "¿Reabrir la confirmación para volver a enviarla?"
  );
  if (!confirmed) {
    return;
  }

  const updatedNotas = reopenBecaConfirmationFlag(prospect.notas);
  await updateProspectQuickState(id, { notas: updatedNotas });
}
// --- Fin Beca Venezia -------------------------------------------------------

function getProspectPriorityRank(prospect) {
  const normalizedState = normalizeProspectState(prospect.estado, { preserveOperationalState: false });
  const followup = getProspectFollowupMeta(prospect.proximoSeguimiento);
  const temperature = normalizeTemperatureValue(prospect.temperatura);

  // Beca Venezia: tiene una ventana de 10 minutos para que la asesora
  // confirme por WhatsApp (petición del CEO, 29/oct/2026) -- mientras esa
  // confirmación siga pendiente, va arriba de todo lo demás en el CRM,
  // incluso de un seguimiento atrasado, para que no se pierda entre
  // prospectos de otros orígenes.
  if (isBecaConfirmationPending(prospect)) return -1;
  // Una vez enviada la confirmación, el prospecto de Beca Venezia se queda
  // en un segundo escalón, todavía por encima de TODO lo demás del CRM
  // (petición del CEO, 29/oct/2026: "no quiero que se mueva" / que se vaya
  // hasta abajo al confirmar) -- antes caía al rango genérico según su
  // estado ("Prospecto nuevo" = 3), y como el CRM normalmente tiene varios
  // leads de otros orígenes en seguimiento atrasado/hoy/caliente, se perdía
  // de vista justo al terminar de atenderlo. El desempate entre varios
  // prospectos de Beca Venezia (pendientes o ya confirmados) sigue siendo
  // "más reciente primero", así que simplemente se van acumulando arriba
  // en el orden en que llegan, sin que confirmar uno lo mande al fondo.
  // Esto solo aplica mientras sigue en "Prospecto nuevo" (recién
  // confirmada, nadie le ha dado seguimiento todavía): en cuanto una
  // asesora le cambie el estado a mano (Seguimiento, Cita agendada,
  // Inscrita...) ya está siendo atendida como cualquier otro prospecto, y
  // vuelve a las reglas normales de prioridad -- si no, los Beca Venezia
  // de hace meses se quedarían pegados arriba del CRM para siempre.
  if (isBecaApplicationProspect(prospect) && normalizedState === "Prospecto nuevo") return -0.5;
  if (followup.tone === "late") return 0;
  if (followup.tone === "today") return 1;
  if (temperature === "Caliente") return 2;
  if (normalizedState === "Prospecto nuevo") return 3;
  if (normalizedState === "Seguimiento") return 4;
  if (normalizedState === "Cita agendada") return 5;
  if (normalizedState === "Inscrita") return 6;
  return 7;
}

function getProspectHistorySummary(prospect) {
  return [
    `Nombre: ${prospect.nombre || "-"}`,
    `Fecha de contacto: ${getProspectDate(prospect) || "-"}`,
    `Estado: ${prospect.estado || "-"}`,
    `Temperatura: ${prospect.temperatura || "-"}`,
    `Asesor asignado: ${prospect.asesoraAsignada || "-"}`,
    `Próximo seguimiento: ${prospect.proximoSeguimiento || "-"}`,
    `Origen: ${prospect.origen || "-"}`,
    `Canal: ${prospect.medio || "-"}`,
    `Notas: ${prospect.notas || "Sin notas registradas."}`,
  ].join("\n");
}

function getMonthStartEnd(monthValue) {
  const [year, month] = monthValue.split("-").map(Number);
  return {
    start: new Date(year, month - 1, 1),
    end: new Date(year, month, 0),
  };
}

function isDateInMonth(dateValue, monthValue) {
  if (!dateValue || !monthValue) {
    return false;
  }

  const { start, end } = getMonthStartEnd(monthValue);
  const date = parseLocalDateKey(normalizeLocalDateKey(dateValue));
  return Boolean(date) && date >= start && date <= end;
}

function isDateInSelectedMonth(dateValue) {
  return isDateInMonth(dateValue, selectedMonth);
}

function isProspectInSelectedMonth(prospect) {
  return isDateInSelectedMonth(getProspectDate(prospect));
}

async function normalizeLegacyProspects() {
  let changed = false;

  prospects = prospects.map((prospect) => {
    const normalized = { ...prospect };

    if (normalized.nombre === "Moises Velazo") {
      normalized.nombre = "Moises Velazco";
      changed = true;
    }

    if (normalized.asesoraAsignada === "Mari Flores | Coordinadora de maestras") {
      normalized.asesoraAsignada = "Mari Flores | Coordinadora del IBV";
      changed = true;
    }

    if (!normalized.fechaContacto) {
      normalized.fechaContacto = getProspectDate(normalized) || formatDateForInput(new Date());
      changed = true;
    }

    if (normalized.informacion === "Si") {
      normalized.informacion = "Información enviada";
      changed = true;
    }

    if (normalized.informacion === "No") {
      normalized.informacion = "Pendiente de enviar";
      changed = true;
    }

    if (normalized.medio === "Correo") {
      normalized.medio = "";
      changed = true;
    }

    const nextOrigin = normalizeLeadOrigin(normalized.origen);
    if (nextOrigin && nextOrigin !== normalized.origen) {
      normalized.origen = nextOrigin;
      changed = true;
    }

    const nextChannel = normalizeLeadChannel(normalized.medio, normalized.origen);
    if (nextChannel !== normalized.medio) {
      normalized.medio = nextChannel;
      changed = true;
    }

    const nextState = normalizeProspectState(normalized.estado);
    if (nextState && nextState !== normalized.estado) {
      normalized.estado = nextState;
      changed = true;
    }

    if (!Object.prototype.hasOwnProperty.call(normalized, "proximoSeguimiento")) {
      normalized.proximoSeguimiento = "";
      changed = true;
    }

    if (!Object.prototype.hasOwnProperty.call(normalized, "asesoraAsignada")) {
      normalized.asesoraAsignada = "";
      changed = true;
    }

    if (!Object.prototype.hasOwnProperty.call(normalized, "temperatura")) {
      normalized.temperatura = "";
      changed = true;
    }

    const nextTemperature = normalizeTemperatureValue(normalized.temperatura);
    if (nextTemperature !== normalized.temperatura) {
      normalized.temperatura = nextTemperature;
      changed = true;
    }

    if (shouldAutoAssignFollowup(normalized.estado) && !normalized.proximoSeguimiento) {
      normalized.proximoSeguimiento = getAutoFollowupDate(new Date(`${normalized.fechaContacto}T12:00:00`));
      changed = true;
    }

    return normalized;
  });

  if (changed) {
    await saveProspects();
  }
}

async function normalizeInternalUsers() {
  let changed = false;
  const permissionOverrides = getInternalUserPermissionOverrides();

  internalUsers = internalUsers.map((user) => {
    const storedPermissions = Array.isArray(permissionOverrides[user.id]) ? permissionOverrides[user.id] : null;
    const staffFallbackPermissions = getPermissionFallbackFromStaff(user);
    const normalized = {
      ...user,
      fullName: user.fullName || "",
      username: user.username || "",
      phone: user.phone || "",
      role: user.role || "",
      branch: user.branch || "",
      status: user.status || "Activo",
    };

    if (!normalized.status) {
      normalized.status = "Activo";
      changed = true;
    }

    if (Array.isArray(normalized.permissions) && normalized.permissions.length > 0) {
      normalized.permissions = [...new Set(normalized.permissions)];
    } else if (storedPermissions && storedPermissions.length > 0) {
      normalized.permissions = [...storedPermissions];
      changed = true;
    } else if (staffFallbackPermissions.length > 0 && (!Array.isArray(normalized.permissions) || normalized.permissions.length === 0)) {
      normalized.permissions = [...staffFallbackPermissions];
      changed = true;
    } else if (!Array.isArray(normalized.permissions) || normalized.permissions.length === 0) {
      normalized.permissions = getBasePermissionsForRole(normalized.role);
      changed = true;
    }

    if (normalized.permissions.includes("pagos") && !normalized.permissions.includes("balance")) {
      normalized.permissions = [...new Set(normalized.permissions.concat("balance"))];
      changed = true;
    }

    if (normalized.role === "Director General" && !normalized.permissions.includes("usuarios-accesos")) {
      normalized.permissions = [...new Set(normalized.permissions.concat("usuarios-accesos"))];
      changed = true;
    }

    if ((["Director General", "Director de sucursal"].includes(normalized.role) || isTeacherInternalUser(normalized)) && !normalized.permissions.includes("maestras")) {
      normalized.permissions = [...new Set(normalized.permissions.concat("maestras"))];
      changed = true;
    }

    normalized.phone = normalizePhone(normalized.phone);
    setInternalUserPermissionOverride(normalized.id, normalized.permissions);
    console.debug("[Permisos] Usuario normalizado", {
      id: normalized.id,
      username: normalized.username,
      role: normalized.role,
      storedPermissions,
      staffFallbackPermissions,
      finalPermissions: normalized.permissions,
    });

    return normalized;
  });

  if (changed) {
    await saveInternalUsers();
  }
}

function getFormData() {
  const formData = new FormData(form);
  const existingId = document.getElementById("prospectId").value;
  const existingProspect = prospects.find((item) => item.id === existingId);
  const fechaContacto = formData.get("fechaContacto");
  const estado = normalizeProspectState(formData.get("estado"), { preserveOperationalState: false });
  const isAutoFollowup = shouldAutoAssignFollowup(estado);
  const sucursal = resolveSystemBranchForSave(formData.get("sucursal"), __veneziaGet(existingProspect, "sucursal"));
  const proximoSeguimiento = isAutoFollowup
    ? getAutoFollowupDate(new Date())
    : String(formData.get("proximoSeguimiento") || __veneziaGet(existingProspect, "proximoSeguimiento") || "");

  if (!isSystemBranchAllowedForSave(sucursal, __veneziaGet(existingProspect, "sucursal"))) {
    alert("Selecciona una sucursal activa para guardar la prospecta.");
    return null;
  }

  return {
    id: existingId || createMiVeneziaCompatibleId(),
    nombre: formData.get("nombre").trim(),
    telefono: normalizePhone(formData.get("telefono")),
    fechaContacto,
    sucursal,
    curso: formData.get("curso").trim(),
    origen: normalizeLeadOrigin(formData.get("origen")),
    medio: normalizeLeadChannel(formData.get("medio"), formData.get("origen")),
    informacion: formData.get("informacion"),
    estado,
    proximoSeguimiento,
    asesoraAsignada: String(formData.get("asesoraAsignada") || ""),
    temperatura: normalizeTemperatureValue(formData.get("temperatura")),
    contacto: __veneziaGet(existingProspect, "contacto") || "",
    notas: formData.get("notas").trim(),
    accesoInteres: formData.get("accesoInteres"),
    createdAt: __veneziaGet(existingProspect, "createdAt") || new Date(`${fechaContacto}T12:00:00`).toISOString(),
  };
}

function getAltaFormData() {
  const formData = new FormData(altaForm);
  const telefono = normalizePhone(formData.get("telefono"));
  const allowedBranch = getAllowedBranch();
  const fechaInicio = String(
    formData.get("fechaInicio") || formData.get("fechaInscripcion") || formatDateForInput(new Date())
  ).trim();
  const existingStudentId = String(formData.get("studentId") || "").trim();
  const existingStudent = students.find((student) => student.id === existingStudentId);
  const sucursal = resolveSystemBranchForSave(
    allowedBranch || formData.get("sucursal"),
    __veneziaGet(existingStudent, "sucursal")
  );
  const studentCode = String(
    formData.get("studentCode") || generateStudentCode(sucursal, fechaInicio)
  ).trim();
  const createdAt = __veneziaGet(existingStudent, "createdAt") || new Date().toISOString();
  const fechaNacimiento = String(formData.get("fechaNacimiento") || "").trim();
  const portalUser = telefono;
  const portalPassword = buildStudentPortalPassword(fechaNacimiento);
  const asesorInscribio = normalizeAdvisorName(formData.get("asesoraInscribio"));
  const rawObservaciones = String(formData.get("observaciones") || "").trim();
  const documentation = getStudentDocumentationSaveState(
    formData.get("documentos"),
    getCheckedDocumentNames(altaDocumentChecklist),
    existingStudent
  );
  const metadataSegments = [
    `ID Alumna: ${studentCode}`,
    `Fecha de inicio: ${fechaInicio}`,
    `Día de clases: ${String(formData.get("diaClases") || "").trim() || "-"}`,
    `Correo: ${String(formData.get("correo") || "").trim() || "-"}`,
    `Dirección: ${String(formData.get("direccion") || "").trim() || "-"}`,
    `Fecha de nacimiento: ${fechaNacimiento || "-"}`,
    `Género: ${String(formData.get("genero") || "").trim() || "-"}`,
    `Tutor: ${String(formData.get("tutor") || "").trim() || "-"}`,
    `Clave de elector: ${String(formData.get("claveElector") || "").trim() || "-"}`,
    `Escolaridad: ${String(formData.get("escolaridad") || "").trim() || "-"}`,
    `Contacto de emergencia: ${String(formData.get("contactoEmergencia") || "").trim() || "-"}`,
    `Asesor que inscribió: ${asesorInscribio || "-"}`,
    `Método de pago: ${String(formData.get("metodoPago") || "").trim() || "-"}`,
    `Tipo de pago: ${String(formData.get("tipoPago") || "").trim() || "-"}`,
    `Cantidad de pago de inscripción: ${String(formData.get("cantidadPago") || "").trim() || "-"}`,
    `Mensualidad asignada: ${String(formData.get("mensualidad") || "").trim() || "-"}`,
    `Apoyo gobierno: ${String(formData.get("apoyoGobierno") || "").trim() || "-"}`,
    `Documentación: ${documentation.status || "-"}`,
    `Documentos entregados: ${documentation.delivered.join(", ") || "-"}`,
    `Tiene hijos: ${String(formData.get("tieneHijos") || "").trim() || "-"}`,
    `Trabaja actualmente: ${String(formData.get("trabajaActualmente") || "").trim() || "-"}`,
    `Notas médicas: ${String(formData.get("notasMedicas") || "").trim() || "-"}`,
    `Usuario alta: ${asesorInscribio || "-"}`,
    `Usuario Mi Venezia: ${portalUser || "-"}`,
    `Password Mi Venezia: ${portalPassword || "-"}`,
  ];

  return {
    id: existingStudentId || createMiVeneziaCompatibleId(),
    prospectId: document.getElementById("altaProspectId").value,
    studentCode,
    fechaInscripcion: fechaInicio,
    nombre: formData.get("nombre").trim(),
    telefono,
    sucursal,
    curso: formData.get("curso").trim(),
    accesoElegido: formData.get("accesoElegido"),
    horario: formData.get("horario").trim(),
    diaClases: String(formData.get("diaClases") || "").trim(),
    fechaInicio,
    correo: String(formData.get("correo") || "").trim(),
    direccion: String(formData.get("direccion") || "").trim(),
    fechaNacimiento,
    genero: String(formData.get("genero") || "").trim(),
    tutor: String(formData.get("tutor") || "").trim(),
    claveElector: String(formData.get("claveElector") || "").trim(),
    escolaridad: String(formData.get("escolaridad") || "").trim(),
    contactoEmergencia: String(formData.get("contactoEmergencia") || "").trim(),
    asesoraInscribio: asesorInscribio,
    metodoPago: String(formData.get("metodoPago") || "").trim(),
    tipoPago: String(formData.get("tipoPago") || "").trim(),
    cantidadPago: String(formData.get("cantidadPago") || "").trim(),
    mensualidad: String(formData.get("mensualidad") || "").trim(),
    apoyoGobierno: String(formData.get("apoyoGobierno") || "").trim(),
    documentos: documentation.status,
    documentosEntregados: documentation.delivered,
    tieneHijos: String(formData.get("tieneHijos") || "").trim(),
    trabajaActualmente: String(formData.get("trabajaActualmente") || "").trim(),
    notasMedicas: String(formData.get("notasMedicas") || "").trim(),
    usuarioAlta: asesorInscribio,
    observaciones: [rawObservaciones, ...metadataSegments].filter(Boolean).join(" | "),
    portalUser,
    portalPassword,
    // El historial de cambios de grupo no está en el formulario: se conserva.
    cambiosGrupo: __veneziaGet(existingStudent, "cambiosGrupo") || "",
    lecturaReglamento: __veneziaGet(existingStudent, "lecturaReglamento") || false,
    fechaLecturaReglamento: __veneziaGet(existingStudent, "fechaLecturaReglamento") || "",
    lecturaContrato: __veneziaGet(existingStudent, "lecturaContrato") || false,
    fechaLecturaContrato: __veneziaGet(existingStudent, "fechaLecturaContrato") || "",
    estado: "Activa",
    createdAt,
  };
}

function getAltaSummaryData(altaData) {
  return {
    studentCode: altaData.studentCode || "-",
    nombre: altaData.nombre || "Sin seleccionar",
    // Solo para mostrar: el nombre oficial del curso. Lo que se guarda sigue
    // siendo el nombre corto (altaData.curso).
    curso: getAltaCursoDisplayName(altaData.curso) || "-",
    sucursal: altaData.sucursal || "-",
    acceso: altaData.accesoElegido || "-",
    horario: altaData.horario || "-",
    fechaAlta: getStudentAltaCreatedDate(altaData) || getCurrentMexicoDateValue(),
    fechaInicio: getStudentCourseStartDateValue(altaData) || "-",
    metodoPago: altaData.metodoPago || "-",
    cantidadPago: altaData.cantidadPago || "-",
    portalUser: altaData.portalUser || "-",
    portalPassword: altaData.portalPassword || "-",
  };
}

function renderAltaSummary(summary) {
  if (!altaSummaryStudentCode) {
    return;
  }

  altaSummaryStudentCode.textContent = summary.studentCode;
  altaSummaryNombre.textContent = summary.nombre;
  altaSummaryCurso.textContent = summary.curso;
  altaSummarySucursal.textContent = summary.sucursal;
  altaSummaryAcceso.textContent = summary.acceso;
  altaSummaryHorario.textContent = summary.horario;
  altaSummaryFechaInicio.textContent = summary.fechaInicio;
  if (altaSummaryMetodoPago) altaSummaryMetodoPago.textContent = summary.metodoPago;
  if (altaSummaryCantidadPago) altaSummaryCantidadPago.textContent = summary.cantidadPago;
  if (altaSummaryPortalUser) altaSummaryPortalUser.textContent = summary.portalUser;
  if (altaSummaryPortalPassword) altaSummaryPortalPassword.textContent = summary.portalPassword;
}

function renderAltaConfirmation(summary) {
  altaConfirmStudentCode.textContent = summary.studentCode;
  altaConfirmNombre.textContent = summary.nombre;
  altaConfirmCurso.textContent = summary.curso;
  altaConfirmSucursal.textContent = summary.sucursal;
  altaConfirmAcceso.textContent = summary.acceso;
  altaConfirmHorario.textContent = summary.horario;
  if (altaConfirmFechaAlta) altaConfirmFechaAlta.textContent = summary.fechaAlta;
  altaConfirmFechaInicio.textContent = summary.fechaInicio;
  altaConfirmMetodoPago.textContent = summary.metodoPago;
  altaConfirmCantidadPago.textContent = summary.cantidadPago;
  altaConfirmPortalUser.textContent = summary.portalUser;
  altaConfirmPortalPassword.textContent = summary.portalPassword;
}

function showAltaValidation(message) {
  altaValidationAlert.textContent = message;
  altaValidationAlert.hidden = false;
}

function clearAltaValidation() {
  altaValidationAlert.hidden = true;
  altaValidationAlert.textContent = "";
}

function getAltaValidationErrors(altaData) {
  const errors = [];
  const existingStudent = students.find((student) => student.id === altaData.id);
  if (!altaData.nombre) errors.push("Nombre completo");
  if (!altaData.telefono) errors.push("Teléfono");
  if (!altaData.sucursal) errors.push("Sucursal");
  if (
    altaData.sucursal &&
    !isSystemBranchAllowedForSave(altaData.sucursal, __veneziaGet(existingStudent, "sucursal"))
  ) {
    errors.push("Sucursal activa");
  }
  if (!altaData.curso) errors.push("Curso");
  if (!altaData.accesoElegido) errors.push("Acceso elegido");
  // En altas nuevas el día es obligatorio (de él depende el horario) y la
  // combinación curso + día + horario debe existir en el catálogo fijo. Al
  // editar una alumna existente no se exige, para no bloquear expedientes
  // anteriores que conservan su día/horario de antes.
  if (!existingStudent && !altaData.diaClases) errors.push("Día de clase");
  if (!altaData.horario) errors.push("Horario");
  if (
    !existingStudent &&
    altaData.curso &&
    altaData.diaClases &&
    altaData.horario &&
    !getAltaHorarioOptionsForCurso(altaData.curso, altaData.diaClases).includes(altaData.horario)
  ) {
    errors.push("Horario válido para el curso y día elegidos");
  }
  if (!altaData.fechaInicio) errors.push("Fecha de inicio");
  if (!altaData.fechaNacimiento) errors.push("Fecha de nacimiento");
  if (!altaData.asesoraInscribio) errors.push("Asesor que inscribió");
  if (!altaData.metodoPago) errors.push("Método de pago");
  if (!altaData.tipoPago) errors.push("Pago completo o Apartó lugar");
  if (!altaData.cantidadPago) errors.push("Cantidad de pago de inscripción");
  if (!altaData.mensualidad) errors.push("Mensualidad asignada");
  if (!altaData.documentos) errors.push("Documentación");
  return errors;
}

function openAltaConfirmation(altaData) {
  pendingAltaConfirmation = altaData;
  const actionLabel = document.getElementById("altaStudentId").value ? "actualizar la alta de" : "dar de alta a";
  altaConfirmMessage.textContent =
    `Vas a ${actionLabel} ${altaData.nombre || "esta alumna"} con folio ${altaData.studentCode || "-"} ` +
    `en ${getAltaCursoDisplayName(altaData.curso) || "su curso"} ` +
    `(${altaData.sucursal || "sin sucursal"}) con ${altaData.accesoElegido || "acceso pendiente"}, ` +
    `${altaData.metodoPago || "método de pago pendiente"} y cantidad de pago de inscripción de ${altaData.cantidadPago || "-"}.`;
  renderAltaConfirmation(getAltaSummaryData(altaData));
  altaConfirmCard.hidden = false;
}

function closeAltaConfirmation() {
  pendingAltaConfirmation = null;
  altaConfirmCard.hidden = true;
}

function getAltaCourseEntry(curso) {
  const normalizedCurso = normalizeLooseText(curso);
  if (!normalizedCurso) {
    return null;
  }
  return ALTA_COURSE_CATALOG.find((entry) => normalizeLooseText(entry.value) === normalizedCurso) || null;
}

// Nombre oficial del curso para MOSTRAR en Altas. Si el curso no está en el
// catálogo (p. ej. "Maquillaje" de una alumna existente) regresa el mismo texto.
function getAltaCursoDisplayName(curso) {
  const entry = getAltaCourseEntry(curso);
  return entry ? entry.label : String(curso || "");
}

// En el CRM el curso del prospecto es texto libre ("Barberia", "corte",
// "uñas", "Corte y Barbería Profesional"...). Esta función lo traduce al
// nombre corto del catálogo para que Altas lo deje ya seleccionado. Si el
// texto no se reconoce o coincide con más de un curso, regresa "" y la
// asesora lo elige a mano (nunca se adivina).
function resolveAltaCursoFromText(text) {
  const normalizedText = normalizeLooseText(text);
  if (!normalizedText) {
    return "";
  }

  const exactMatch = ALTA_COURSE_CATALOG.find(
    (entry) => normalizeLooseText(entry.value) === normalizedText || normalizeLooseText(entry.label) === normalizedText
  );
  if (exactMatch) {
    return exactMatch.value;
  }

  const words = normalizedText.split(/[^a-z0-9]+/).filter(Boolean);
  const keywordMatches = ALTA_COURSE_CATALOG.filter((entry) =>
    entry.keywords.some((keyword) => words.some((word) => word.indexOf(keyword) === 0))
  );
  return keywordMatches.length === 1 ? keywordMatches[0].value : "";
}

function getAltaDiaClasesOptionsForCurso(curso) {
  const entry = getAltaCourseEntry(curso);
  return entry ? entry.schedule.map((slot) => slot.dia) : [];
}

function getAltaHorarioOptionsForCurso(curso, diaClases) {
  // El horario depende del curso Y del día (catálogo fijo, ALTA_COURSE_CATALOG).
  // Sin curso o sin día todavía no hay horarios que ofrecer.
  const entry = getAltaCourseEntry(curso);
  const normalizedDia = normalizeAttendanceDayLabel(diaClases);
  if (!entry || !normalizedDia) {
    return [];
  }
  const slot = entry.schedule.find((item) => item.dia === normalizedDia);
  return slot ? slot.horarios.slice() : [];
}

// Pinta las opciones de un <select> de Altas.
// - options: lista de textos o de { value, label }.
// - value: valor que debe quedar seleccionado.
// - allowLegacy: solo al EDITAR una alumna existente. Si su valor guardado ya
//   no está en el catálogo (p. ej. "Entre semana", "Plata", "Maquillaje"), se
//   agrega como opción extra para no perderlo. En altas nuevas va en false: un
//   valor que no corresponde al curso/día elegido se descarta y el campo queda
//   en blanco (antes se quedaba "pegado" y mezclaba horarios de otro curso).
function renderAltaSelectOptions(selectElement, options, { value = "", allowLegacy = false, placeholder = "Selecciona una opcion" } = {}) {
  if (!selectElement) {
    return;
  }
  const normalizedOptions = options.map((option) =>
    typeof option === "string" ? { value: option, label: option } : option
  );
  const desiredValue = String(value || "");
  const isKnownValue = normalizedOptions.some((option) => option.value === desiredValue);
  const keepsLegacyValue = Boolean(desiredValue) && !isKnownValue && allowLegacy;
  const optionsHtml = normalizedOptions
    .map(
      (option) =>
        `<option value="${escapeHtml(option.value)}"${option.value === desiredValue ? " selected" : ""}>${escapeHtml(option.label)}</option>`
    )
    .join("");
  selectElement.innerHTML =
    `<option value="">${escapeHtml(placeholder)}</option>${optionsHtml}` +
    (keepsLegacyValue ? `<option value="${escapeHtml(desiredValue)}" selected>${escapeHtml(desiredValue)}</option>` : "");
  if (!isKnownValue && !keepsLegacyValue) {
    selectElement.value = "";
  }
}

function updateAltaCursoOptions(value, { allowLegacy = false } = {}) {
  renderAltaSelectOptions(
    document.getElementById("altaCurso"),
    ALTA_COURSE_CATALOG.map((entry) => ({ value: entry.value, label: entry.label })),
    { value, allowLegacy }
  );
}

function updateAltaAccesoOptions(value, { allowLegacy = false } = {}) {
  renderAltaSelectOptions(document.getElementById("altaAccesoElegido"), ALTA_ACCESO_OPTIONS, { value, allowLegacy });
}

function updateAltaDiaClasesOptions(preserveValue, { allowLegacy = false } = {}) {
  // Los días que se ofrecen dependen del curso elegido. preserveValue
  // undefined = conservar el día que ya está elegido, pero solo si sigue
  // siendo válido para el curso (o si allowLegacy, al editar una alumna).
  const cursoField = document.getElementById("altaCurso");
  const diaClasesField = document.getElementById("altaDiaClases");
  if (!diaClasesField) {
    return;
  }
  const curso = cursoField ? cursoField.value : "";
  renderAltaSelectOptions(diaClasesField, getAltaDiaClasesOptionsForCurso(curso), {
    value: preserveValue === undefined ? diaClasesField.value : preserveValue,
    allowLegacy,
    placeholder: curso ? "Selecciona una opcion" : "Primero elige el curso",
  });
}

function updateAltaHorarioOptions(preserveValue, { allowLegacy = false } = {}) {
  // Los horarios dependen del curso y del día. Mismo criterio de
  // preserveValue/allowLegacy que updateAltaDiaClasesOptions().
  const cursoField = document.getElementById("altaCurso");
  const diaClasesField = document.getElementById("altaDiaClases");
  const horarioField = document.getElementById("altaHorario");
  if (!horarioField) {
    return;
  }
  const curso = cursoField ? cursoField.value : "";
  const diaClases = diaClasesField ? diaClasesField.value : "";
  renderAltaSelectOptions(horarioField, getAltaHorarioOptionsForCurso(curso, diaClases), {
    value: preserveValue === undefined ? horarioField.value : preserveValue,
    allowLegacy,
    placeholder: !curso ? "Primero elige el curso" : !diaClases ? "Primero elige el día de clase" : "Selecciona una opcion",
  });
}

// Se llama cuando la usuaria cambia a mano el curso o el día en Altas: vuelve
// a armar los campos que dependen de ese cambio y limpia lo que ya no
// corresponde (cambiar el curso limpia día y horario si no existen en el curso
// nuevo; cambiar el día limpia el horario si no existe en ese día). Cualquier
// otro campo del formulario NO toca estas listas, así una alumna existente
// conserva su día/horario anterior mientras no se le cambie curso ni día.
function handleAltaScheduleFieldChange(target) {
  const fieldId = target && target.id;
  if (fieldId === "altaCurso") {
    updateAltaDiaClasesOptions(undefined);
    updateAltaHorarioOptions(undefined);
  } else if (fieldId === "altaDiaClases") {
    updateAltaHorarioOptions(undefined);
  }
}

function syncAltaAutoFields() {
  const telefono = normalizePhone(document.getElementById("altaTelefono").value);
  const fechaNacimiento = document.getElementById("altaFechaNacimiento").value;
  const sucursal = document.getElementById("altaSucursal").value;
  const existingStudentId = document.getElementById("altaStudentId").value;
  const studentCodeField = document.getElementById("altaStudentCode");
  const fechaInicioField = document.getElementById("altaFechaInscripcion");
  const hiddenFechaInicioField = document.getElementById("altaFechaInicio");
  const portalUserField = document.getElementById("altaPortalUser");
  const portalPasswordField = document.getElementById("altaPassword");

  if (!fechaInicioField.value && !existingStudentId) {
    fechaInicioField.value = formatDateForInput(new Date());
  }
  hiddenFechaInicioField.value = fechaInicioField.value;
  if (!existingStudentId) {
    syncAltaDateDisplay(getCurrentMexicoDateValue());
  }
  if (sucursal && fechaInicioField.value) {
    const expectedPrefix = sucursal === "Tlaxcala" ? "TLX" : sucursal === "Puebla" ? "PUE" : "ALT";
    if (!studentCodeField.value || !studentCodeField.value.startsWith(`${expectedPrefix}-${fechaInicioField.value.slice(2, 4)}-`)) {
      studentCodeField.value = generateStudentCode(sucursal, fechaInicioField.value);
    }
  } else if (sucursal && !studentCodeField.value) {
    studentCodeField.value = generateStudentCode(sucursal);
  }

  portalUserField.value = telefono;
  portalPasswordField.value = buildStudentPortalPassword(fechaNacimiento);
  updateAltaElectorFieldLabel();
}

function normalizePhone(phone) {
  return String(phone || "").replace(/\D/g, "");
}

function getBirthYear(dateValue) {
  const normalized = String(dateValue || "").trim();
  if (!/^\d{4}-\d{2}-\d{2}$/.test(normalized)) {
    return "";
  }
  return normalized.slice(0, 4);
}

function getAgeFromBirthDate(dateValue) {
  const normalized = String(dateValue || "").trim();
  if (!/^\d{4}-\d{2}-\d{2}$/.test(normalized)) {
    return null;
  }

  const birthDate = new Date(`${normalized}T12:00:00`);
  if (Number.isNaN(birthDate.getTime())) {
    return null;
  }

  const today = new Date();
  let age = today.getFullYear() - birthDate.getFullYear();
  const monthDelta = today.getMonth() - birthDate.getMonth();

  if (monthDelta < 0 || (monthDelta === 0 && today.getDate() < birthDate.getDate())) {
    age -= 1;
  }

  return age;
}

function isStudentMinorByBirthDate(dateValue) {
  const age = getAgeFromBirthDate(dateValue);
  return age === null ? false : age < 18;
}

function updateAltaElectorFieldLabel() {
  if (!altaClaveElectorLabel) {
    return;
  }

  const birthDate = __veneziaGet(document.getElementById("altaFechaNacimiento"), "value") || "";
  const tutorName = __veneziaGet(document.getElementById("altaTutor"), "value") || "";
  const isMinor = isStudentMinorByBirthDate(birthDate);
  const usesTutor = isMinor && String(tutorName).trim();

  altaClaveElectorLabel.textContent = usesTutor
    ? "Clave de elector del tutor"
    : isMinor
      ? "Clave de elector (alumna o tutor)"
      : "Clave de elector de la alumna";
}

function normalizeAdvisorName(value) {
  const normalized = String(value || "").trim();
  if (!normalized) {
    return "";
  }
  return normalized.split("|")[0].trim();
}

function buildStudentPortalPassword(dateValue) {
  const birthYear = getBirthYear(dateValue);
  return birthYear ? `Venezia${birthYear}` : "Venezia0000";
}

function getStudentStartDateValue(student) {
  const createdAt = String(__veneziaGet(student, "createdAt") || "").trim();
  return String(__veneziaGet(student, "fechaInicio") || __veneziaGet(student, "fechaInscripcion") || (createdAt ? createdAt.slice(0, 10) : "")).trim();
}

function getStudentCourseStartDateValue(student) {
  return String(__veneziaGet(student, "fechaInicio") || __veneziaGet(student, "fechaInscripcion") || "").trim();
}

function getLocalDateValueFromTimestamp(value) {
  const normalizedValue = String(value || "").trim();
  if (!normalizedValue) {
    return "";
  }

  if (/^\d{4}-\d{2}-\d{2}$/.test(normalizedValue)) {
    return normalizedValue;
  }

  const parsedDate = new Date(normalizedValue);
  if (!Number.isNaN(parsedDate.getTime())) {
    return getCurrentMexicoDateValue(parsedDate);
  }

  const fallbackDate = normalizedValue.slice(0, 10);
  return /^\d{4}-\d{2}-\d{2}$/.test(fallbackDate) ? fallbackDate : "";
}

function getStudentAltaCreatedDate(student) {
  return getLocalDateValueFromTimestamp(__veneziaGet(student, "createdAt"));
}

function syncAltaDateDisplay(value = "") {
  if (!altaFechaAltaDisplay) {
    return;
  }

  altaFechaAltaDisplay.value = String(value || "").trim();
}

function isAllBranchesScope(branch) {
  return String(branch || "").trim().toLowerCase() === "todas";
}

function normalizeSystemBranch(branch) {
  return String(branch || "").trim();
}

function getActiveSystemBranches() {
  return [...ACTIVE_SYSTEM_BRANCHES];
}

function getHistoricalSystemBranches() {
  const branchValues = [
    ...prospects.map((record) => record.sucursal),
    ...students.map((record) => record.sucursal),
    ...staffRecords.map((record) => record.sucursal),
    ...teacherRecords.map((record) => record.sucursal),
    ...financeRecords.map((record) => record.sucursal),
    ...balanceExpenses.map((record) => record.sucursal),
    ...internalUsers.map((record) => record.branch),
  ];

  return [...new Set(branchValues.map(normalizeSystemBranch).filter((branch) => branch && !isAllBranchesScope(branch)))]
    .sort((a, b) => a.localeCompare(b));
}

function isActiveSystemBranch(branch) {
  return getActiveSystemBranches().includes(normalizeSystemBranch(branch));
}

function isHistoricalSystemBranch(branch) {
  return getHistoricalSystemBranches().includes(normalizeSystemBranch(branch));
}

function isSystemBranchAllowedForSave(branch, existingBranch = "") {
  const normalizedBranch = normalizeSystemBranch(branch);
  const normalizedExistingBranch = normalizeSystemBranch(existingBranch);

  if (isActiveSystemBranch(normalizedBranch)) {
    return true;
  }

  return Boolean(
    normalizedBranch &&
      normalizedExistingBranch &&
      normalizedBranch === normalizedExistingBranch &&
      isHistoricalSystemBranch(normalizedBranch)
  );
}

function resolveSystemBranchForSave(selectedBranch, existingBranch = "") {
  const normalizedSelectedBranch = normalizeSystemBranch(selectedBranch);
  const normalizedExistingBranch = normalizeSystemBranch(existingBranch);

  if (normalizedSelectedBranch) {
    return normalizedSelectedBranch;
  }

  if (normalizedExistingBranch && !isActiveSystemBranch(normalizedExistingBranch)) {
    return normalizedExistingBranch;
  }

  return "";
}

function matchesOperationalSystemBranch(branch, selectedBranch = "") {
  const normalizedSelectedBranch = normalizeSystemBranch(selectedBranch);
  const normalizedBranch = normalizeSystemBranch(branch);

  if (normalizedSelectedBranch) {
    return normalizedBranch === normalizedSelectedBranch;
  }

  return isActiveSystemBranch(normalizedBranch);
}

function getSingleActiveBranchForOperationalScope(selectedBranch = "") {
  const normalizedSelectedBranch = normalizeSystemBranch(selectedBranch);
  if (normalizedSelectedBranch) {
    return normalizedSelectedBranch;
  }

  const activeBranches = getActiveSystemBranches();
  return activeBranches.length === 1 ? activeBranches[0] : "";
}

function isStudentDeleted(student) {
  return String(__veneziaGet(student, "estado") || "").trim().toLowerCase() === "eliminada";
}

function isStudentCourseCompleted(student) {
  return normalizeLifecycleStatus(__veneziaGet(student, "lifecycleStatus")) === STUDENT_LIFECYCLE_STATUS.ARCHIVED_NO_CONTINUATION;
}

function getStudentStatus(student) {
  return String(__veneziaGet(student, "estado") || "").trim();
}

function isStudentActiveForPaymentReview(student) {
  const normalizedStatus = normalizeLooseText(getStudentStatus(student));
  return (
    !isStudentDeleted(student) &&
    !isStudentCourseCompleted(student) &&
    (!normalizedStatus || normalizedStatus === "activa" || normalizedStatus === "activo")
  );
}

function isStudentDropped(student) {
  const normalizedStatus = normalizeLooseText(getStudentStatus(student));
  return ATTENDANCE_DROPPED_STATUSES.some((status) => normalizeLooseText(status) === normalizedStatus);
}

function isStudentInactiveForAttendance(student) {
  const normalizedStatus = normalizeLooseText(getStudentStatus(student));
  return [
    normalizeLooseText(ATTENDANCE_COURSE_COMPLETED_STATUS),
    "archivada",
    "archivado",
    "baja",
    "baja real",
    "baja temporal",
    "baja definitiva",
  ].includes(normalizedStatus);
}

function hasStudentAttendanceCourseCompletedStatus(student) {
  return normalizeLooseText(getStudentStatus(student)) === normalizeLooseText(ATTENDANCE_COURSE_COMPLETED_STATUS);
}

function isStudentExcludedFromDurationExtension(student) {
  return (
    !student ||
    isStudentDeleted(student) ||
    isStudentCourseCompleted(student) ||
    isStudentInactiveForAttendance(student) ||
    isStudentDropped(student)
  );
}

function isExtendedDurationStudent(student) {
  return EXTENDED_DURATION_STUDENT_NAMES.has(normalizeLooseText(__veneziaGet(student, "nombre")));
}

function isPendingStartStudent(student) {
  // Regla de negocio: cualquier alumna cuyo curso haya iniciado el 26/jul/2026
  // o después queda de forma permanente con la duración extendida (20/24 clases),
  // sin importar que esa fecha ya haya pasado. Antes se comparaba contra "hoy"
  // (fecha móvil), por lo que la alumna perdía la duración extendida en cuanto
  // arrancaba su curso. Ver docs/CLAUDE_HANDOFF.md.
  const startDate = getStudentCourseStartDateValue(student);
  return Boolean(
    startDate &&
    startDate >= EXTENDED_DURATION_CUTOFF_DATE &&
    !isStudentExcludedFromDurationExtension(student)
  );
}

function studentUsesExtendedDuration(student) {
  // Las alumnas en EXTENDED_DURATION_STUDENT_NAMES tienen la duración extendida
  // otorgada de forma permanente (caso por caso, ver comentario junto a esa
  // lista). Marcar "Curso finalizado"/baja/eliminada no debe revocar ese
  // estatus ya otorgado, o desaparecen mensualidades ya pagadas (5ta/6ta) del
  // expediente aunque las clases vistas sigan mostrando el total correcto.
  if (isExtendedDurationStudent(student)) {
    return true;
  }
  if (isStudentExcludedFromDurationExtension(student)) {
    return false;
  }
  return isPendingStartStudent(student);
}

function getLegacyAttendanceSessionCountForCourse(course) {
  const normalizedCourse = String(course || "").trim().toLowerCase();
  if (normalizedCourse === "barbería" || normalizedCourse === "barberia") {
    return LEGACY_BARBERIA_SESSION_COUNT;
  }
  if (
    normalizedCourse === "uñas" ||
    normalizedCourse === "unas" ||
    normalizedCourse === "pestañas" ||
    normalizedCourse === "pestanas" ||
    normalizedCourse === "maquillaje"
  ) {
    return DEFAULT_ATTENDANCE_SESSION_COUNT;
  }
  return DEFAULT_ATTENDANCE_SESSION_COUNT;
}

function getExtendedAttendanceSessionCountForCourse(course) {
  const normalizedCourse = String(course || "").trim().toLowerCase();
  if (normalizedCourse === "barbería" || normalizedCourse === "barberia") {
    return BARBERIA_COURSE_SESSION_COUNT;
  }
  if (
    normalizedCourse === "uñas" ||
    normalizedCourse === "unas" ||
    normalizedCourse === "pestañas" ||
    normalizedCourse === "pestanas" ||
    normalizedCourse === "maquillaje"
  ) {
    return STANDARD_COURSE_SESSION_COUNT;
  }
  return DEFAULT_ATTENDANCE_SESSION_COUNT;
}

function getStudentExpectedSessionCount(student) {
  const course = __veneziaGet(student, "curso");
  return studentUsesExtendedDuration(student)
    ? getExtendedAttendanceSessionCountForCourse(course)
    : getLegacyAttendanceSessionCountForCourse(course);
}

function isStudentInAttendanceHistoryStatus(student) {
  return hasStudentAttendanceCourseCompletedStatus(student) || isStudentDropped(student);
}

function isStudentCourseCompletedForAttendance(student) {
  return isStudentCourseCompleted(student) || isStudentInactiveForAttendance(student);
}

function getStudentAttendanceStatusInfo(student) {
  const normalizedStatus = normalizeLooseText(getStudentStatus(student));
  if (!normalizedStatus || normalizedStatus === "activa" || normalizedStatus === "activo") {
    return {
      key: "active",
      label: "Activa",
      tone: "green",
    };
  }
  if (normalizedStatus === "baja temporal") {
    return {
      key: "temporary-drop",
      label: "Baja temporal",
      tone: "gold",
    };
  }
  if (normalizedStatus === "baja definitiva") {
    return {
      key: "definitive-drop",
      label: "Baja definitiva",
      tone: "red",
    };
  }
  if (normalizedStatus === normalizeLooseText(ATTENDANCE_COURSE_COMPLETED_STATUS)) {
    return {
      key: "course-completed",
      label: ATTENDANCE_COURSE_COMPLETED_STATUS,
      tone: "blue",
    };
  }
  if (isStudentDeleted(student)) {
    return {
      key: "deleted",
      label: "Eliminada",
      tone: "red",
    };
  }
  return {
    key: "unknown",
    label: getStudentStatus(student) || "Activa",
    tone: "greige",
  };
}

function renderStudentAttendanceStatusBadge(student) {
  const statusInfo = getStudentAttendanceStatusInfo(student);
  return renderStudentFileBadge(statusInfo.label, statusInfo.tone);
}

function normalizeStudentAttendanceTargetStatus(status) {
  const normalizedStatus = normalizeLooseText(status);
  if (!normalizedStatus) {
    return "";
  }
  if (normalizedStatus === "activa" || normalizedStatus === "activo") {
    return "Activa";
  }
  if (normalizedStatus === "baja temporal") {
    return "Baja temporal";
  }
  if (normalizedStatus === "baja definitiva") {
    return "Baja definitiva";
  }
  if (normalizedStatus === normalizeLooseText(ATTENDANCE_COURSE_COMPLETED_STATUS)) {
    return ATTENDANCE_COURSE_COMPLETED_STATUS;
  }
  return "";
}

function getStudentAttendanceStatusUpdateBlocker(student, nextStatus) {
  if (!student) {
    return "missing-student";
  }

  const normalizedNextStatus = normalizeLooseText(nextStatus);
  if (!normalizedNextStatus) {
    return "invalid-status";
  }

  const isReactivation = normalizeLooseText(normalizeStudentAttendanceTargetStatus(nextStatus)) === "activa";
  const isDrop = ATTENDANCE_DROPPED_STATUSES.some((status) => normalizeLooseText(status) === normalizedNextStatus);

  if (isDrop && isStudentDeleted(student)) {
    return "deleted-student";
  }
  if (isReactivation && !isStudentInAttendanceHistoryStatus(student)) {
    return "not-in-attendance-history";
  }
  if (isDrop && isStudentInAttendanceHistoryStatus(student)) {
    return "already-in-attendance-history";
  }

  return "";
}

async function updateStudentAttendanceStatus(studentId, nextStatus, options = {}) {
  const student = getStudentById(studentId);
  const targetStatus = normalizeStudentAttendanceTargetStatus(nextStatus);
  const messages = __veneziaGet(options, "messages") || {};
  const blocker = getStudentAttendanceStatusUpdateBlocker(student, targetStatus);

  if (blocker) {
    const blockedMessage = __veneziaGet(messages, blocker) || "";
    if (blockedMessage) {
      alert(blockedMessage);
    }
    if (typeof options.onBlocked === "function") {
      options.onBlocked(blocker, student);
    }
    return {
      synced: false,
      reason: blocker,
      student,
      nextStatus: targetStatus,
    };
  }

  if (__veneziaGet(options, "confirmMessage") && !confirm(options.confirmMessage)) {
    return {
      synced: false,
      reason: "cancelled",
      student,
      nextStatus: targetStatus,
    };
  }

  const saveResult = await saveStudentRecord({
    ...student,
    estado: targetStatus,
  });

  if (!saveResult.synced) {
    const saveFailedMessage = __veneziaGet(messages, "save-failed") || "";
    if (saveFailedMessage) {
      alert(saveFailedMessage);
    }
    return {
      synced: false,
      reason: "save-failed",
      student,
      nextStatus: targetStatus,
      saveResult,
    };
  }

  const refreshOptions = {
    force: true,
    render: false,
    ...(__veneziaGet(options, "refreshOptions") || {}),
  };
  await refreshSharedSupabaseState(refreshOptions);

  if (typeof options.onSuccess === "function") {
    options.onSuccess({
      studentId,
      student,
      nextStatus: targetStatus,
      saveResult,
    });
  }

  return {
    synced: true,
    reason: "updated",
    student,
    nextStatus: targetStatus,
    saveResult,
  };
}

function isStudentFutureStartForAttendance(student, anchorDate = getCurrentMexicoDateValue()) {
  const startDate = normalizeLocalDateKey(getStudentCourseStartDateValue(student));
  const today = normalizeLocalDateKey(anchorDate) || getCurrentMexicoDateValue();
  return Boolean(startDate && today && startDate > today);
}

function isStudentVisibleInAttendance(student, anchorDate = getCurrentMexicoDateValue()) {
  const prospect = prospects.find((item) => item.id === student.prospectId);
  return (
    matchesCurrentBranch(student.sucursal) &&
    !isStudentDeleted(student) &&
    !isStudentCourseCompletedForAttendance(student) &&
    !isStudentFutureStartForAttendance(student, anchorDate) &&
    (!prospect || prospect.estado === "Alta completada" || prospect.estado === "Inscrita")
  );
}

function isStudentUpcomingStartForAttendance(student, anchorDate = getCurrentMexicoDateValue()) {
  const prospect = prospects.find((item) => item.id === student.prospectId);
  return (
    matchesCurrentBranch(student.sucursal) &&
    !isStudentDeleted(student) &&
    !isStudentCourseCompletedForAttendance(student) &&
    isStudentFutureStartForAttendance(student, anchorDate) &&
    (!prospect || prospect.estado === "Alta completada" || prospect.estado === "Inscrita")
  );
}

function generateStudentCode(branch, inscriptionDate = formatDateForInput(new Date())) {
  const normalizedBranch = String(branch || "").trim();
  const prefix = normalizedBranch === "Tlaxcala" ? "TLX" : normalizedBranch === "Puebla" ? "PUE" : "ALT";
  const yearValue = String(inscriptionDate || formatDateForInput(new Date())).slice(2, 4) || String(new Date().getFullYear()).slice(2);
  const codePattern = new RegExp(`^${prefix}-${yearValue}-(\\d{3})$`);
  const studentsInScope = students.filter((student) => {
    if (student.sucursal !== normalizedBranch) {
      return false;
    }
    const baseDate = getStudentStartDateValue(student);
    return baseDate.includes(`20${yearValue}`);
  });
  const existingMaxCode = students.reduce((maxValue, student) => {
    const code = String(student.studentCode || "").trim();
    const match = code.match(codePattern);
    if (!match) {
      return maxValue;
    }
    return Math.max(maxValue, Number(match[1]));
  }, 0);
  const sequence = Math.max(existingMaxCode, studentsInScope.length) + 1;
  return `${prefix}-${yearValue}-${String(sequence).padStart(3, "0")}`;
}

function getCurrentInternalUser() {
  return internalUsers.find((user) => user.id === currentInternalUserId) || null;
}

function hasModuleAccessForUser(user, module) {
  if (!user) {
    return false;
  }
  if (user.status !== "Activo") {
    return false;
  }
  if (module === "usuarios-accesos") {
    return user.role === "Director General" && Array.isArray(user.permissions) && user.permissions.includes(module);
  }
  return Array.isArray(user.permissions) && user.permissions.includes(module);
}

function hasInternalAccess(module) {
  return hasModuleAccessForUser(getCurrentInternalUser(), module);
}

function isRoleBranchLimited() {
  const user = getCurrentInternalUser();
  return Boolean(user && (BRANCH_LIMITED_ROLES.has(user.role) || isTeacherInternalUser(user)));
}

function getAllowedBranch() {
  const user = getCurrentInternalUser();
  if (!user || !isRoleBranchLimited()) {
    return "";
  }
  return isAllBranchesScope(user.branch) ? "" : user.branch;
}

function matchesCurrentBranch(branch) {
  const allowedBranch = getAllowedBranch();
  return !allowedBranch || branch === allowedBranch;
}

function getUserInternalPlatformModules(user) {
  if (!user || user.status !== "Activo") {
    return [];
  }

  return INTERNAL_PLATFORM_MODULE_ORDER.filter(
    (module) => hasModuleAccessForUser(user, module)
  );
}

function getMixedAdministrativeModules(user) {
  return getUserInternalPlatformModules(user).filter((module) => !TEACHER_BASE_INTERNAL_MODULES.has(module));
}

function shouldShowAccessSelector(user) {
  if (!user || user.status !== "Activo") {
    return false;
  }

  const hasTeacherAccess = isTeacherInternalUser(user);
  if (hasTeacherAccess && getMixedAdministrativeModules(user).length === 0) {
    return false;
  }

  return getPlatformAccessCards(user).length > 1;
}

function shouldForceTeacherPortalAccess(user) {
  return Boolean(user && isTeacherInternalUser(user) && !shouldShowAccessSelector(user));
}

function getPlatformAccessCards(user = getCurrentInternalUser()) {
  const cardMap = {
    dashboard: {
      title: "Dashboard",
      description: "Consulta el resumen operativo general y los indicadores activos.",
      eyebrow: "Sistema interno",
    },
    "crm-prospectos": {
      title: "CRM Prospectos",
      description: "Da seguimiento comercial, agenda y estatus de prospectas.",
      eyebrow: "Sistema interno",
    },
    altas: {
      title: "Altas",
      description: "Captura y actualiza expedientes de nuevas alumnas.",
      eyebrow: "Sistema interno",
    },
    asistencias: {
      title: "Asistencias",
      description: "Registra y revisa asistencias académicas de alumnas.",
      eyebrow: "Sistema interno",
    },
    maestras: {
      title: "Docentes",
      description: "Administra configuración docente y asistencias laborales.",
      eyebrow: "Sistema interno",
    },
    pagos: {
      title: "Pagos",
      description: "Consulta y actualiza pagos, mensualidades y pendientes.",
      eyebrow: "Sistema interno",
    },
    balance: {
      title: "Balance",
      description: "Revisa ingresos, egresos y saldos operativos.",
      eyebrow: "Sistema interno",
    },
    finanzas: {
      title: "Finanzas",
      description: "Gestiona movimientos financieros y su seguimiento.",
      eyebrow: "Sistema interno",
    },
    personal: {
      title: "Personal",
      description: "Consulta y actualiza registros del equipo interno.",
      eyebrow: "Sistema interno",
    },
    "usuarios-accesos": {
      title: "Usuarios y accesos",
      description: "Administra cuentas, permisos y accesos internos.",
      eyebrow: "Sistema interno",
    },
    "portal-maestras": {
      title: "Portal Docente",
      description: "Entra a tu portal docente para revisar jornadas y nómina estimada.",
      eyebrow: "Portal docente",
    },
  };

  const cards = getUserInternalPlatformModules(user).map((module) => ({
    module,
    ...cardMap[module],
  }));

  if (isTeacherInternalUser(user)) {
    cards.push({
      module: "portal-maestras",
      ...cardMap["portal-maestras"],
    });
  }

  return cards;
}

function renderAccessSelector() {
  const user = getCurrentInternalUser();
  if (!accessSelectorCards || !accessSelectorName || !accessSelectorSummary) {
    return;
  }

  if (!user || currentAccessMode !== "access-selector") {
    accessSelectorCards.innerHTML = "";
    return;
  }

  const cards = getPlatformAccessCards(user);
  accessSelectorName.textContent = user.fullName || "Venezia One";
  accessSelectorSummary.textContent =
    cards.length > 0
      ? "Selecciona la plataforma a la que deseas ingresar según la tarea que vas a realizar."
      : "Tu usuario no tiene plataformas disponibles para esta sesión.";

  accessSelectorCards.innerHTML = cards
    .map(
      (card) => `
        <button class="access-selector-card" type="button" data-platform-module="${card.module}">
          <span class="access-selector-card-eyebrow">${escapeHtml(card.eyebrow || "Acceso")}</span>
          <strong>${escapeHtml(card.title || card.module)}</strong>
          <p>${escapeHtml(card.description || "Abrir acceso disponible.")}</p>
        </button>
      `
    )
    .join("");
}

function enterSelectedPlatform(module) {
  const user = getCurrentInternalUser();
  if (!user) {
    return;
  }

  if (module === "portal-maestras") {
    currentAccessMode = "teacher";
    publicAccessPanelOpen = false;
    updateSessionUI();
    renderAll();
    setActiveModule("portal-maestras");
    return;
  }

  if (!hasInternalAccess(module)) {
    alert("No tienes permiso para acceder a esta plataforma.");
    return;
  }

  currentAccessMode = "internal";
  publicAccessPanelOpen = false;
  updateSessionUI();
  renderAll();
  setActiveModule(module);
}

function getDefaultModuleForCurrentContext() {
  if (currentAccessMode === "student") {
    return "mi-venezia";
  }

  if (currentAccessMode === "teacher") {
    return "portal-maestras";
  }

  if (currentAccessMode === "access-selector") {
    return "access-selector";
  }

  if (currentAccessMode !== "internal") {
    return "web-venezia";
  }

  const user = getCurrentInternalUser();
  return ALL_MODULE_PERMISSIONS.find((module) => hasInternalAccess(module)) || "crm-prospectos";
}

function getUrlParameterValue(name) {
  try {
    const escapedName = String(name || "").replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    const match = new RegExp("(?:^|[?&])" + escapedName + "=([^&]*)", "i").exec(window.location.search || "");
    return match ? decodeURIComponent(match[1].replace(/\+/g, " ")) : "";
  } catch (error) {
    return "";
  }
}

function normalizePortalRouteValue(value) {
  return String(value || "")
    .trim()
    .toLowerCase()
    .replace(/[\s_]+/g, "-");
}

function isMiVeneziaDirectOpenRequested() {
  const portalValue = normalizePortalRouteValue(getUrlParameterValue("portal"));
  const sectionValue = normalizePortalRouteValue(getUrlParameterValue("section"));
  const hashValue = normalizePortalRouteValue(String(window.location.hash || "").replace(/^#/, ""));
  return (
    portalValue === "mi-venezia" ||
    portalValue === "mivenezia" ||
    sectionValue === "mi-venezia" ||
    sectionValue === "mivenezia" ||
    hashValue === "mi-venezia" ||
    hashValue === "mivenezia"
  );
}

function isInternalAccessDirectOpenRequested() {
  // Permite un link directo al sistema (ej. ?portal=interno) que abre el
  // acceso interno sin pasar primero por la página pública. Ver CLAUDE.md.
  const portalValue = normalizePortalRouteValue(getUrlParameterValue("portal"));
  const sectionValue = normalizePortalRouteValue(getUrlParameterValue("section"));
  const hashValue = normalizePortalRouteValue(String(window.location.hash || "").replace(/^#/, ""));
  const directValues = ["interno", "sistema", "venezia-one", "admin"];
  return (
    directValues.includes(portalValue) ||
    directValues.includes(sectionValue) ||
    directValues.includes(hashValue)
  );
}

function redirectToMiVeneziaV2(source = "legacy") {
  try {
    if (!window.location || window.location.pathname === MI_VENEZIA_V2_PATH) {
      return;
    }
    window.location.replace(MI_VENEZIA_V2_PATH);
  } catch (error) {
    window.location.href = MI_VENEZIA_V2_PATH;
  }
  markVeneziaVisibleUiReady(`redirectToMiVeneziaV2:${source}`);
}

function focusMiVeneziaLoginField() {
  window.setTimeout(() => {
    if (!miVeneziaLoginPanel || miVeneziaLoginPanel.hidden || currentPortalStudentId) {
      return;
    }

    const firstField = miVeneziaLoginPanel.querySelector("input");
    if (firstField && typeof firstField.focus === "function") {
      try {
        firstField.focus({ preventScroll: true });
      } catch (error) {
        firstField.focus();
      }
    }
  }, 0);
}

function revealMiVeneziaLoginPanel() {
  window.setTimeout(() => {
    if (!miVeneziaLoginPanel || miVeneziaLoginPanel.hidden || currentPortalStudentId) {
      return;
    }

    try {
      miVeneziaLoginPanel.scrollIntoView({ block: "start", inline: "nearest" });
    } catch (error) {
      try {
        miVeneziaLoginPanel.scrollIntoView(true);
      } catch (fallbackError) {
        try {
          window.scrollTo(0, 0);
        } catch (scrollError) {
          // Nothing else to do if this WebView blocks scrolling APIs.
        }
      }
    }
  }, 0);
}

function openMiVeneziaPortal(source = "manual") {
  redirectToMiVeneziaV2(source);
}

function applyRoleToSidebar() {
  navItems.forEach((navItem) => {
    const module = navItem.dataset.module;
    const isDirectLink = !module && Boolean(navItem.getAttribute("href"));
    const visible =
      currentAccessMode === "teacher"
        ? false
        : currentAccessMode === "student"
        ? module === "mi-venezia"
        : currentAccessMode === "internal"
          ? isDirectLink || hasInternalAccess(module)
          : false;
    navItem.hidden = !visible;
  });

  if (currentAccessMode === "internal") {
    const currentUser = getCurrentInternalUser();
    console.debug("[Permisos] Menú visible", {
      id: __veneziaGet(currentUser, "id") || "",
      username: __veneziaGet(currentUser, "username") || "",
      permissions: __veneziaGet(currentUser, "permissions") || [],
      visibleModules: Array.from(navItems)
        .filter((item) => !item.hidden)
        .map((item) => item.dataset.module),
    });
  }
}

function updateSessionUI() {
  const user = getCurrentInternalUser();
  mountTeacherPortalShell();
  if (currentAccessMode !== "student" && shouldForceTeacherPortalAccess(user) && currentAccessMode !== "teacher") {
    console.info("[Portal Maestras] Corrigiendo modo de acceso a teacher", {
      username: __veneziaGet(user, "username") || "",
      role: __veneziaGet(user, "role") || "",
      previousMode: currentAccessMode,
    });
    currentAccessMode = "teacher";
  }
  const selectorMode = currentAccessMode === "access-selector";
  const inApp =
    currentAccessMode === "internal" ||
    currentAccessMode === "student" ||
    currentAccessMode === "teacher" ||
    selectorMode;
  const publicMode = !inApp;
  const studentPortalMode = currentAccessMode === "student";
  const teacherPortalMode = currentAccessMode === "teacher";

  document.body.classList.toggle("public-mode", publicMode);
  document.body.classList.toggle("student-portal-mode", studentPortalMode);
  document.body.classList.toggle("teacher-portal-mode", teacherPortalMode);
  document.body.classList.toggle("access-selector-mode", selectorMode);
  loginShell.hidden = inApp || !publicAccessPanelOpen;
  teacherPortalShell.hidden = !teacherPortalMode;
  appShell.hidden = teacherPortalMode;
  loginShell.style.display = inApp || !publicAccessPanelOpen ? "none" : "grid";
  teacherPortalShell.style.display = teacherPortalMode ? "block" : "none";
  appShell.style.display = teacherPortalMode ? "none" : "grid";

  if (sidebarShell) {
    sidebarShell.hidden = teacherPortalMode || selectorMode;
    sidebarShell.style.display = teacherPortalMode || selectorMode ? "none" : "";
  }

  if (topbarShell) {
    topbarShell.hidden = teacherPortalMode || selectorMode;
    topbarShell.style.display = teacherPortalMode || selectorMode ? "none" : "";
  }

  if (mainContentShell) {
    mainContentShell.dataset.portalMode = selectorMode
      ? "selector"
      : teacherPortalMode
        ? "teacher"
        : studentPortalMode
          ? "student"
          : "admin";
  }

  Object.entries(moduleSections).forEach(([key, section]) => {
    if (!section) {
      return;
    }
    const shouldHideForTeacher = teacherPortalMode && key !== "portal-maestras";
    const shouldHideForSelector = selectorMode && key !== "access-selector";
    section.hidden = shouldHideForTeacher || shouldHideForSelector;
    section.style.display = shouldHideForTeacher || shouldHideForSelector ? "none" : "";
  });

  if (currentAccessMode === "internal" && user) {
    userBadge.hidden = false;
    userBadge.textContent = `${user.fullName} | ${toTeacherFacingLabel(user.role)}${user.branch && user.branch !== "Todas" ? ` | ${user.branch}` : ""}`;
    internalLogoutButton.hidden = false;
    internalLoginError.hidden = true;
  } else if (currentAccessMode === "student") {
    userBadge.hidden = false;
    userBadge.textContent = "Mi Venezia | Estudiante";
    internalLogoutButton.hidden = false;
    internalLoginError.hidden = true;
  } else if (currentAccessMode === "teacher" && user) {
    userBadge.hidden = false;
    userBadge.textContent = `Portal Docente | ${user.fullName || "Docente"}`;
    internalLogoutButton.hidden = false;
    internalLoginError.hidden = true;
  } else if (selectorMode && user) {
    userBadge.hidden = true;
    internalLogoutButton.hidden = false;
    internalLoginError.hidden = true;
  } else {
    userBadge.hidden = true;
    internalLogoutButton.hidden = true;
  }

  applyRoleToSidebar();
}

function openPublicAccessPanel() {
  activeModule = "web-venezia";
  currentAccessMode = "logged-out";
  publicAccessPanelOpen = true;
  internalLoginForm.reset();
  internalLoginError.hidden = true;
  updateSessionUI();
}

async function restoreInternalAccessFromSavedSession() {
  internalUsers = await dataService.entities.internalUsers.getAllPrimary(() => []);
  await normalizeInternalUsers();

  const user = getCurrentInternalUser();
  if (!currentInternalUserId || !user || user.status !== "Activo") {
    currentInternalUserId = "";
    dataService.sessions.clearInternal();
    return false;
  }

  const teacherMode = isTeacherInternalUser(user);
  console.info("[Portal Maestras] Restaurando sesión", {
    username: user.username,
    role: user.role,
    teacherMode,
  });
  activeModule = "web-venezia";
  currentAccessMode = shouldShowAccessSelector(user)
    ? "access-selector"
    : teacherMode
      ? "teacher"
      : "internal";
  publicAccessPanelOpen = false;
  internalLoginError.hidden = true;
  updateSessionUI();
  renderAll();
  setActiveModule(getDefaultModuleForCurrentContext());
  return true;
}

function closePublicAccessPanel() {
  publicAccessPanelOpen = false;
  internalLoginError.hidden = true;
  updateSessionUI();
}

function applyBranchRestrictionsToUI() {
  populateFinancialEntryBranchFields();
  const allowedBranch = getAllowedBranch();
  const branchLocked = Boolean(allowedBranch);

  if (branchLocked) {
    document.getElementById("altaSucursal").value = allowedBranch;
    document.getElementById("teacherBranch").value = allowedBranch;
    teacherAttendanceBranch.value = allowedBranch;
    if (teacherPaymentBranch) {
      teacherPaymentBranch.value = allowedBranch;
    }
    teacherSummaryBranchFilter.value = allowedBranch;
    financeBranchField.value = allowedBranch;
    balanceExpenseBranchField.value = allowedBranch;
    attendanceSucursalFilter.value = allowedBranch;
    balanceBranchFilter.value = allowedBranch;
    financeBranchFilter.value = allowedBranch;
    dashboardBranchFilter.value = allowedBranch;
  }

  document.getElementById("altaSucursal").disabled = branchLocked;
  document.getElementById("teacherBranch").disabled = branchLocked;
  teacherAttendanceBranch.disabled = branchLocked;
  if (teacherPaymentBranch) {
    teacherPaymentBranch.disabled = branchLocked;
  }
  financeBranchField.value = branchLocked ? allowedBranch : financeBranchField.value;
  financeBranchField.disabled = branchLocked;
  balanceExpenseBranchField.value = branchLocked ? allowedBranch : balanceExpenseBranchField.value;
  balanceExpenseBranchField.disabled = branchLocked;
  document.getElementById("staffSucursal").value = branchLocked ? allowedBranch : document.getElementById("staffSucursal").value;
  document.getElementById("staffSucursal").disabled = branchLocked;
  attendanceSucursalFilter.disabled = branchLocked;
  teacherSummaryBranchFilter.disabled = branchLocked;
  balanceBranchFilter.disabled = branchLocked;
  financeBranchFilter.disabled = branchLocked;
  dashboardBranchFilter.disabled = branchLocked || !hasInternalAccess("dashboard");
  syncBalanceExpenseResponsible();
}

function logoutInternalSession() {
  currentInternalUserId = "";
  currentAccessMode = "logged-out";
  currentPortalStudentId = "";
  publicAccessPanelOpen = false;
  // Still local/session-backed through dataService sessions.
  dataService.sessions.clearInternal();
  dataService.sessions.clearStudent();
  miVeneziaLoginForm.reset();
  miVeneziaLoginPanel.hidden = false;
  miVeneziaDashboard.hidden = true;
  teacherPortalDashboard.hidden = true;
  closeTeacherPortalModals();
  resetPortalPasswordForm(miVeneziaPasswordForm, miVeneziaPasswordFeedback);
  updateSessionUI();
}

function getDefaultStudentPassword(phone) {
  const digits = normalizePhone(phone);
  return `venezia${digits.slice(-4) || "0000"}`;
}

function syncStudentAccessRecords() {
  const accessByStudentId = new Map(studentAccessRecords.map((record) => [record.studentId, record]));
  let changed = false;
  const allOperationalStudents = students.filter((student) => {
    const prospect = prospects.find((item) => item.id === student.prospectId);
    return !isStudentDeleted(student) && (!prospect || prospect.estado === "Alta completada" || prospect.estado === "Inscrita");
  });
  const operationalStudentIds = new Set(allOperationalStudents.map((student) => student.id));

  if (studentAccessRecords.some((record) => !operationalStudentIds.has(record.studentId))) {
    changed = true;
  }

  studentAccessRecords = allOperationalStudents.map((student) => {
    const existing = accessByStudentId.get(student.id);
    if (existing) {
      // Etapa 1: con contraseñas cifradas la columna llega vacía; NO se inventa
      // una contraseña por defecto (pisaría la real). Vacío = conservar.
      const nextPassword = student.portalPassword || existing.password || "";
      if (existing.telefono !== normalizePhone(student.telefono) || existing.password !== nextPassword) {
        changed = true;
      }
      return {
        ...existing,
        telefono: normalizePhone(student.telefono),
        password: nextPassword,
      };
    }

    changed = true;
    return {
      id: createMiVeneziaCompatibleId(),
      studentId: student.id,
      telefono: normalizePhone(student.telefono),
      password: student.portalPassword || getDefaultStudentPassword(student.telefono),
    };
  });

  if (changed) {
    saveStudentAccessRecords();
  }
}

function getFinanceFormData() {
  const formData = new FormData(financeForm);
  const existingId = document.getElementById("financeId").value;
  const existingRecord = financeRecords.find((record) => record.id === existingId);
  const allowedBranch = getAllowedBranch();
  const sucursal = resolveSystemBranchForSave(
    allowedBranch || formData.get("sucursal"),
    __veneziaGet(existingRecord, "sucursal")
  );

  if (!isSystemBranchAllowedForSave(sucursal, __veneziaGet(existingRecord, "sucursal"))) {
    alert("Selecciona una sucursal valida del sistema para registrar el movimiento financiero.");
    return null;
  }

  return {
    id: existingId || createMiVeneziaCompatibleId(),
    fecha: formData.get("fecha"),
    sucursal,
    tipo: formData.get("tipo"),
    categoria: formData.get("categoria"),
    concepto: formData.get("concepto").trim(),
    monto: Number(formData.get("monto")),
    metodoPago: formData.get("metodoPago"),
    observaciones: formData.get("observaciones").trim(),
    usuario: formData.get("usuario").trim(),
    createdAt: __veneziaGet(existingRecord, "createdAt") || new Date().toISOString(),
  };
}

function getInternalUserFormData() {
  const formData = new FormData(internalUserForm);
  const existingId = document.getElementById("internalUserId").value;
  const existingUser = internalUsers.find((user) => user.id === existingId);
  const username = String(formData.get("login") || "").trim();
  const branch = isAllBranchesScope(formData.get("sucursal"))
    ? "Todas"
    : resolveSystemBranchForSave(formData.get("sucursal"), __veneziaGet(existingUser, "branch"));
  let permissions = Array.from(
    internalUserForm.querySelectorAll('input[name="permissions"]:checked')
  ).map((input) => input.value);
  const role = formData.get("rol");

  if (role === "Director General" && !permissions.includes("usuarios-accesos")) {
    permissions = permissions.concat("usuarios-accesos");
  }

  if (permissions.includes("pagos") && !permissions.includes("balance")) {
    permissions = permissions.concat("balance");
  }

  return {
    id: existingId || createMiVeneziaCompatibleId(),
    fullName: String(formData.get("nombre") || "").trim(),
    username,
    phone: __veneziaGet(existingUser, "phone") || "",
    // Etapa 1: al editar, contraseña vacía = conservar la actual (cifrada).
    password: String(formData.get("password") || "").trim() || __veneziaGet(existingUser, "password") || "",
    role,
    branch,
    status: formData.get("estado"),
    permissions,
  };
}

function getStaffFormData() {
  syncStaffAccessFields();
  const formData = new FormData(staffForm);
  const existingId = document.getElementById("staffId").value;
  const existingRecord = staffRecords.find((record) => record.id === existingId);
  const allowedBranch = getAllowedBranch();
  const username = staffAccessUsername.value.trim();
  const password = staffTemporaryPassword.value.trim();
  const sucursal = resolveSystemBranchForSave(
    allowedBranch || formData.get("sucursal"),
    __veneziaGet(existingRecord, "sucursal")
  );

  return {
    id: existingId || createMiVeneziaCompatibleId(),
    nombre: String(formData.get("nombre") || "").trim(),
    telefono: normalizePhone(formData.get("telefono")),
    puesto: formData.get("puesto"),
    area: formData.get("area"),
    sucursal,
    fechaIngreso: formData.get("fechaIngreso"),
    fechaNacimiento: String(formData.get("fechaNacimiento") || "").trim(),
    estado: formData.get("estado"),
    contactScheduleScope: normalizeDirectorContactScope(formData.get("contactScheduleScope")),
    linkedUserId: String(formData.get("linkedUserId") || "").trim(),
    username,
    password,
    observaciones: String(formData.get("observaciones") || "").trim(),
    createdAt: __veneziaGet(existingRecord, "createdAt") || new Date().toISOString(),
  };
}

async function resolveLinkedInternalUserId(selectedId) {
  const normalizedId = String(selectedId || "").trim();
  if (!normalizedId) {
    return null;
  }

  internalUsers = await dataService.entities.internalUsers.getAllPrimary(() => []);
  await normalizeInternalUsers();

  const matchedUser = internalUsers.find((user) => user.id === normalizedId);
  return matchedUser ? matchedUser.id : null;
}

function getWebLeadFormData() {
  const formData = new FormData(webLeadForm);
  const today = formatDateForInput(new Date());
  const leadSource = String(formData.get("conocioBeca") || "").trim();
  const edad = String(formData.get("edad") || "").trim();
  const tipoInscripcionWeb = String(formData.get("tipoInscripcionWeb") || "AGENDAR_CITA").trim();
  const tipoInscripcionLabel =
    tipoInscripcionWeb === "INSCRIPCION_EN_LINEA" ? "Inscribirme en línea" : "Agendar cita";
  const notes = [
    "Lead captado desde Web Venezia.",
    leadSource ? `Cómo supo de la beca: ${leadSource}` : "",
    `Objetivo: ${tipoInscripcionLabel}`,
    `Edad: ${edad}`,
  ]
    .filter(Boolean)
    .join(" | ");

  return {
    id: createMiVeneziaCompatibleId(),
    nombre: String(formData.get("nombre") || "").trim(),
    telefono: normalizePhone(formData.get("telefono")),
    fechaContacto: today,
    sucursal: String(formData.get("sucursal") || "").trim(),
    curso: String(formData.get("curso") || "").trim(),
    origen: "Web Venezia",
    medio: "WhatsApp",
    informacion: "Pendiente de enviar",
    estado: "Prospecto nuevo",
    proximoSeguimiento: getAutoFollowupDate(new Date()),
    asesoraAsignada: "",
    temperatura: "",
    contacto: "",
    notas: notes,
    accesoInteres: "Beca Venezia",
    horarioCita: "",
    horaSugerida: "",
    tipoSolicitud: tipoInscripcionLabel,
    tipoInscripcionWeb,
    edad,
    inscribio: "Pendiente",
    createdAt: new Date().toISOString(),
  };
}

function syncWebSchoolFields() {
  if (!webLeadForm) {
    return;
  }

  const schoolFields = document.getElementById("webSchoolFields");
  if (!schoolFields) {
    return;
  }

  const selectedSource = webLeadForm.querySelector('[name="conocioBeca"]');
  const shouldShowSchoolFields = Boolean(selectedSource && selectedSource.value === "preparatoria");
  const schoolInputs = Array.from(
    schoolFields.querySelectorAll("input, select, textarea")
  );

  schoolFields.hidden = !shouldShowSchoolFields;
  schoolInputs.forEach((field) => {
    field.disabled = !shouldShowSchoolFields;
    field.required = shouldShowSchoolFields;
    if (!shouldShowSchoolFields) {
      field.value = "";
    }
  });
}

function updateWebAppointmentFields() {
  if (!webTipoSolicitud || !webHorarioCitaField || !webHorarioCita || !webHoraSugeridaField || !webHoraSugerida) {
    return;
  }

  const tipoSolicitud = webTipoSolicitud.value;
  const requiresAppointment =
    tipoSolicitud === "Agendar visita para inscribirme" ||
    tipoSolicitud === "Agendar visita para aplicar a una beca";
  const useCustomHour = requiresAppointment && webHorarioCita.value === "Otro horario";

  webHorarioCitaField.hidden = !requiresAppointment;
  webHorarioCita.disabled = !requiresAppointment;
  webHorarioCita.required = requiresAppointment;

  if (!requiresAppointment) {
    webHorarioCita.value = "";
  }

  webHoraSugeridaField.hidden = !useCustomHour;
  webHoraSugerida.disabled = !useCustomHour;
  webHoraSugerida.required = useCustomHour;

  if (!useCustomHour) {
    webHoraSugerida.value = "";
  }
}

function getWebWhatsAppUrl(message) {
  const encodedMessage = encodeURIComponent(
    message || "Hola, quiero información sobre los cursos y saber si aún hay becas disponibles 🙏"
  );
  return `https://wa.me/${WEB_DEFAULT_WHATSAPP_NUMBER}?text=${encodedMessage}`;
}

function getWebLeadWhatsAppRedirectUrl({ fullName, courseInterest, branchInterest }) {
  const message = encodeURIComponent(
    `Hola, acabo de registrarme en Instituto Venezia.

Mi nombre es ${fullName}
Me interesa el curso de ${courseInterest} en ${branchInterest}

Quiero recibir informacion y revisar si todavia hay beca o apoyo disponible.
¿Me puedes compartir la informacion para empezar?`
  );

  return `https://wa.me/${WEB_DEFAULT_WHATSAPP_NUMBER}?text=${message}`;
}

function getWebCourseCatalog() {
  return WEB_DEFAULT_COURSES.map((course) => ({ ...course }));
}

function getWebOpenCourseCatalog() {
  return getWebCourseCatalog().filter((course) => course.enrollmentOpen !== false);
}

function renderWebCourseAvailability(course) {
  if (course.comingSoon) {
    return `
      <div class="web-course-availability web-course-availability-soon">
        <p class="web-course-availability-title">${escapeHtml(course.availabilityTitle || "Próximamente")}</p>
        <p class="web-course-coming-soon">${escapeHtml(course.comingSoon)}</p>
      </div>
    `;
  }

  if (!Array.isArray(course.summaryBlocks) || course.summaryBlocks.length === 0) {
    return "";
  }

  return `
    <div class="web-course-availability">
      <p class="web-course-availability-title">${escapeHtml(course.availabilityTitle || "Detalle del curso")}</p>
      ${course.summaryBlocks
        .map(
          (block) => `
            <section class="web-course-schedule-group">
              <div class="web-course-schedule-heading">
                <strong>${escapeHtml(block.title)}</strong>
                ${block.kicker ? `<span class="web-course-schedule-kicker">${escapeHtml(block.kicker)}</span>` : ""}
                ${block.detail ? `<p class="web-course-schedule-detail">${escapeHtml(block.detail)}</p>` : ""}
              </div>
            </section>
          `
        )
        .join("")}
      ${course.extraNote ? `<p class="web-course-extra-note">${escapeHtml(course.extraNote)}</p>` : ""}
      ${course.capacityNote ? `<p class="web-course-capacity-note">${escapeHtml(course.capacityNote)}</p>` : ""}
    </div>
  `;
}

function renderWebCourses() {
  const courses = getWebCourseCatalog();

  if (webCoursesGrid) {
    webCoursesGrid.innerHTML = courses
      .map(
        (course) => {
          const isMiniCard = Boolean(course.isMiniCard);
          if (isMiniCard) {
            return `
          <article class="web-course-card web-course-card-${escapeHtml(course.visualTone || "default")} web-course-card-mini web-ref-upcoming-card">
            ${course.imagePath ? `<div class="web-ref-upcoming-media"><img src="${escapeHtml(course.imagePath)}" alt="${escapeHtml(course.name)} en Instituto Venezia" /></div>` : ""}
            <div class="web-ref-upcoming-body">
              <span class="web-course-tag">${escapeHtml(course.statusLabel || "PRÓXIMAMENTE")}</span>
              <strong>${course.icon ? `<span class="web-course-card-icon" aria-hidden="true">${escapeHtml(course.icon)}</span>` : ""}${escapeHtml(course.name)}</strong>
            </div>
          </article>
        `;
          }
          return `
          <article class="web-course-card web-course-card-${escapeHtml(course.visualTone || "default")} web-ref-active-course">
            ${course.imagePath ? `<div class="web-course-media"><img src="${escapeHtml(course.imagePath)}" alt="${escapeHtml(course.name)} en Instituto Venezia" /><span class="web-ref-active-pill">${escapeHtml(course.statusLabel || "ACTIVO")}</span></div>` : ""}
            ${course.categoryLabel ? `<span class="web-course-category">${escapeHtml(course.categoryLabel)}</span>` : ""}
            <strong>${course.icon ? `<span class="web-course-card-icon" aria-hidden="true">${escapeHtml(course.icon)}</span>` : ""}${escapeHtml(course.name)}</strong>
            ${course.description ? `<p>${escapeHtml(course.description)}</p>` : ""}
            ${renderWebCourseAvailability(course)}
            <button class="secondary-btn web-course-btn" type="button" data-course="${escapeHtml(course.name)}">Quiero información <span aria-hidden="true">›</span></button>
          </article>
        `;
        }
      )
      .join("");
  }

  const openCourses = getWebOpenCourseCatalog();
  const webCourseSelect = document.getElementById("webCurso");
  if (webCourseSelect) {
    const previousValue = webCourseSelect.value;
    const courseNames = [...new Set(openCourses.map((course) => course.name).filter(Boolean))];
    webCourseSelect.innerHTML = [`<option value="">Selecciona una opcion</option>`]
      .concat(courseNames.map((courseName) => `<option value="${escapeHtml(courseName)}">${escapeHtml(courseName)}</option>`))
      .join("");
    if (courseNames.includes(previousValue)) {
      webCourseSelect.value = previousValue;
    }
  }
}

function renderWebWhatsappLinks() {
  webWhatsappLinks.forEach((link) => {
    link.href = getWebWhatsAppUrl("Hola, quiero información sobre los cursos y saber si aún hay becas disponibles 🙏");
  });
}

function getWebLeadUiElements() {
  return {
    successAlert: document.getElementById("webSuccessAlert"),
    errorAlert: document.getElementById("webErrorAlert"),
    submitButton: document.getElementById("webLeadSubmitButton"),
  };
}

function setWebLeadFeedback({ success, message }) {
  const { successAlert, errorAlert } = getWebLeadUiElements();

  if (successAlert) {
    successAlert.hidden = !success;
  }
  if (errorAlert) {
    errorAlert.hidden = success;
  }

  if (success) {
    if (successAlert) {
      successAlert.textContent = message;
    }
    return;
  }

  if (errorAlert) {
    errorAlert.textContent = message;
  }
}

function initHeroSlider() {
  if (!heroSlider || heroSlides.length <= 1) {
    return;
  }

  const autoplayDelay = 5000;
  let activeIndex = Math.max(
    0,
    heroSlides.findIndex((slide) => slide.classList.contains("is-active"))
  );
  let autoplayTimer = null;
  let isPaused = false;

  const updateSliderState = (nextIndex) => {
    activeIndex = (nextIndex + heroSlides.length) % heroSlides.length;
    heroSlides.forEach((slide, index) => {
      const isActive = index === activeIndex;
      slide.classList.toggle("is-active", isActive);
      slide.setAttribute("aria-hidden", isActive ? "false" : "true");
    });

    heroSliderDots.forEach((dot, index) => {
      const isActive = index === activeIndex;
      dot.classList.toggle("is-active", isActive);
      dot.setAttribute("aria-selected", isActive ? "true" : "false");
    });
  };

  const startAutoplay = () => {
    if (autoplayTimer || isPaused) {
      return;
    }

    autoplayTimer = window.setInterval(() => {
      updateSliderState(activeIndex + 1);
    }, autoplayDelay);
  };

  const stopAutoplay = () => {
    if (!autoplayTimer) {
      return;
    }

    window.clearInterval(autoplayTimer);
    autoplayTimer = null;
  };

  heroSliderDots.forEach((dot, index) => {
    dot.addEventListener("click", () => {
      updateSliderState(index);
      stopAutoplay();
      startAutoplay();
    });
  });

  if (heroSliderPrevButton) {
    heroSliderPrevButton.addEventListener("click", () => {
      updateSliderState(activeIndex - 1);
      stopAutoplay();
      startAutoplay();
    });
  }

  if (heroSliderNextButton) {
    heroSliderNextButton.addEventListener("click", () => {
      updateSliderState(activeIndex + 1);
      stopAutoplay();
      startAutoplay();
    });
  }

  heroSlider.addEventListener("mouseenter", () => {
    isPaused = true;
    stopAutoplay();
  });

  heroSlider.addEventListener("mouseleave", () => {
    isPaused = false;
    startAutoplay();
  });

  heroSlider.addEventListener("focusin", stopAutoplay);
  heroSlider.addEventListener("focusout", () => {
    if (!heroSlider.matches(":hover")) {
      startAutoplay();
    }
  });

  updateSliderState(activeIndex);
  startAutoplay();
}

function resetForm() {
  form.reset();
  document.getElementById("prospectId").value = "";
  document.getElementById("fechaContacto").value = formatDateForInput(new Date());
  const proximoSeguimientoFieldToReset = document.getElementById("proximoSeguimiento");
  if (proximoSeguimientoFieldToReset) {
    proximoSeguimientoFieldToReset.value = "";
  }
  // Re-render sin valor: quita el "Plata" heredado de una edición previa y el
  // atributo selected que dejó editProspect (form.reset() lo respetaría).
  renderAltaSelectOptions(document.getElementById("accesoInteres"), ALTA_ACCESO_OPTIONS, { value: "" });
  syncProspectFollowupField();
  submitButton.textContent = "Guardar prospecto";
}

function resetAltaForm() {
  altaForm.reset();
  document.getElementById("altaStudentId").value = "";
  document.getElementById("altaProspectId").value = "";
  document.getElementById("altaStudentCode").value = generateStudentCode();
  document.getElementById("altaFechaInscripcion").value = formatDateForInput(new Date());
  // Orden obligado: curso → día → horario (cada uno depende del anterior).
  updateAltaCursoOptions("");
  updateAltaAccesoOptions("");
  updateAltaDiaClasesOptions("");
  updateAltaHorarioOptions("");
  syncAltaDateDisplay(getCurrentMexicoDateValue());
  renderAltaDocumentChecklist();
  altaForm.querySelector('button[type="submit"]').textContent = "Confirmar alta";
  syncAltaAutoFields();
  clearAltaValidation();
  closeAltaConfirmation();
  renderAltaSummary(getAltaSummaryData({}));
  renderAltaGroupChangeBox(null);
}

function resetFinanceForm() {
  financeForm.reset();
  document.getElementById("financeId").value = "";
  document.getElementById("financeFecha").value = formatDateForInput(new Date());
  updateFinanceCategories();
  financeSubmitButton.textContent = "Guardar movimiento";
}

function resetInternalUserForm() {
  internalUserForm.reset();
  document.getElementById("internalUserId").value = "";
  internalUserSubmitButton.textContent = "Guardar usuario";
  const internalUserPasswordInput = document.getElementById("internalUserPassword");
  if (internalUserPasswordInput) {
    internalUserPasswordInput.required = true;
    internalUserPasswordInput.placeholder = "";
  }
}

function resetStaffForm() {
  staffForm.reset();
  document.getElementById("staffId").value = "";
  document.getElementById("staffLinkedUser").value = "";
  document.getElementById("staffFechaIngreso").value = formatDateForInput(new Date());
  document.getElementById("staffContactScheduleScope").value = "";
  staffSubmitButton.textContent = "Guardar personal";
  syncStaffAccessFields();
}

function updateStats() {
  return;
}

function isEligiblePaymentStatus(value) {
  return PAYMENT_FINANCE_ELIGIBLE_STATUSES.has(String(value || "").trim());
}

function getPaidPaymentConcepts(record) {
  return BALANCE_PAYMENT_CONCEPT_FIELDS.filter(({ key }) => isEligiblePaymentStatus(record[key]));
}

function getInferredSingleMonthlyPaymentAmount(record, student) {
  const paidConcepts = getPaidPaymentConcepts(record);
  const [paidConcept] = paidConcepts;
  const isSinglePaidMonthlyConcept =
    paidConcepts.length === 1 &&
    String(__veneziaGet(record, paidConcept.key) || "").trim() === "Pagado" &&
    /^mensualidad\d+$/.test(paidConcept.key);

  if (!isSinglePaidMonthlyConcept) {
    return "";
  }

  return String(
    record.mensualidadPactada ||
      __veneziaGet(student, "mensualidad") ||
      __veneziaGet(student, "colegiatura") ||
      ""
  ).trim();
}

function isRealPaidPaymentRecord(record) {
  return Boolean(__veneziaGet(record, "id")) && parsePaymentAmount(__veneziaGet(record, "cantidadPagada")) > 0 && getPaidPaymentConcepts(record).length > 0;
}

function isPaymentEligibleForFinanceRecord(paymentRecord, student) {
  return isRealPaidPaymentRecord(paymentRecord) && Boolean(student) && !isStudentDeleted(student);
}

function getMexicoDateValueFromStoredDateTime(value) {
  const rawValue = String(value || "").trim();
  if (!rawValue) {
    return "";
  }

  const dateOnlyValue = normalizeLocalDateKey(rawValue);
  if (/^\d{4}-\d{2}-\d{2}$/.test(rawValue) && dateOnlyValue) {
    return dateOnlyValue;
  }

  const parsedDate = new Date(rawValue);
  if (!Number.isNaN(parsedDate.getTime())) {
    return getCurrentMexicoDateValue(parsedDate);
  }

  return normalizeLocalDateKey(rawValue.slice(0, 10));
}

function getPaymentMovementConceptLabels(record) {
  return getPaidPaymentConcepts(record).map(({ movementLabel, label }) => movementLabel || label);
}

function getStoredPaymentRealDate(record) {
  return normalizeLocalDateKey(__veneziaGet(record, "paymentRealDate")) || "";
}

function getLinkedPaymentFinanceRecordDate(linkedFinanceRecords = []) {
  return linkedFinanceRecords
    .map((financeRecord) => normalizeLocalDateKey(__veneziaGet(financeRecord, "fecha")))
    .filter(Boolean)
    .sort((left, right) => left.localeCompare(right))[0] || "";
}

function getLegacyPaymentRealDateFallback(record, linkedFinanceRecords = []) {
  const createdDate = getMexicoDateValueFromStoredDateTime(__veneziaGet(record, "createdAt"));
  if (createdDate) {
    return createdDate;
  }

  const linkedFinanceDate = getLinkedPaymentFinanceRecordDate(linkedFinanceRecords);
  if (linkedFinanceDate) {
    return linkedFinanceDate;
  }

  return "";
}

function getPaymentReconciliationDateForToday(record, today = getCurrentMexicoDateValue()) {
  const storedPaymentRealDate = getStoredPaymentRealDate(record);
  if (storedPaymentRealDate) {
    return storedPaymentRealDate === today ? storedPaymentRealDate : "";
  }

  const createdDate = getMexicoDateValueFromStoredDateTime(__veneziaGet(record, "createdAt"));
  return createdDate === today ? createdDate : "";
}

function buildTodayIncompletePaymentReconciliation(record, student, today = getCurrentMexicoDateValue()) {
  if (!__veneziaGet(record, "id") || !student || isStudentDeleted(student) || getPaidPaymentConcepts(record).length === 0) {
    return null;
  }

  const reconciledPaymentRealDate = getPaymentReconciliationDateForToday(record, today);
  if (!reconciledPaymentRealDate) {
    return null;
  }

  const currentAmount = parsePaymentAmount(__veneziaGet(record, "cantidadPagada"));
  const inferredAmount = currentAmount > 0 ? "" : getInferredSingleMonthlyPaymentAmount(record, student);
  if (currentAmount <= 0 && parsePaymentAmount(inferredAmount) <= 0) {
    return null;
  }

  const patch = {};
  if (currentAmount <= 0) {
    patch.cantidadPagada = inferredAmount;
  }
  if (!getStoredPaymentRealDate(record)) {
    patch.paymentRealDate = reconciledPaymentRealDate;
  }

  if (Object.keys(patch).length === 0) {
    return null;
  }

  return {
    paymentRecord: record,
    patchedPaymentRecord: {
      ...record,
      ...patch,
    },
    inferredAmount: patch.cantidadPagada || "",
    reconciledPaymentRealDate,
  };
}

function getTodayIncompletePaymentReconciliations({
  payments = paymentRecords,
  studentsList = students,
  today = getCurrentMexicoDateValue(),
} = {}) {
  const studentsById = new Map(studentsList.map((student) => [student.id, student]));

  return payments
    .map((record) => buildTodayIncompletePaymentReconciliation(record, studentsById.get(record.studentId), today))
    .filter(Boolean);
}

function normalizePaymentMovementConcept(value) {
  return String(value || "").trim();
}

function normalizePaymentConceptText(value) {
  return stripDiacritics(normalizePaymentMovementConcept(value))
    .toLowerCase()
    .replace(/\s+/g, " ")
    .trim();
}

function isAccumulatedPaymentConcept(value) {
  return normalizePaymentMovementConcept(value).includes(",");
}

function getSafeStoredPaymentConcept(record) {
  const directValue = normalizePaymentMovementConcept(__veneziaGet(record, "paymentMovementConcept") || __veneziaGet(record, "paymentConcept"));
  if (directValue) {
    return directValue;
  }

  const conceptValue = normalizePaymentMovementConcept(__veneziaGet(record, "concepto"));
  if (conceptValue && !isAccumulatedPaymentConcept(conceptValue)) {
    return conceptValue;
  }

  return "";
}

function getChangedPaidPaymentConcepts(currentRecord, nextRecord) {
  return PAYMENT_CONCEPT_DETAIL_FIELDS
    .filter(({ key }) => {
      const previousStatus = String(__veneziaGet(currentRecord, key) || "").trim();
      const nextStatus = String(__veneziaGet(nextRecord, key) || "").trim();
      return isEligiblePaymentStatus(nextStatus) && previousStatus !== nextStatus;
    });
}

function getEditedPaidPaymentConceptsFromForm(studentId) {
  return PAYMENT_CONCEPT_DETAIL_FIELDS
    .map((concept) => {
      const control = paymentsTableBody.querySelector(
        `[data-payment-field="${concept.key}"][data-student-id="${studentId}"]`
      );
      if (!control || !isEligiblePaymentStatus(control.value || "")) {
        return null;
      }

      return hasPaymentControlChanged(control) || control.dataset.paymentUserEdited === "true"
        ? concept
        : null;
    })
    .filter(Boolean);
}

function hasEditedPaymentCaptureFields(studentId) {
  return ["paymentRealDate", "metodoPago", "cantidadPagada"].some((field) => {
    const control = paymentsTableBody.querySelector(
      `[data-payment-field="${field}"][data-student-id="${studentId}"]`
    );
    return Boolean(control && (hasPaymentControlChanged(control) || control.dataset.paymentUserEdited === "true"));
  });
}

function getLastInteractedPaidPaymentConceptFromForm(studentId) {
  const field = paymentLastInteractedConceptByStudentId.get(studentId) || "";
  const concept = getPaymentConceptDefinitionByKey(field);
  if (!concept) {
    return [];
  }

  const control = paymentsTableBody.querySelector(
    `[data-payment-field="${field}"][data-student-id="${studentId}"]`
  );
  return control && isEligiblePaymentStatus(control.value || "") ? [concept] : [];
}

function getPaymentConceptsForSave(studentId, changedPaidConcepts = [], formSnapshot = null) {
  if (changedPaidConcepts.length > 0) {
    return changedPaidConcepts;
  }

  if (formSnapshot) {
    const editedPaidConcepts = PAYMENT_CONCEPT_DETAIL_FIELDS.filter(
      ({ key }) =>
        isEligiblePaymentStatus(__veneziaGet(formSnapshot.values, key)) &&
        formSnapshot.editedFields.includes(key)
    );
    if (editedPaidConcepts.length > 0) {
      return editedPaidConcepts;
    }

    const captureFieldsWereEdited = ["paymentRealDate", "metodoPago", "cantidadPagada"]
      .some((field) => formSnapshot.editedFields.includes(field));
    const lastInteractedConcept = getPaymentConceptDefinitionByKey(formSnapshot.lastInteractedConcept);
    return captureFieldsWereEdited &&
      lastInteractedConcept &&
      isEligiblePaymentStatus(__veneziaGet(formSnapshot.values, lastInteractedConcept.key))
      ? [lastInteractedConcept]
      : [];
  }

  const editedPaidConcepts = getEditedPaidPaymentConceptsFromForm(studentId);
  if (editedPaidConcepts.length > 0) {
    return editedPaidConcepts;
  }

  return hasEditedPaymentCaptureFields(studentId)
    ? getLastInteractedPaidPaymentConceptFromForm(studentId)
    : [];
}

function getChangedPaymentMovementConcepts(currentRecord, nextRecord) {
  return getChangedPaidPaymentConcepts(currentRecord, nextRecord)
    .map(({ movementLabel, label }) => movementLabel || label);
}

function resolvePaymentMovementConcept(currentRecord, nextRecord, existingFinanceRecord = null) {
  const changedConcepts = getChangedPaymentMovementConcepts(currentRecord, nextRecord);
  if (changedConcepts.length > 0) {
    return changedConcepts.join(" + ");
  }

  const storedConcept =
    getSafeStoredPaymentConcept(existingFinanceRecord) ||
    normalizePaymentMovementConcept(__veneziaGet(currentRecord, "paymentMovementConcept"));
  if (storedConcept) {
    return storedConcept;
  }

  const nextConcepts = getPaymentMovementConceptLabels(nextRecord);
  if (nextConcepts.length === 1) {
    return nextConcepts[0];
  }

  return "Pago registrado";
}

function getBalancePaymentConceptDisplay(record) {
  const storedConcept = getSafeStoredPaymentConcept(record);
  if (storedConcept) {
    return storedConcept;
  }

  const category = normalizePaymentMovementConcept(__veneziaGet(record, "categoria"));
  if (category === "Colegiatura" || category === "Certificado P1" || category === "Certificado P2") {
    return "Pago registrado";
  }

  return category || "Pago registrado";
}

function buildPaymentFinanceReference(paymentId) {
  return paymentId ? `${PAYMENT_FINANCE_REFERENCE_PREFIX}${paymentId}` : "";
}

function buildPaymentConceptFinanceReference(paymentId, conceptKey) {
  const normalizedPaymentId = String(paymentId || "").trim();
  const normalizedConceptKey = String(conceptKey || "").trim();
  return normalizedPaymentId && normalizedConceptKey
    ? `${PAYMENT_FINANCE_REFERENCE_PREFIX}${normalizedPaymentId}:${normalizedConceptKey}`
    : "";
}

function getPaymentFinanceReferenceParts(reference) {
  const normalizedReference = String(reference || "").trim();
  if (!normalizedReference.startsWith(PAYMENT_FINANCE_REFERENCE_PREFIX)) {
    return {
      paymentId: "",
      conceptKey: "",
    };
  }

  const referenceBody = normalizedReference.slice(PAYMENT_FINANCE_REFERENCE_PREFIX.length);
  const separatorIndex = referenceBody.indexOf(":");
  if (separatorIndex < 0) {
    return {
      paymentId: referenceBody,
      conceptKey: "",
    };
  }

  return {
    paymentId: referenceBody.slice(0, separatorIndex),
    conceptKey: referenceBody.slice(separatorIndex + 1),
  };
}

function getPaymentConceptKeyFromFinanceRecord(record) {
  return getPaymentFinanceReferenceParts(__veneziaGet(record, "reference")).conceptKey;
}

function isPaymentConceptFinanceRecord(record) {
  return Boolean(getPaymentConceptKeyFromFinanceRecord(record));
}

function buildAltaInscriptionFinanceReference(altaId) {
  return altaId ? `${ALTA_INSCRIPTION_FINANCE_REFERENCE_PREFIX}${altaId}` : "";
}

function buildBalanceExpenseFinanceReference(expenseId) {
  return expenseId ? `${BALANCE_EXPENSE_FINANCE_REFERENCE_PREFIX}${expenseId}` : "";
}

function getBalanceExpenseIdFromFinanceReference(reference) {
  const normalizedReference = String(reference || "").trim();
  return normalizedReference.startsWith(BALANCE_EXPENSE_FINANCE_REFERENCE_PREFIX)
    ? normalizedReference.slice(BALANCE_EXPENSE_FINANCE_REFERENCE_PREFIX.length)
    : "";
}

function isAltaInscriptionFinanceRecord(record) {
  const normalizedSource = String(__veneziaGet(record, "source") || "").trim().toLowerCase();
  const normalizedConceptKey = String(__veneziaGet(record, "conceptKey") || "").trim().toLowerCase();
  const reference = String(__veneziaGet(record, "reference") || "").trim();

  return (
    (normalizedSource === ALTA_FINANCE_SOURCE && normalizedConceptKey === ALTA_INSCRIPTION_CONCEPT_KEY) ||
    reference.startsWith(ALTA_INSCRIPTION_FINANCE_REFERENCE_PREFIX)
  );
}

function isBalanceExpenseFinanceRecord(record) {
  const normalizedSource = String(__veneziaGet(record, "source") || "").trim().toLowerCase();
  const normalizedConceptKey = String(__veneziaGet(record, "conceptKey") || "").trim().toLowerCase();
  const reference = String(__veneziaGet(record, "reference") || "").trim();

  return (
    (normalizedSource === BALANCE_FINANCE_SOURCE && normalizedConceptKey === BALANCE_EXPENSE_CONCEPT_KEY) ||
    reference.startsWith(BALANCE_EXPENSE_FINANCE_REFERENCE_PREFIX)
  );
}

function mapAltaInscriptionFinanceRecord(record) {
  return {
    ...record,
    sourceType: "alta-inscription",
    sourceRecordId: record.id,
    sourceStudentId: record.relatedStudentId || record.relatedAltaId || "",
    sourceAltaId: record.relatedAltaId || record.relatedStudentId || "",
  };
}

function parseBalanceExpenseDetails(value) {
  const rawValue = String(value || "").trim();
  if (!rawValue) {
    return {
      nota: "",
      cantidad: 0,
      costoUnitario: 0,
      responsableGasto: "",
    };
  }

  try {
    const parsedValue = JSON.parse(rawValue);
    if (parsedValue && typeof parsedValue === "object") {
      return {
        nota: String(__veneziaGet(parsedValue, "nota") || "").trim(),
        cantidad: Number(__veneziaGet(parsedValue, "cantidad") || 0),
        costoUnitario: Number(__veneziaGet(parsedValue, "costoUnitario") || 0),
        responsableGasto: String(__veneziaGet(parsedValue, "responsableGasto") || "").trim(),
      };
    }
  } catch (error) {
    // Older records may have plain text observations.
  }

  return {
    nota: rawValue,
    cantidad: 0,
    costoUnitario: 0,
    responsableGasto: "",
  };
}

function buildBalanceExpenseDetails(record) {
  return JSON.stringify({
    nota: String(__veneziaGet(record, "nota") || "").trim(),
    cantidad: Number(__veneziaGet(record, "cantidad") || 0),
    costoUnitario: Number(__veneziaGet(record, "costoUnitario") || 0),
    responsableGasto: String(__veneziaGet(record, "responsableGasto") || "").trim(),
  });
}

function mapBalanceExpenseFinanceRecord(record) {
  const details = parseBalanceExpenseDetails(__veneziaGet(record, "observaciones"));
  const sourceRecordId = getBalanceExpenseIdFromFinanceReference(__veneziaGet(record, "reference")) || record.id;
  const amount = Number(__veneziaGet(record, "monto") || 0);
  const cantidad = Number(details.cantidad || 0);
  const costoUnitario = Number(details.costoUnitario || 0);

  return {
    ...record,
    sourceType: "balance-expense",
    sourceRecordId,
    fecha: record.fecha || "",
    tipo: "Egreso",
    categoria: record.categoria || "Otro egreso",
    concepto: record.concepto || "Egreso manual",
    monto: amount,
    metodoPago: record.metodoPago || "N/A",
    cantidad: cantidad > 0 ? cantidad : 1,
    costoUnitario: costoUnitario > 0 ? costoUnitario : amount,
    nombreGasto: record.concepto || "Egreso manual",
    responsableGasto: details.responsableGasto || record.usuario || "",
    observaciones: details.nota || "",
    createdAt: record.createdAt || "",
  };
}

function getAltaInscriptionLinkedRecords(studentId, records = financeRecords) {
  if (!studentId) {
    return [];
  }

  return records.filter((record) => {
    if (record.relatedPaymentId || !isAltaInscriptionFinanceRecord(record)) {
      return false;
    }

    return (
      String(record.relatedStudentId || "").trim() === String(studentId).trim() ||
      String(record.relatedAltaId || "").trim() === String(studentId).trim()
    );
  });
}

function isAltaInscriptionRecordCancelled(record) {
  return Boolean(__veneziaGet(record, "cancelled"));
}

function isOperationalInscriptionRecordActive(record, studentsById = new Map(students.map((student) => [student.id, student]))) {
  if (!record || isAltaInscriptionRecordCancelled(record)) {
    return false;
  }

  const linkedStudentId = String(record.relatedStudentId || record.relatedAltaId || "").trim();
  if (!linkedStudentId) {
    return false;
  }

  const linkedStudent = studentsById.get(linkedStudentId);
  if (!linkedStudent || isStudentDeleted(linkedStudent)) {
    return false;
  }

  return true;
}

function getOperationalInscriptionRecords(records = financeRecords) {
  const studentsById = new Map(students.map((student) => [student.id, student]));

  return records
    .filter((record) => !record.relatedPaymentId && isAltaInscriptionFinanceRecord(record))
    .filter((record) => isOperationalInscriptionRecordActive(record, studentsById))
    .map(mapAltaInscriptionFinanceRecord);
}

function buildAltaInscriptionFinanceRecord(altaRecord, deltaInscripcion) {
  const currentUser = getCurrentInternalUser();

  return {
    id: createMiVeneziaCompatibleId(),
    fecha: getCurrentMexicoDateValue(),
    sucursal: altaRecord.sucursal || "",
    tipo: "Ingreso",
    categoria: "Inscripción",
    concepto: ALTA_INSCRIPTION_CONCEPT_LABEL,
    paymentConcept: ALTA_INSCRIPTION_CONCEPT_LABEL,
    source: ALTA_FINANCE_SOURCE,
    conceptKey: ALTA_INSCRIPTION_CONCEPT_KEY,
    alumna: altaRecord.nombre || "",
    monto: deltaInscripcion,
    metodoPago: altaRecord.metodoPago || "-",
    usuario: __veneziaGet(currentUser, "username") || altaRecord.usuarioAlta || "",
    observaciones: "Movimiento incremental generado desde Altas.",
    createdAt: new Date().toISOString(),
    reference: buildAltaInscriptionFinanceReference(altaRecord.id),
    relatedStudentId: altaRecord.id || "",
    relatedAltaId: altaRecord.id || "",
    cancelled: false,
    cancelledAt: "",
    cancelledBy: "",
    cancelledReason: "",
  };
}

async function invalidateAltaInscriptionRecordsForStudent(studentId, reason = "Alta eliminada") {
  const linkedRecords = getAltaInscriptionLinkedRecords(studentId);
  if (linkedRecords.length === 0) {
    return {
      synced: true,
      updatedCount: 0,
    };
  }

  let synced = true;
  let updatedCount = 0;
  const cancelledAt = new Date().toISOString();
  const cancelledBy = __veneziaGet(getCurrentInternalUser(), "id") || "";

  for (const record of linkedRecords) {
    if (isAltaInscriptionRecordCancelled(record)) {
      continue;
    }

    const saveResult = await saveFinanceRecord({
      ...record,
      cancelled: true,
      cancelledAt,
      cancelledBy,
      cancelledReason: reason,
    });

    if (!saveResult.synced) {
      synced = false;
      break;
    }

    updatedCount += 1;
  }

  return {
    synced,
    updatedCount,
  };
}

function getReconcilableInvalidAltaInscriptionRecords(records = financeRecords) {
  const studentsById = new Map(students.map((student) => [student.id, student]));

  return records.filter((record) => {
    if (record.relatedPaymentId || !isAltaInscriptionFinanceRecord(record) || isAltaInscriptionRecordCancelled(record)) {
      return false;
    }

    const linkedStudentId = String(record.relatedStudentId || record.relatedAltaId || "").trim();
    if (!linkedStudentId) {
      return true;
    }

    const linkedStudent = studentsById.get(linkedStudentId);
    return !linkedStudent || isStudentDeleted(linkedStudent);
  });
}

async function reconcileAltaInscriptionRecords() {
  const invalidRecords = getReconcilableInvalidAltaInscriptionRecords();
  if (invalidRecords.length === 0) {
    return {
      synced: true,
      updatedCount: 0,
    };
  }

  let synced = true;
  let updatedCount = 0;

  for (const record of invalidRecords) {
    const linkedStudentId = String(record.relatedStudentId || record.relatedAltaId || "").trim();
    const saveResult = await saveFinanceRecord({
      ...record,
      cancelled: true,
      cancelledAt: record.cancelledAt || new Date().toISOString(),
      cancelledBy: record.cancelledBy || "system",
      cancelledReason:
        record.cancelledReason ||
        (linkedStudentId ? "Alta eliminada o inactiva" : "Alta vinculada inexistente"),
    });

    if (!saveResult.synced) {
      synced = false;
      break;
    }

    updatedCount += 1;
  }

  return {
    synced,
    updatedCount,
  };
}

async function syncAltaInscriptionFinanceDelta(previousStudentRecord, nextStudentRecord) {
  const previousPaidAmount = parsePaymentAmount(__veneziaGet(previousStudentRecord, "cantidadPago"));
  const newPaidAmount = parsePaymentAmount(__veneziaGet(nextStudentRecord, "cantidadPago"));
  const deltaInscripcion = newPaidAmount - previousPaidAmount;

  if (!(deltaInscripcion > 0)) {
    if (deltaInscripcion < 0) {
      console.info("ALTA inscripción sin ajuste automático por delta negativo", {
        studentId: __veneziaGet(nextStudentRecord, "id") || "",
        previousPaidAmount,
        newPaidAmount,
        deltaInscripcion,
      });
    }

    return {
      synced: true,
      created: false,
      deltaInscripcion,
      previousPaidAmount,
      newPaidAmount,
    };
  }

  const financeRecord = buildAltaInscriptionFinanceRecord(nextStudentRecord, deltaInscripcion);
  const saveResult = await saveFinanceRecord(financeRecord);

  return {
    ...saveResult,
    created: saveResult.synced,
    deltaInscripcion,
    previousPaidAmount,
    newPaidAmount,
  };
}

function getLinkedPaymentFinanceRecords(paymentId, records = financeRecords, paymentIdAliases = [], options = {}) {
  const includeConceptRecords = __veneziaGet(options, "includeConceptRecords") !== false;
  const linkedPaymentIds = new Set(
    [paymentId, ...paymentIdAliases]
      .map((value) => String(value || "").trim())
      .filter(Boolean)
  );
  if (linkedPaymentIds.size === 0) {
    return [];
  }

  return records
    .filter((record) => linkedPaymentIds.has(String(__veneziaGet(record, "relatedPaymentId") || "").trim()))
    .filter((record) => includeConceptRecords || !isPaymentConceptFinanceRecord(record))
    .sort((left, right) => {
      const dateComparison = String(left.createdAt || "").localeCompare(String(right.createdAt || ""));
      if (dateComparison !== 0) {
        return dateComparison;
      }
      return String(left.id || "").localeCompare(String(right.id || ""));
    });
}

function getPaymentConceptFinanceRecords(paymentId, records = financeRecords, conceptKey = "") {
  const normalizedPaymentId = String(paymentId || "").trim();
  const normalizedConceptKey = String(conceptKey || "").trim();
  if (!normalizedPaymentId) {
    return [];
  }
  const expectedReference = normalizedConceptKey
    ? buildPaymentConceptFinanceReference(normalizedPaymentId, normalizedConceptKey)
    : "";

  return records
    .filter((record) => {
      const reference = String(__veneziaGet(record, "reference") || "").trim();
      if (expectedReference && reference === expectedReference) {
        return true;
      }
      return String(__veneziaGet(record, "relatedPaymentId") || "").trim() === normalizedPaymentId;
    })
    .filter((record) => {
      const recordConceptKey = getPaymentConceptKeyFromFinanceRecord(record);
      return recordConceptKey && (!normalizedConceptKey || recordConceptKey === normalizedConceptKey);
    })
    .sort((left, right) => {
      const dateComparison = String(left.createdAt || "").localeCompare(String(right.createdAt || ""));
      if (dateComparison !== 0) {
        return dateComparison;
      }
      return String(left.id || "").localeCompare(String(right.id || ""));
    });
}

function getPaymentConceptDetailLegacyAmount(paymentRecord, conceptDefinition) {
  const status = String(__veneziaGet(paymentRecord, conceptDefinition.key) || "").trim();
  if (!isEligiblePaymentStatus(status)) {
    return "";
  }

  const paidConcepts = getPaidPaymentConcepts(paymentRecord);
  const storedAmount = parsePaymentAmount(__veneziaGet(paymentRecord, "cantidadPagada"));
  if (paidConcepts.length === 1 && __veneziaGet(paidConcepts[0], "key") === conceptDefinition.key && storedAmount > 0) {
    return storedAmount;
  }

  const isMonthlyConcept = /^mensualidad\d+$/.test(conceptDefinition.key);
  const assignedMonthlyAmount = parsePaymentAmount(__veneziaGet(paymentRecord, "mensualidadPactada"));
  if (isMonthlyConcept && status === "Pagado" && assignedMonthlyAmount > 0) {
    return assignedMonthlyAmount;
  }

  return "";
}

function getPaymentConceptDetailFromSpecificFinance(paymentRecord, conceptDefinition, financeRecord) {
  const storedStatus = String(__veneziaGet(paymentRecord, conceptDefinition.key) || "").trim();
  const amount = parsePaymentAmount(__veneziaGet(financeRecord, "monto"));
  // "No aplica" lo marca Dirección a propósito (p. ej. alumna que no tramitará
  // certificado) y manda sobre lo que haya en Finanzas (CEO, 04/dic/2026).
  const status = isEligiblePaymentStatus(storedStatus) || storedStatus.toLowerCase() === "no aplica"
    ? storedStatus
    : amount > 0
      ? "Pagado"
      : storedStatus || "";

  return {
    conceptKey: conceptDefinition.key,
    label: conceptDefinition.label,
    movementLabel: conceptDefinition.movementLabel,
    status,
    amount,
    paymentMethod: __veneziaGet(financeRecord, "metodoPago") || "",
    paymentRealDate: normalizeLocalDateKey(__veneziaGet(financeRecord, "fecha")) || "",
    category: __veneziaGet(financeRecord, "categoria") || "",
    financeRecordId: __veneziaGet(financeRecord, "id") || "",
    reference:
      __veneziaGet(financeRecord, "reference") ||
      buildPaymentConceptFinanceReference(__veneziaGet(paymentRecord, "id"), conceptDefinition.key),
    source: "concept-finance",
    hasSpecificFinanceRecord: true,
  };
}

function getPaymentConceptDetailFromLegacy(paymentRecord, conceptDefinition) {
  const status = String(__veneziaGet(paymentRecord, conceptDefinition.key) || "").trim();
  const hasLegacyStatus = Boolean(status);

  return {
    conceptKey: conceptDefinition.key,
    label: conceptDefinition.label,
    movementLabel: conceptDefinition.movementLabel,
    status,
    amount: getPaymentConceptDetailLegacyAmount(paymentRecord, conceptDefinition),
    paymentMethod: "",
    paymentRealDate: "",
    category: getPaymentFinanceCategoryFromConcept(conceptDefinition.movementLabel),
    financeRecordId: "",
    reference: buildPaymentConceptFinanceReference(__veneziaGet(paymentRecord, "id"), conceptDefinition.key),
    source: hasLegacyStatus ? "legacy-payment" : "unknown",
    hasSpecificFinanceRecord: false,
  };
}

function getPaymentConceptDetails(paymentRecord, records = financeRecords) {
  return PAYMENT_CONCEPT_DETAIL_FIELDS.map((conceptDefinition) => {
    const specificFinanceRecord = getPaymentConceptFinanceRecords(
      __veneziaGet(paymentRecord, "id"),
      records,
      conceptDefinition.key
    )[0] || null;

    if (specificFinanceRecord) {
      return getPaymentConceptDetailFromSpecificFinance(paymentRecord, conceptDefinition, specificFinanceRecord);
    }

    return getPaymentConceptDetailFromLegacy(paymentRecord, conceptDefinition);
  });
}

function getPaymentConceptDetailsByKey(paymentConceptDetails = []) {
  return new Map(paymentConceptDetails.map((detail) => [detail.conceptKey, detail]));
}

function applyPaymentConceptDetailsToPaymentRecord(paymentRecord, paymentConceptDetails = getPaymentConceptDetails(paymentRecord)) {
  const nextRecord = { ...paymentRecord };
  paymentConceptDetails.forEach((detail) => {
    if (detail.source === "concept-finance" && detail.status) {
      nextRecord[detail.conceptKey] = detail.status;
    }
  });
  return nextRecord;
}

function getReconciledPaymentRealDate(record, linkedFinanceRecords = []) {
  if (!isRealPaidPaymentRecord(record)) {
    return "";
  }

  const storedDate = getStoredPaymentRealDate(record);
  return storedDate ? "" : getLegacyPaymentRealDateFallback(record, linkedFinanceRecords);
}

function getPaymentEffectiveDate(record, linkedFinanceRecords = []) {
  const storedRealDate = getStoredPaymentRealDate(record);
  if (storedRealDate) {
    return storedRealDate;
  }

  return getLegacyPaymentRealDateFallback(record, linkedFinanceRecords);
}

function getPaymentFinanceCategoryFromConcept(concept) {
  const normalizedConcept = normalizePaymentConceptText(concept);
  if (!normalizedConcept) {
    return "";
  }

  const hasMonthlyConcept =
    /\bmensualidad\b/.test(normalizedConcept) ||
    /\bmen\s*[1-5]\b/.test(normalizedConcept);
  if (hasMonthlyConcept) {
    return "Colegiatura";
  }

  if (/\binscripcion\b/.test(normalizedConcept)) {
    return "Inscripción";
  }

  const hasCertificateP1 =
    /\bc1\b/.test(normalizedConcept) ||
    /\bcertificado\s*p1\b/.test(normalizedConcept) ||
    /\bpago\s*c1\b/.test(normalizedConcept);
  const hasCertificateP2 =
    /\bc2\b/.test(normalizedConcept) ||
    /\bcertificado\s*p2\b/.test(normalizedConcept) ||
    /\bpago\s*c2\b/.test(normalizedConcept);

  if (hasCertificateP2 && !hasCertificateP1) {
    return "Certificado P2";
  }

  if (hasCertificateP1) {
    return "Certificado P1";
  }

  return "";
}

function getPaymentFinanceCategory(record) {
  const conceptCategory = getPaymentFinanceCategoryFromConcept(
    getSafeStoredPaymentConcept(record) || __veneziaGet(record, "paymentMovementConcept")
  );
  if (conceptCategory) {
    return conceptCategory;
  }

  if (isEligiblePaymentStatus(record.certificadoP1)) {
    return "Certificado P1";
  }

  if (isEligiblePaymentStatus(record.certificadoP2)) {
    return "Certificado P2";
  }

  if ([
    record.mensualidad1,
    record.mensualidad2,
    record.mensualidad3,
    record.mensualidad4,
    record.mensualidad5,
    record.mensualidad6,
  ].some(isEligiblePaymentStatus)) {
    return "Colegiatura";
  }

  return "Otro ingreso";
}

function buildPaymentFinanceRecord(paymentRecord, student, existingFinanceRecord = null) {
  const paymentConcept = resolvePaymentMovementConcept(paymentRecord, paymentRecord, existingFinanceRecord);
  const paymentCategory = getPaymentFinanceCategoryFromConcept(paymentConcept) || getPaymentFinanceCategory(paymentRecord);

  return {
    id: __veneziaGet(existingFinanceRecord, "id") || paymentRecord.id || createMiVeneziaCompatibleId(),
    fecha: getPaymentEffectiveDate(paymentRecord, existingFinanceRecord ? [existingFinanceRecord] : []),
    sucursal: student.sucursal || "",
    tipo: "Ingreso",
    categoria: paymentCategory,
    concepto: paymentConcept,
    paymentConcept,
    alumna: student.nombre || "",
    monto: parsePaymentAmount(paymentRecord.cantidadPagada),
    metodoPago: paymentRecord.metodoPago || "-",
    usuario: student.usuarioAlta || student.inscribio || "",
    observaciones: paymentRecord.observaciones || "",
    createdAt:
      __veneziaGet(existingFinanceRecord, "createdAt") ||
      paymentRecord.updatedAt ||
      paymentRecord.createdAt ||
      new Date().toISOString(),
    reference: buildPaymentFinanceReference(paymentRecord.id),
    relatedStudentId: paymentRecord.studentId || "",
    relatedPaymentId: paymentRecord.id,
  };
}

function buildPaymentConceptFinanceRecord(paymentRecord, student, paymentConceptDefinition, existingFinanceRecord = null) {
  const conceptKey = __veneziaGet(paymentConceptDefinition, "key") || "";
  const paymentConcept = __veneziaGet(paymentConceptDefinition, "movementLabel") ||
    __veneziaGet(paymentConceptDefinition, "label") ||
    "Pago registrado";
  const paymentCategory = getPaymentFinanceCategoryFromConcept(paymentConcept) || getPaymentFinanceCategory(paymentRecord);

  return {
    id: __veneziaGet(existingFinanceRecord, "id") || createMiVeneziaCompatibleId(),
    fecha: getPaymentEffectiveDate(paymentRecord, existingFinanceRecord ? [existingFinanceRecord] : []),
    sucursal: student.sucursal || "",
    tipo: "Ingreso",
    categoria: paymentCategory,
    concepto: paymentConcept,
    paymentConcept,
    source: "payment",
    conceptKey,
    alumna: student.nombre || "",
    monto: parsePaymentAmount(paymentRecord.cantidadPagada),
    metodoPago: paymentRecord.metodoPago || "-",
    usuario: student.usuarioAlta || student.inscribio || "",
    observaciones: paymentRecord.observaciones || "",
    createdAt:
      __veneziaGet(existingFinanceRecord, "createdAt") ||
      paymentRecord.updatedAt ||
      paymentRecord.createdAt ||
      new Date().toISOString(),
    reference: buildPaymentConceptFinanceReference(paymentRecord.id, conceptKey),
    relatedStudentId: paymentRecord.studentId || "",
    relatedPaymentId: paymentRecord.id,
  };
}

function isSamePaymentFinanceRecord(currentRecord, nextRecord) {
  return (
    String(__veneziaGet(currentRecord, "fecha") || "") === String(__veneziaGet(nextRecord, "fecha") || "") &&
    String(__veneziaGet(currentRecord, "sucursal") || "") === String(__veneziaGet(nextRecord, "sucursal") || "") &&
    String(__veneziaGet(currentRecord, "tipo") || "") === String(__veneziaGet(nextRecord, "tipo") || "") &&
    String(__veneziaGet(currentRecord, "categoria") || "") === String(__veneziaGet(nextRecord, "categoria") || "") &&
    String(__veneziaGet(currentRecord, "concepto") || "") === String(__veneziaGet(nextRecord, "concepto") || "") &&
    Number(__veneziaGet(currentRecord, "monto") || 0) === Number(__veneziaGet(nextRecord, "monto") || 0) &&
    String(__veneziaGet(currentRecord, "metodoPago") || "") === String(__veneziaGet(nextRecord, "metodoPago") || "") &&
    String(__veneziaGet(currentRecord, "usuario") || "") === String(__veneziaGet(nextRecord, "usuario") || "") &&
    String(__veneziaGet(currentRecord, "observaciones") || "") === String(__veneziaGet(nextRecord, "observaciones") || "") &&
    String(__veneziaGet(currentRecord, "paymentConcept") || "") === String(__veneziaGet(nextRecord, "paymentConcept") || "") &&
    String(__veneziaGet(currentRecord, "alumna") || "") === String(__veneziaGet(nextRecord, "alumna") || "") &&
    String(__veneziaGet(currentRecord, "reference") || "") === String(__veneziaGet(nextRecord, "reference") || "") &&
    String(__veneziaGet(currentRecord, "relatedStudentId") || "") === String(__veneziaGet(nextRecord, "relatedStudentId") || "") &&
    String(__veneziaGet(currentRecord, "relatedPaymentId") || "") === String(__veneziaGet(nextRecord, "relatedPaymentId") || "")
  );
}

async function deleteLinkedPaymentFinanceRecords(paymentId, options = {}) {
  const linkedRecords = getLinkedPaymentFinanceRecords(paymentId, financeRecords, [], options);
  let synced = true;

  for (const record of linkedRecords) {
    const deleteResult = await dataService.entities.financialMovements.deleteOne(record.id, { alertOnFailure: false });
    financeRecords = deleteResult.records;
    if (!deleteResult.synced) {
      synced = false;
      break;
    }
  }

  return {
    synced,
    deletedCount: linkedRecords.length,
  };
}

async function syncPaymentFinanceRecord(paymentRecord, { student: providedStudent = null, paymentIdAliases = [] } = {}) {
  const linkedRecords = getLinkedPaymentFinanceRecords(
    __veneziaGet(paymentRecord, "id"),
    financeRecords,
    paymentIdAliases,
    { includeConceptRecords: false }
  );
  const canonicalRecord = linkedRecords[0] || null;
  const student = providedStudent || getStudentById(__veneziaGet(paymentRecord, "studentId"));
  const isEligible = isPaymentEligibleForFinanceRecord(paymentRecord, student);

  if (!isEligible) {
    if (linkedRecords.length === 0) {
      return {
        synced: true,
        deleted: false,
      };
    }

    const deleteResult = await deleteLinkedPaymentFinanceRecords(paymentRecord.id, { includeConceptRecords: false });
    return {
      synced: deleteResult.synced,
      deleted: deleteResult.deletedCount > 0,
    };
  }

  const nextRecord = buildPaymentFinanceRecord(paymentRecord, student, canonicalRecord);
  if (!canonicalRecord || !isSamePaymentFinanceRecord(canonicalRecord, nextRecord)) {
    const saveResult = await saveFinanceRecord(nextRecord);
    if (!saveResult.synced) {
      return saveResult;
    }
  }

  let duplicatesRemoved = 0;
  for (const duplicateRecord of linkedRecords.slice(1)) {
    const deleteResult = await dataService.entities.financialMovements.deleteOne(duplicateRecord.id, { alertOnFailure: false });
    financeRecords = deleteResult.records;
    if (!deleteResult.synced) {
      return {
        synced: false,
        error: deleteResult.error,
      };
    }
    duplicatesRemoved += 1;
  }

  return {
    synced: true,
    record: nextRecord,
    duplicatesRemoved,
  };
}

async function syncPaymentConceptFinanceRecord(paymentRecord, { student: providedStudent = null, concept }) {
  const student = providedStudent || getStudentById(__veneziaGet(paymentRecord, "studentId"));
  const isEligible = isPaymentEligibleForFinanceRecord(paymentRecord, student);
  if (!isEligible || !concept) {
    return {
      synced: true,
      skipped: true,
    };
  }

  const existingFinanceRecords = getPaymentConceptFinanceRecords(paymentRecord.id, financeRecords, concept.key);
  const existingFinanceRecord = existingFinanceRecords[0] || null;
  const nextRecord = buildPaymentConceptFinanceRecord(paymentRecord, student, concept, existingFinanceRecord);
  let savedRecord = existingFinanceRecord || nextRecord;
  if (!existingFinanceRecord || !isSamePaymentFinanceRecord(existingFinanceRecord, nextRecord)) {
    const saveResult = await saveFinanceRecord(nextRecord);
    if (!saveResult.synced) {
      return saveResult;
    }
    savedRecord = saveResult.record || nextRecord;
  }

  let duplicatesRemoved = 0;
  for (const duplicateRecord of existingFinanceRecords.slice(1)) {
    const deleteResult = await dataService.entities.financialMovements.deleteOne(duplicateRecord.id, { alertOnFailure: false });
    financeRecords = deleteResult.records;
    if (!deleteResult.synced) {
      return {
        synced: false,
        error: deleteResult.error,
        record: savedRecord,
        duplicatesRemoved,
      };
    }
    duplicatesRemoved += 1;
  }

  return {
    synced: true,
    record: savedRecord,
    duplicatesRemoved,
  };
}

async function syncChangedPaymentConceptFinanceRecords(paymentRecord, { student: providedStudent = null, changedConcepts = [] } = {}) {
  const records = [];
  let duplicatesRemoved = 0;

  for (const concept of changedConcepts) {
    const syncResult = await syncPaymentConceptFinanceRecord(paymentRecord, {
      student: providedStudent,
      concept,
    });
    if (!syncResult.synced) {
      return syncResult;
    }
    if (syncResult.record) {
      records.push(syncResult.record);
    }
    duplicatesRemoved += syncResult.duplicatesRemoved || 0;
  }

  return {
    synced: true,
    record: records[0] || null,
    records,
    duplicatesRemoved,
  };
}

function getPaymentAutoSyncConceptKey(record) {
  return normalizePaymentConceptText(
    getSafeStoredPaymentConcept(record) ||
      resolvePaymentMovementConcept(record, record, null) ||
      getPaymentMovementConceptLabels(record).join(" + ")
  );
}

function getPaymentAutoSyncSignature(record) {
  return {
    studentId: String(__veneziaGet(record, "studentId") || "").trim(),
    concept: getPaymentAutoSyncConceptKey(record),
    amount: parsePaymentAmount(__veneziaGet(record, "cantidadPagada")),
    paymentRealDate: getStoredPaymentRealDate(record),
  };
}

function getLatestRemotePaymentByStudentId(studentId, remoteRecords = paymentRecords) {
  const normalizedStudentId = String(studentId || "").trim();
  if (!normalizedStudentId) {
    return null;
  }

  return (
    remoteRecords
      .filter(
        (remoteRecord) =>
          isUuidValue(__veneziaGet(remoteRecord, "id")) &&
          String(__veneziaGet(remoteRecord, "studentId") || "").trim() === normalizedStudentId
      )
      .sort((left, right) =>
        String(__veneziaGet(right, "updatedAt") || __veneziaGet(right, "createdAt") || "").localeCompare(
          String(__veneziaGet(left, "updatedAt") || __veneziaGet(left, "createdAt") || "")
        )
      )[0] || null
  );
}

function getNonEmptyPaymentMergeValue(record, field) {
  const value = __veneziaGet(record, field);
  return String(__veneziaCoalesce(value, "")).trim();
}

function mergePaymentStatusForStudentSync(remoteRecord, localRecord, field) {
  const remoteValue = getNonEmptyPaymentMergeValue(remoteRecord, field);
  const localValue = getNonEmptyPaymentMergeValue(localRecord, field);

  if (remoteValue === "Pagado" && localValue !== "Pagado") {
    return remoteValue;
  }
  if (isEligiblePaymentStatus(localValue)) {
    return localValue;
  }
  if (isEligiblePaymentStatus(remoteValue)) {
    return remoteValue;
  }
  return localValue || remoteValue;
}

function getLocalPaymentConceptForStudentSync(localRecord) {
  const storedConcept = getSafeStoredPaymentConcept(localRecord);
  if (storedConcept) {
    return storedConcept;
  }

  return getPaymentMovementConceptLabels(localRecord).join(" + ");
}

function mergeRemotePaymentWithLocalFallback(remoteRecord, localRecord) {
  if (!remoteRecord) {
    return { ...localRecord };
  }

  const now = new Date().toISOString();
  const mergedRecord = {
    ...remoteRecord,
    id: remoteRecord.id,
    studentId: remoteRecord.studentId || localRecord.studentId || "",
    createdAt: remoteRecord.createdAt || localRecord.createdAt || now,
    updatedAt: now,
  };

  [
    "mensualidadPactada",
    "pagosPendientes",
    "metodoPago",
    "reportes",
    "observaciones",
    "lastMonthlyPaymentStatus",
    "continuityStatus",
    "nextCourse",
    "nextCourseStartDate",
    "lifecycleStatus",
    "mesPago",
  ].forEach((field) => {
    const localValue = getNonEmptyPaymentMergeValue(localRecord, field);
    if (localValue) {
      mergedRecord[field] = localRecord[field];
    }
  });

  BALANCE_PAYMENT_CONCEPT_FIELDS.forEach(({ key }) => {
    mergedRecord[key] = mergePaymentStatusForStudentSync(remoteRecord, localRecord, key);
  });

  if (parsePaymentAmount(__veneziaGet(localRecord, "cantidadPagada")) > 0) {
    mergedRecord.cantidadPagada = localRecord.cantidadPagada;
  }

  const localPaymentRealDate = getStoredPaymentRealDate(localRecord);
  const remotePaymentRealDate = getStoredPaymentRealDate(remoteRecord);
  if (localPaymentRealDate) {
    mergedRecord.paymentRealDate = localPaymentRealDate;
  } else if (remotePaymentRealDate) {
    mergedRecord.paymentRealDate = remotePaymentRealDate;
  } else {
    mergedRecord.paymentRealDate = remoteRecord.paymentRealDate || "";
  }

  const localPaymentConcept = getLocalPaymentConceptForStudentSync(localRecord);
  if (localPaymentConcept) {
    mergedRecord.paymentMovementConcept = localPaymentConcept;
  } else if (!mergedRecord.paymentMovementConcept) {
    mergedRecord.paymentMovementConcept = remoteRecord.paymentMovementConcept || "";
  }

  return mergedRecord;
}

function findRemotePaymentMatchForLocalFallback(localRecord, remoteRecords = paymentRecords) {
  const localId = String(__veneziaGet(localRecord, "id") || "").trim();
  if (localId) {
    const exactMatch = findExactRemotePaymentMatchById(localId, remoteRecords);
    if (exactMatch) {
      return exactMatch;
    }
  }

  const studentMatch = getLatestRemotePaymentByStudentId(__veneziaGet(localRecord, "studentId"), remoteRecords);
  if (studentMatch) {
    return studentMatch;
  }

  const localSignature = getPaymentAutoSyncSignature(localRecord);
  if (
    !localSignature.studentId ||
    !localSignature.concept ||
    !(localSignature.amount > 0) ||
    !localSignature.paymentRealDate
  ) {
    return null;
  }

  return (
    remoteRecords.find((remoteRecord) => {
      const remoteSignature = getPaymentAutoSyncSignature(remoteRecord);
      return (
        remoteSignature.studentId === localSignature.studentId &&
        remoteSignature.concept === localSignature.concept &&
        remoteSignature.amount === localSignature.amount &&
        remoteSignature.paymentRealDate === localSignature.paymentRealDate
      );
    }) || null
  );
}

function findExactRemotePaymentMatchById(paymentId, remoteRecords = paymentRecords) {
  const normalizedPaymentId = String(paymentId || "").trim();
  if (!normalizedPaymentId) {
    return null;
  }

  return (
    remoteRecords.find((remoteRecord) => String(__veneziaGet(remoteRecord, "id") || "").trim() === normalizedPaymentId) ||
    null
  );
}

function isLocalPaymentFallbackCandidate(localRecord, remoteRecords = paymentRecords) {
  if (!__veneziaGet(localRecord, "studentId")) {
    return false;
  }

  return !findExactRemotePaymentMatchById(__veneziaGet(localRecord, "id"), remoteRecords);
}

// Un pago que no se pudo guardar se reintenta solo si es reciente (menos de
// 48 h). Copias viejas guardadas en un navegador ya no se suben solas: se
// revisan desde Herramientas de Dirección (Blindaje Etapa 0, 04/dic/2026).
const LOCAL_PAYMENT_AUTO_SYNC_MAX_AGE_MS = 48 * 60 * 60 * 1000;

function isRecentLocalPaymentFallback(record, now = Date.now()) {
  const stamp = Date.parse(
    __veneziaGet(record, "localSyncAttemptedAt") || __veneziaGet(record, "updatedAt") || __veneziaGet(record, "createdAt") || ""
  );
  return Number.isFinite(stamp) && now - stamp <= LOCAL_PAYMENT_AUTO_SYNC_MAX_AGE_MS;
}

function getStaleLocalPaymentFallbacks(remoteRecords = paymentRecords) {
  const localRecords = dataService.entities.payments.getAll(() => []);
  return localRecords.filter(
    (record) => isLocalPaymentFallbackCandidate(record, remoteRecords) && !isRecentLocalPaymentFallback(record)
  );
}

function getLocalPaymentFallbackCandidates(remoteRecords = paymentRecords) {
  const localRecords = dataService.entities.payments.getAll(() => []);
  return localRecords.filter(
    (record) => isLocalPaymentFallbackCandidate(record, remoteRecords) && isRecentLocalPaymentFallback(record)
  );
}

function prepareLocalPaymentFallbackForSync(record, existingRemoteRecord = null) {
  const baseRecord = existingRemoteRecord
    ? mergeRemotePaymentWithLocalFallback(existingRemoteRecord, record)
    : record;
  const nextRecord = {
    ...baseRecord,
    id: existingRemoteRecord
      ? existingRemoteRecord.id
      : isUuidValue(__veneziaGet(record, "id"))
        ? record.id
        : createPaymentUuid(),
    studentId: __veneziaGet(existingRemoteRecord, "studentId") || __veneziaGet(record, "studentId") || "",
    updatedAt: new Date().toISOString(),
  };

  if (!nextRecord.createdAt) {
    nextRecord.createdAt = nextRecord.updatedAt;
  }

  delete nextRecord.localSyncStatus;
  delete nextRecord.localSyncError;
  delete nextRecord.localSyncErrorCode;
  delete nextRecord.localSyncAttemptedAt;
  delete nextRecord.localSyncPayloadSummary;

  return nextRecord;
}

function getPaymentAutoSyncStudentName(record) {
  return __veneziaGet(getStudentById(__veneziaGet(record, "studentId")), "nombre") || "Alumna/o sin identificar";
}

function getPaymentAutoSyncErrorText(error, fallback = "Error desconocido") {
  if (!error) {
    return fallback;
  }

  const parts = [
    __veneziaGet(error, "code"),
    __veneziaGet(error, "message"),
    __veneziaGet(error, "details"),
    __veneziaGet(error, "hint"),
    __veneziaGet(error, "status") ? `status ${__veneziaGet(error, "status")}` : "",
  ]
    .map((part) => String(part || "").trim())
    .filter(Boolean);
  return parts.length > 0 ? parts.join(" | ") : String(error);
}

function getPaymentAutoSyncRecordSummary(record, payload = null) {
  return {
    alumna: getPaymentAutoSyncStudentName(record),
    studentId: __veneziaGet(record, "studentId") || "",
    paymentId: __veneziaGet(record, "id") || "",
    paymentIdIsUuid: isUuidValue(__veneziaGet(record, "id")),
    concepto:
      getSafeStoredPaymentConcept(record) ||
      resolvePaymentMovementConcept(record, record, null) ||
      getPaymentMovementConceptLabels(record).join(" + ") ||
      "",
    cantidad: __veneziaGet(record, "cantidadPagada") || "",
    metodo: __veneziaGet(record, "metodoPago") || "",
    paymentRealDate: getStoredPaymentRealDate(record),
    payload,
  };
}

function buildPaymentAutoSyncFailureRecord(record, { stage, message = "", error = null, payload = null } = {}) {
  const errorText = message || getPaymentAutoSyncErrorText(error);
  return {
    ...record,
    localSyncStatus: "pending",
    localSyncStage: stage || "unknown",
    localSyncError: errorText,
    localSyncErrorCode: __veneziaGet(error, "code") || "",
    localSyncAttemptedAt: new Date().toISOString(),
    localSyncPayloadSummary: payload || __veneziaGet(record, "localSyncPayloadSummary") || null,
  };
}

function getPaymentAutoSyncFailureLine(failureRecord) {
  const summary = getPaymentAutoSyncRecordSummary(failureRecord, __veneziaGet(failureRecord, "localSyncPayloadSummary") || null);
  const stage = __veneziaGet(failureRecord, "localSyncStage") || "auto-sync";
  const error = __veneziaGet(failureRecord, "localSyncError") || "Error desconocido";
  return `${summary.alumna}: ${stage} - ${error}`;
}

function showPaymentAutoSyncFailureMessage(failedLocalRecords = [], financeFailures = []) {
  const lines = failedLocalRecords.map(getPaymentAutoSyncFailureLine).concat(financeFailures.map((failure) => failure.message));
  if (lines.length === 0) {
    return;
  }

  const visibleLines = lines.slice(0, 4);
  const remainingCount = lines.length - visibleLines.length;
  const suffix = remainingCount > 0 ? `\n- ${remainingCount} pago(s) más con error en consola.` : "";
  showPaymentAutoSyncMessage(
    `Pagos no sincronizados:\n- ${visibleLines.join("\n- ")}${suffix}`,
    "error"
  );
}

function rewritePaymentLocalCacheAfterAutoSync(remoteRecords, failedLocalRecords = []) {
  if (typeof dataService.entities.payments.setLocalCache === "function") {
    dataService.entities.payments.setLocalCache([...failedLocalRecords, ...remoteRecords]);
    return;
  }

  dataService.entities.payments.setAll([...failedLocalRecords, ...remoteRecords]);
}

function showPaymentAutoSyncMessage(message, tone = "success") {
  if (!message || typeof document === "undefined") {
    return;
  }

  let notice = document.getElementById("paymentsAutoSyncNotice");
  if (!notice) {
    notice = document.createElement("div");
    notice.id = "paymentsAutoSyncNotice";
    notice.setAttribute("role", "status");
    notice.setAttribute("aria-live", "polite");
    document.body.appendChild(notice);
  }

  const isError = tone === "error";
  notice.textContent = message;
  Object.assign(notice.style, {
    position: "fixed",
    right: "18px",
    bottom: "18px",
    zIndex: "9999",
    maxWidth: "360px",
    padding: "10px 12px",
    borderRadius: "8px",
    border: `1px solid ${isError ? "#b45309" : "#2f7d55"}`,
    background: isError ? "#fff7ed" : "#f0fdf4",
    color: isError ? "#7c2d12" : "#14532d",
    boxShadow: "0 10px 30px rgba(36, 24, 10, 0.16)",
    fontSize: "13px",
    lineHeight: "1.35",
    whiteSpace: "pre-line",
  });
  notice.hidden = false;

  if (paymentAutoSyncNoticeTimer) {
    window.clearTimeout(paymentAutoSyncNoticeTimer);
  }
  paymentAutoSyncNoticeTimer = window.setTimeout(() => {
    notice.hidden = true;
    paymentAutoSyncNoticeTimer = null;
  }, 5200);
}

async function autoSyncLocalPaymentFallbacks({ showMessage = false } = {}) {
  if (!dataService.supabaseReady) {
    return {
      changed: false,
      syncedCount: 0,
      skippedCount: 0,
      failedCount: 0,
    };
  }

  if (paymentLocalAutoSyncPromise) {
    return paymentLocalAutoSyncPromise;
  }

  paymentLocalAutoSyncPromise = (async () => {
    const remoteRecords = paymentRecords.filter((record) => isUuidValue(__veneziaGet(record, "id")));
    const candidates = getLocalPaymentFallbackCandidates(remoteRecords);
    if (candidates.length === 0) {
      return {
        changed: false,
        syncedCount: 0,
        skippedCount: 0,
        failedCount: 0,
      };
    }

    const failedLocalRecords = [];
    let syncedCount = 0;
    let skippedCount = 0;
    const financeFailures = [];

    console.info("Auto-sync de pagos locales pendiente iniciado.", {
      pendingCount: candidates.length,
      localKey: __veneziaGet(dataService, "keys.payments") || "venezia-one-v2-pagos",
    });

    const isDuplicateStudentPaymentError = (error) =>
      String(__veneziaGet(error, "code") || "").trim() === "23505" &&
      String(
        __veneziaGet(error, "message") ||
          __veneziaGet(error, "details") ||
          __veneziaGet(error, "hint") ||
          ""
      ).includes("student_payments_student_id_key");

    for (const localRecord of candidates) {
      console.info("Auto-sync pago local pendiente detectado.", getPaymentAutoSyncRecordSummary(localRecord));

      const existingRemoteRecord = findRemotePaymentMatchForLocalFallback(localRecord, paymentRecords);
      if (existingRemoteRecord) {
        console.info("Auto-sync pago local usara registro remoto existente por studentId.", {
          local: getPaymentAutoSyncRecordSummary(localRecord),
          remote: getPaymentAutoSyncRecordSummary(existingRemoteRecord),
        });
      }

      let syncRecord = prepareLocalPaymentFallbackForSync(localRecord, existingRemoteRecord);
      if (isRealPaidPaymentRecord(syncRecord) && !getStoredPaymentRealDate(syncRecord)) {
        const failureRecord = buildPaymentAutoSyncFailureRecord(localRecord, {
          stage: "validacion",
          message: "Falta Fecha real de pago; no se sincronizó automáticamente para evitar moverlo a una fecha incorrecta.",
          payload: buildPaymentSupabasePayload(syncRecord),
        });
        console.warn("Auto-sync pago local detenido por datos incompletos.", getPaymentAutoSyncRecordSummary(failureRecord, failureRecord.localSyncPayloadSummary));
        failedLocalRecords.push(failureRecord);
        continue;
      }

      let paymentPayload = buildPaymentSupabasePayload(syncRecord);
      console.info("Auto-sync intentando student_payments.", getPaymentAutoSyncRecordSummary(syncRecord, paymentPayload));
      let paymentSaveResult = await savePaymentRecord(syncRecord);
      if (!paymentSaveResult.synced && isDuplicateStudentPaymentError(paymentSaveResult.error)) {
        try {
          const refreshedRemoteRecords = await dataService.entities.payments.getRemoteRecords();
          const duplicateRemoteRecord = findRemotePaymentMatchForLocalFallback(localRecord, refreshedRemoteRecords);
          if (duplicateRemoteRecord) {
            syncRecord = prepareLocalPaymentFallbackForSync(localRecord, duplicateRemoteRecord);
            paymentPayload = buildPaymentSupabasePayload(syncRecord);
            console.warn("Auto-sync recuperando 23505 con registro remoto por studentId.", {
              local: getPaymentAutoSyncRecordSummary(localRecord),
              remote: getPaymentAutoSyncRecordSummary(duplicateRemoteRecord),
              retryPayload: paymentPayload,
            });
            paymentSaveResult = await savePaymentRecord(syncRecord);
          }
        } catch (retryLookupError) {
          console.error("No se pudo buscar pago remoto por studentId despues de 23505.", retryLookupError);
        }
      }
      if (!paymentSaveResult.synced) {
        const failureRecord = buildPaymentAutoSyncFailureRecord(paymentSaveResult.record || syncRecord, {
          stage: "student_payments",
          error: paymentSaveResult.error,
          payload: __veneziaGet(__veneziaGet(__veneziaGet(paymentSaveResult, "response"), "payload"), 0) || paymentPayload,
        });
        console.error("Auto-sync fallo en student_payments.", {
          summary: getPaymentAutoSyncRecordSummary(failureRecord, failureRecord.localSyncPayloadSummary),
          error: paymentSaveResult.error,
          response: paymentSaveResult.response || null,
        });
        failedLocalRecords.push(failureRecord);
        continue;
      }

      const savedPaymentRecord = paymentSaveResult.record;
      const savedPaymentIndex = paymentRecords.findIndex((record) => record.id === savedPaymentRecord.id);
      if (savedPaymentIndex >= 0) {
        paymentRecords[savedPaymentIndex] = savedPaymentRecord;
      } else {
        paymentRecords.unshift(savedPaymentRecord);
      }

      if (isRealPaidPaymentRecord(savedPaymentRecord)) {
        const financeSyncResult = await syncPaymentFinanceRecord(savedPaymentRecord, {
          student: getStudentById(savedPaymentRecord.studentId),
          paymentIdAliases: [__veneziaGet(localRecord, "id")].filter(Boolean),
        });
        if (!financeSyncResult.synced) {
          const financeMessage = `${getPaymentAutoSyncStudentName(savedPaymentRecord)}: finance_record - ${getPaymentAutoSyncErrorText(
            financeSyncResult.error
          )}`;
          financeFailures.push({
            paymentId: savedPaymentRecord.id,
            studentId: savedPaymentRecord.studentId,
            message: financeMessage,
          });
          console.error("Pago local sincronizado, pero falló su reflejo financiero.", {
            paymentId: savedPaymentRecord.id,
            studentId: savedPaymentRecord.studentId,
            error: financeSyncResult.error,
          });
        }
      }

      syncedCount += 1;
    }

    let latestRemotePaymentRecords = paymentRecords.filter((record) => isUuidValue(__veneziaGet(record, "id")));
    try {
      latestRemotePaymentRecords = await dataService.entities.payments.getRemoteRecords();
      paymentRecords = latestRemotePaymentRecords;
    } catch (error) {
      console.error("No se pudo confirmar pagos remotos tras auto-sync.", error);
    }

    rewritePaymentLocalCacheAfterAutoSync(latestRemotePaymentRecords, failedLocalRecords);

    if (showMessage) {
      if (syncedCount > 0 || skippedCount > 0) {
        showPaymentAutoSyncMessage(
          `Se sincronizaron ${syncedCount + skippedCount} pagos pendientes.`,
          "success"
        );
      }
      if (failedLocalRecords.length > 0 || financeFailures.length > 0) {
        showPaymentAutoSyncFailureMessage(failedLocalRecords, financeFailures);
      }
    }

    return {
      changed: syncedCount > 0 || skippedCount > 0 || failedLocalRecords.length > 0,
      syncedCount,
      skippedCount,
      failedCount: failedLocalRecords.length + financeFailures.length,
    };
  })().finally(() => {
    paymentLocalAutoSyncPromise = null;
  });

  return paymentLocalAutoSyncPromise;
}

function mapLinkedPaymentFinanceRecord(record) {
  return {
    ...record,
    sourceType: "payment",
    sourceRecordId: record.relatedPaymentId || record.id,
    sourceStudentId: record.relatedStudentId || "",
  };
}

function getDerivedFinanceIncomeRecords(linkedPaymentIds = new Set()) {
  const studentsById = new Map(students.map((student) => [student.id, student]));

  return paymentRecords
    .map((record) => {
      const student = studentsById.get(record.studentId);
      if (linkedPaymentIds.has(record.id) || !isPaymentEligibleForFinanceRecord(record, student)) {
        return null;
      }

      return {
        id: `payment:${record.id}`,
        sourceType: "payment",
        sourceRecordId: record.id,
        sourceStudentId: record.studentId,
        fecha: getPaymentEffectiveDate(record),
        sucursal: student.sucursal || "",
        tipo: "Ingreso",
        categoria: getPaymentFinanceCategory(record),
        concepto: resolvePaymentMovementConcept(record, record, null),
        paymentConcept: normalizePaymentMovementConcept(record.paymentMovementConcept),
        alumna: student.nombre || "",
        monto: parsePaymentAmount(record.cantidadPagada),
        metodoPago: record.metodoPago || "-",
        usuario: student.usuarioAlta || student.inscribio || "",
        observaciones: record.observaciones || "",
        createdAt: record.createdAt || record.updatedAt || "",
        updatedAt: record.updatedAt || record.createdAt || "",
      };
    })
    .filter(Boolean);
}

function getBalanceExpenseFinanceRecordByExpenseId(expenseId) {
  const normalizedId = String(expenseId || "").trim();
  if (!normalizedId) {
    return null;
  }

  const expectedReference = buildBalanceExpenseFinanceReference(normalizedId);
  return (
    financeRecords.find((record) => {
      if (!isBalanceExpenseFinanceRecord(record)) {
        return false;
      }

      const reference = String(record.reference || "").trim();
      return (
        reference === expectedReference ||
        getBalanceExpenseIdFromFinanceReference(reference) === normalizedId ||
        String(record.id || "").trim() === normalizedId
      );
    }) || null
  );
}

function getBalanceExpenseRecordById(expenseId) {
  const normalizedId = String(expenseId || "").trim();
  if (!normalizedId) {
    return null;
  }

  const record =
    getCentralFinanceRecords().find((item) => {
      if (item.sourceType !== "balance-expense" || item.tipo !== "Egreso") {
        return false;
      }

      return String(item.sourceRecordId || item.id || "").trim() === normalizedId;
    }) || null;

  if (!record) {
    return null;
  }

  return {
    id: record.sourceRecordId || record.id,
    fecha: record.fecha,
    nombreGasto: record.nombreGasto || record.concepto || "",
    cantidad: Number(record.cantidad || 0),
    costoUnitario: Number(record.costoUnitario || 0),
    total: Number(record.monto || 0),
    responsableGasto: record.responsableGasto || record.usuario || "",
    nota: record.observaciones || "",
    sucursal: record.sucursal || "",
    createdAt: record.createdAt || "",
  };
}

function buildBalanceExpenseFinanceRecord(expenseData, existingFinanceRecord = null) {
  const expenseId = String(expenseData.id || getBalanceExpenseIdFromFinanceReference(__veneziaGet(existingFinanceRecord, "reference")) || "").trim() || createMiVeneziaCompatibleId();
  const financeRecordId =
    __veneziaGet(existingFinanceRecord, "id") ||
    (isUuidValue(expenseId) ? expenseId : createMiVeneziaCompatibleId());
  const expenseConcept = String(expenseData.nombreGasto || __veneziaGet(existingFinanceRecord, "concepto") || "Egreso manual").trim();

  return {
    id: financeRecordId,
    fecha: normalizeLocalDateKey(expenseData.fecha) || String(expenseData.fecha || "").trim(),
    sucursal: expenseData.sucursal || "",
    tipo: "Egreso",
    categoria: "Otro egreso",
    concepto: expenseConcept,
    paymentConcept: expenseConcept,
    source: BALANCE_FINANCE_SOURCE,
    conceptKey: BALANCE_EXPENSE_CONCEPT_KEY,
    alumna: "",
    monto: Number(expenseData.total || 0),
    metodoPago: "N/A",
    usuario: expenseData.responsableGasto || __veneziaGet(existingFinanceRecord, "usuario") || "",
    observaciones: buildBalanceExpenseDetails(expenseData),
    createdAt: __veneziaGet(existingFinanceRecord, "createdAt") || expenseData.createdAt || new Date().toISOString(),
    reference: buildBalanceExpenseFinanceReference(expenseId),
    relatedStudentId: "",
    relatedPaymentId: "",
    relatedAltaId: "",
    cancelled: false,
    cancelledAt: "",
    cancelledBy: "",
    cancelledReason: "",
  };
}

async function saveBalanceExpenseRecord(expenseData) {
  const existingFinanceRecord = getBalanceExpenseFinanceRecordByExpenseId(expenseData.id);
  const financeRecord = buildBalanceExpenseFinanceRecord(expenseData, existingFinanceRecord);
  const saveResult = await saveFinanceRecord(financeRecord);

  if (!saveResult.synced) {
    return saveResult;
  }

  balanceExpenses = balanceExpenses.filter((record) => record.id !== expenseData.id);
  saveBalanceExpensesCollection();
  return saveResult;
}

async function deleteBalanceExpenseRecord(expenseId) {
  const existingFinanceRecord = getBalanceExpenseFinanceRecordByExpenseId(expenseId);
  if (existingFinanceRecord) {
    const deleteResult = await dataService.entities.financialMovements.deleteOne(existingFinanceRecord.id, {
      alertOnFailure: false,
    });

    if (!deleteResult.synced) {
      return deleteResult;
    }

    financeRecords = deleteResult.records;
  }

  balanceExpenses = balanceExpenses.filter((record) => record.id !== expenseId);
  saveBalanceExpensesCollection();

  return {
    records: financeRecords,
    synced: true,
    error: null,
  };
}

async function syncLocalBalanceExpensesToFinanceRecords({ silent = true } = {}) {
  if (!Array.isArray(balanceExpenses) || balanceExpenses.length === 0) {
    return {
      synced: true,
      migrated: 0,
      skipped: 0,
      failed: 0,
    };
  }

  let migrated = 0;
  let skipped = 0;
  let failed = 0;

  for (const expense of [...balanceExpenses]) {
    if (getBalanceExpenseFinanceRecordByExpenseId(expense.id)) {
      balanceExpenses = balanceExpenses.filter((record) => record.id !== expense.id);
      skipped += 1;
      continue;
    }

    const amount = Number(expense.total || 0);
    if (!expense.fecha || !(amount > 0)) {
      failed += 1;
      continue;
    }

    const saveResult = await saveBalanceExpenseRecord(expense);
    if (saveResult.synced) {
      migrated += 1;
    } else {
      failed += 1;
      console.warn("No se pudo migrar egreso local de Balance a Supabase.", {
        expenseId: expense.id || "",
        error: saveResult.error,
      });
    }
  }

  saveBalanceExpensesCollection();

  if (!silent && failed > 0) {
    alert("Algunos egresos locales de Balance no pudieron sincronizarse con Supabase. Revisa la consola para el detalle.");
  }

  return {
    synced: failed === 0,
    migrated,
    skipped,
    failed,
  };
}

function getDerivedFinanceExpenseRecords(existingExpenseIds = new Set()) {
  return balanceExpenses
    .map((record) => {
      const monto = Number(record.total || 0);
      if (!record.fecha || !(monto > 0)) {
        return null;
      }

      if (existingExpenseIds.has(record.id)) {
        return null;
      }

      return {
        id: `balance-expense:${record.id}`,
        sourceType: "balance-expense",
        sourceRecordId: record.id,
        fecha: record.fecha,
        sucursal: record.sucursal || "",
        tipo: "Egreso",
        categoria: "Otro egreso",
        concepto: record.nombreGasto || "Egreso manual",
        monto,
        metodoPago: "N/A",
        reference: buildBalanceExpenseFinanceReference(record.id),
        source: BALANCE_FINANCE_SOURCE,
        conceptKey: BALANCE_EXPENSE_CONCEPT_KEY,
        usuario: record.responsableGasto || "",
        observaciones: record.nota || "",
        cantidad: Number(record.cantidad || 0),
        costoUnitario: Number(record.costoUnitario || 0),
        nombreGasto: record.nombreGasto || "",
        responsableGasto: record.responsableGasto || "",
        createdAt: record.createdAt || "",
      };
    })
    .filter(Boolean);
}

function getCentralFinanceRecords() {
  const linkedPaymentFinanceRecords = financeRecords
    .filter((record) => record.relatedPaymentId)
    .map(mapLinkedPaymentFinanceRecord);
  const linkedPaymentIds = new Set(
    linkedPaymentFinanceRecords
      .map((record) => record.sourceRecordId)
      .filter(Boolean)
  );
  const balanceExpenseFinanceRecords = financeRecords
    .filter(isBalanceExpenseFinanceRecord)
    .map(mapBalanceExpenseFinanceRecord);
  const balanceExpenseIds = new Set(
    balanceExpenseFinanceRecords
      .map((record) => record.sourceRecordId)
      .filter(Boolean)
  );
  const nativeFinanceRecords = financeRecords.filter(
    (record) =>
      !record.relatedPaymentId &&
      !isAltaInscriptionFinanceRecord(record) &&
      !isBalanceExpenseFinanceRecord(record) &&
      record.sourceType !== "payment" &&
      record.sourceType !== "balance-expense" &&
      !String(record.id || "").startsWith("payment:") &&
      !String(record.id || "").startsWith("balance-expense:")
  );

  return nativeFinanceRecords.concat(
    linkedPaymentFinanceRecords,
    getDerivedFinanceIncomeRecords(linkedPaymentIds),
    balanceExpenseFinanceRecords,
    getDerivedFinanceExpenseRecords(balanceExpenseIds)
  );
}

function auditPaymentFinanceLinks({
  payments = paymentRecords,
  finance = financeRecords,
  studentsList = students,
} = {}) {
  const paymentsById = new Map(payments.map((record) => [record.id, record]));
  const studentsById = new Map(studentsList.map((student) => [student.id, student]));
  const linkedFinanceByPaymentId = new Map();
  const legacyLinkedFinanceByPaymentId = new Map();

  finance
    .filter((record) => record.relatedPaymentId)
    .forEach((record) => {
      const bucket = linkedFinanceByPaymentId.get(record.relatedPaymentId) || [];
      bucket.push(record);
      linkedFinanceByPaymentId.set(record.relatedPaymentId, bucket);

      if (!isPaymentConceptFinanceRecord(record)) {
        const legacyBucket = legacyLinkedFinanceByPaymentId.get(record.relatedPaymentId) || [];
        legacyBucket.push(record);
        legacyLinkedFinanceByPaymentId.set(record.relatedPaymentId, legacyBucket);
      }
    });

  const missingLinkedFinance = payments.filter(
    (record) =>
      isPaymentEligibleForFinanceRecord(record, studentsById.get(record.studentId)) &&
      (linkedFinanceByPaymentId.get(record.id) || []).length === 0
  );
  const duplicateLinkedFinance = Array.from(legacyLinkedFinanceByPaymentId.entries())
    .filter(([, records]) => records.length > 1)
    .map(([paymentId, records]) => ({
      paymentId,
      records,
    }));
  const orphanLinkedFinance = finance.filter(
    (record) => record.relatedPaymentId && !paymentsById.has(record.relatedPaymentId)
  );
  const missingStoredPaymentDate = payments.filter(
    (record) =>
      isPaymentEligibleForFinanceRecord(record, studentsById.get(record.studentId)) &&
      !getStoredPaymentRealDate(record)
  );
  const stalePaymentRealDate = payments
    .map((record) => {
      if (!isPaymentEligibleForFinanceRecord(record, studentsById.get(record.studentId))) {
        return null;
      }

      const linkedRecords = linkedFinanceByPaymentId.get(record.id) || [];
      const reconciledPaymentRealDate = getReconciledPaymentRealDate(record, linkedRecords);
      if (!reconciledPaymentRealDate) {
        return null;
      }

      return {
        paymentRecord: record,
        linkedFinanceRecords: linkedRecords,
        reconciledPaymentRealDate,
      };
    })
    .filter(Boolean);
  const ineligibleLinkedFinance = finance
    .filter((record) => {
      if (!record.relatedPaymentId) {
        return false;
      }
      const paymentRecord = paymentsById.get(record.relatedPaymentId);
      return paymentRecord && !isPaymentEligibleForFinanceRecord(paymentRecord, studentsById.get(paymentRecord.studentId));
    })
    .map((record) => ({
      financeRecord: record,
      paymentRecord: paymentsById.get(record.relatedPaymentId),
    }));
  const staleLinkedFinanceRecord = payments
    .map((record) => {
      const hasConceptFinanceRecords = (linkedFinanceByPaymentId.get(record.id) || []).some(isPaymentConceptFinanceRecord);
      if (hasConceptFinanceRecords) {
        return null;
      }

      const linkedRecords = legacyLinkedFinanceByPaymentId.get(record.id) || [];
      const canonicalFinanceRecord = linkedRecords[0] || null;
      const student = studentsById.get(record.studentId);
      if (!canonicalFinanceRecord || !isPaymentEligibleForFinanceRecord(record, student)) {
        return null;
      }

      const expectedFinanceRecord = buildPaymentFinanceRecord(record, student, canonicalFinanceRecord);
      const currentDate = normalizeLocalDateKey(__veneziaGet(canonicalFinanceRecord, "fecha"));
      const expectedDate = normalizeLocalDateKey(__veneziaGet(expectedFinanceRecord, "fecha"));
      const currentCategory = String(__veneziaGet(canonicalFinanceRecord, "categoria") || "").trim();
      const expectedCategory = String(__veneziaGet(expectedFinanceRecord, "categoria") || "").trim();
      const hasStoredPaymentRealDate = Boolean(getStoredPaymentRealDate(record));
      const dateMismatch =
        hasStoredPaymentRealDate &&
        expectedDate &&
        currentDate &&
        currentDate !== expectedDate;
      const categoryMismatch =
        expectedCategory &&
        currentCategory &&
        currentCategory !== expectedCategory;

      if (!dateMismatch && !categoryMismatch) {
        return null;
      }

      return {
        paymentRecord: record,
        financeRecord: canonicalFinanceRecord,
        expectedFinanceRecord,
        dateMismatch,
        categoryMismatch,
      };
    })
    .filter(Boolean);

  return {
    missingLinkedFinance,
    duplicateLinkedFinance,
    orphanLinkedFinance,
    missingStoredPaymentDate,
    stalePaymentRealDate,
    ineligibleLinkedFinance,
    staleLinkedFinanceRecord,
  };
}

function logPaymentFinanceAudit(findings = auditPaymentFinanceLinks()) {
  if (
    findings.missingLinkedFinance.length === 0 &&
    findings.duplicateLinkedFinance.length === 0 &&
    findings.orphanLinkedFinance.length === 0 &&
    findings.missingStoredPaymentDate.length === 0 &&
    findings.stalePaymentRealDate.length === 0 &&
    findings.ineligibleLinkedFinance.length === 0 &&
    findings.staleLinkedFinanceRecord.length === 0
  ) {
    return findings;
  }

  console.warn("Payment/finance audit findings", {
    missingLinkedFinance: findings.missingLinkedFinance.map((record) => ({
      paymentId: record.id,
      studentId: record.studentId,
      amount: parsePaymentAmount(record.cantidadPagada),
      paymentDate: getPaymentEffectiveDate(record),
    })),
    duplicateLinkedFinance: findings.duplicateLinkedFinance.map(({ paymentId, records }) => ({
      paymentId,
      financeRecordIds: records.map((record) => record.id),
    })),
    orphanLinkedFinance: findings.orphanLinkedFinance.map((record) => ({
      financeRecordId: record.id,
      paymentId: record.relatedPaymentId,
    })),
    missingStoredPaymentDate: findings.missingStoredPaymentDate.map((record) => ({
      paymentId: record.id,
      studentId: record.studentId,
      fallbackDate: getLegacyPaymentRealDateFallback(record),
    })),
    stalePaymentRealDate: findings.stalePaymentRealDate.map(({ paymentRecord, linkedFinanceRecords, reconciledPaymentRealDate }) => ({
      paymentId: paymentRecord.id,
      studentId: paymentRecord.studentId,
      storedPaymentRealDate: getStoredPaymentRealDate(paymentRecord),
      updatedAt: paymentRecord.updatedAt || "",
      linkedFinanceRecordIds: linkedFinanceRecords.map((record) => record.id),
      reconciledPaymentRealDate,
    })),
    ineligibleLinkedFinance: findings.ineligibleLinkedFinance.map(({ financeRecord, paymentRecord }) => ({
      financeRecordId: financeRecord.id,
      paymentId: financeRecord.relatedPaymentId,
      studentId: __veneziaGet(paymentRecord, "studentId") || "",
    })),
    staleLinkedFinanceRecord: findings.staleLinkedFinanceRecord.map(({ paymentRecord, financeRecord, expectedFinanceRecord, dateMismatch, categoryMismatch }) => ({
      paymentId: paymentRecord.id,
      studentId: paymentRecord.studentId,
      financeRecordId: financeRecord.id,
      currentDate: financeRecord.fecha || "",
      expectedDate: expectedFinanceRecord.fecha || "",
      currentCategory: financeRecord.categoria || "",
      expectedCategory: expectedFinanceRecord.categoria || "",
      dateMismatch,
      categoryMismatch,
    })),
  });

  return findings;
}

async function reconcilePaymentFinanceRecords() {
  const studentsById = new Map(students.map((student) => [student.id, student]));
  const todayIncompletePaymentReconciliations = getTodayIncompletePaymentReconciliations({
    today: getCurrentMexicoDateValue(),
  });

  for (const finding of todayIncompletePaymentReconciliations) {
    const paymentSaveResult = await savePaymentRecord(finding.patchedPaymentRecord);
    if (!paymentSaveResult.synced) {
      console.error("No se pudo reconciliar el pago real incompleto del dia.", {
        paymentId: finding.paymentRecord.id,
        studentId: finding.paymentRecord.studentId,
        inferredAmount: finding.inferredAmount,
        reconciledPaymentRealDate: finding.reconciledPaymentRealDate,
        error: paymentSaveResult.error,
      });
      break;
    }

    const financeSyncResult = await syncPaymentFinanceRecord(paymentSaveResult.record, {
      student: studentsById.get(paymentSaveResult.record.studentId) || null,
    });
    if (!financeSyncResult.synced) {
      console.error("No se pudo crear el ingreso financiero del pago real reconciliado.", {
        paymentId: paymentSaveResult.record.id,
        studentId: paymentSaveResult.record.studentId,
        inferredAmount: finding.inferredAmount,
        reconciledPaymentRealDate: finding.reconciledPaymentRealDate,
        error: financeSyncResult.error,
      });
      break;
    }

    console.info("Pago real incompleto reconciliado para el resumen diario.", {
      paymentId: paymentSaveResult.record.id,
      studentId: paymentSaveResult.record.studentId,
      inferredAmount: finding.inferredAmount,
      paymentRealDate: finding.reconciledPaymentRealDate,
      financeRecordId: __veneziaGet(financeSyncResult.record, "id") || "",
    });
  }

  const findings = auditPaymentFinanceLinks();

  for (const finding of findings.stalePaymentRealDate) {
    const patchedPaymentRecord = {
      ...finding.paymentRecord,
      paymentRealDate: finding.reconciledPaymentRealDate,
    };
    const paymentSaveResult = await savePaymentRecord(patchedPaymentRecord);
    if (!paymentSaveResult.synced) {
      console.error("No se pudo reconciliar la fecha real persistida del pago.", {
        paymentId: finding.paymentRecord.id,
        studentId: finding.paymentRecord.studentId,
        reconciledPaymentRealDate: finding.reconciledPaymentRealDate,
        error: paymentSaveResult.error,
      });
      break;
    }

    const financeSyncResult = await syncPaymentFinanceRecord(paymentSaveResult.record, {
      student: studentsById.get(paymentSaveResult.record.studentId) || null,
    });
    if (!financeSyncResult.synced) {
      console.error("No se pudo reconciliar la fecha del movimiento financiero ligado al pago.", {
        paymentId: paymentSaveResult.record.id,
        studentId: paymentSaveResult.record.studentId,
        reconciledPaymentRealDate: finding.reconciledPaymentRealDate,
        error: financeSyncResult.error,
      });
      break;
    }
  }

  for (const finding of findings.staleLinkedFinanceRecord) {
    const paymentRecord = finding.paymentRecord;
    const syncResult = await syncPaymentFinanceRecord(paymentRecord, {
      student: studentsById.get(paymentRecord.studentId) || null,
    });
    if (!syncResult.synced) {
      console.error("No se pudo reconciliar fecha/categoria del ingreso financiero ligado al pago.", {
        paymentId: paymentRecord.id,
        financeRecordId: __veneziaGet(finding.financeRecord, "id") || "",
        error: syncResult.error,
      });
      break;
    }
  }

  for (const record of findings.missingLinkedFinance) {
    const syncResult = await syncPaymentFinanceRecord(record, {
      student: studentsById.get(record.studentId) || null,
    });
    if (!syncResult.synced) {
      console.error("No se pudo reconciliar el pago con finanzas.", {
        paymentId: record.id,
        error: syncResult.error,
      });
      break;
    }
  }

  for (const finding of findings.duplicateLinkedFinance) {
    const paymentRecord = paymentRecords.find((record) => record.id === finding.paymentId);
    if (!paymentRecord) {
      continue;
    }

    const syncResult = await syncPaymentFinanceRecord(paymentRecord, {
      student: studentsById.get(paymentRecord.studentId) || null,
    });
    if (!syncResult.synced) {
      console.error("No se pudieron limpiar movimientos financieros duplicados del pago.", {
        paymentId: finding.paymentId,
        financeRecordIds: finding.records.map((record) => record.id),
        error: syncResult.error,
      });
      break;
    }
  }

  for (const finding of findings.ineligibleLinkedFinance) {
    const paymentRecord = finding.paymentRecord;
    if (!paymentRecord) {
      continue;
    }
    const syncResult = await syncPaymentFinanceRecord(paymentRecord, {
      student: studentsById.get(paymentRecord.studentId) || null,
    });
    if (!syncResult.synced) {
      console.error("No se pudo limpiar el ingreso financiero inconsistente.", {
        paymentId: paymentRecord.id,
        error: syncResult.error,
      });
      break;
    }
  }

  return logPaymentFinanceAudit();
}

function getFinanceRecordsForScope({
  records = getCentralFinanceRecords(),
  scope = "month",
  date = formatDateForInput(new Date()),
  month = selectedMonth,
  from = "",
  to = "",
  branch = "",
  respectCurrentBranch = true,
} = {}) {
  const anchorDate = normalizeLocalDateKey(date) || formatDateForInput(new Date());
  const getWeekRange = (dateValue) => {
    const value = normalizeLocalDateKey(dateValue) || dateValue || formatDateForInput(new Date());
    const baseDate = parseLocalDateKey(value);
    if (!baseDate) {
      return {
        from: value,
        to: value,
      };
    }

    const day = baseDate.getDay();
    const diffToMonday = day === 0 ? -6 : 1 - day;
    const start = new Date(baseDate);
    start.setDate(baseDate.getDate() + diffToMonday);
    const end = new Date(start);
    end.setDate(start.getDate() + 6);
    return {
      from: formatDateForInput(start),
      to: formatDateForInput(end),
    };
  };
  const weekRange = getWeekRange(anchorDate);

  return records.filter((record) => {
    const recordDate = normalizeLocalDateKey(__veneziaGet(record, "fecha"));
    if (!recordDate) {
      return false;
    }

    if (respectCurrentBranch && !matchesCurrentBranch(record.sucursal)) {
      return false;
    }

    if (branch && record.sucursal !== branch) {
      return false;
    }

    if (scope === "day") {
      return recordDate === anchorDate;
    }

    if (scope === "week") {
      return recordDate >= weekRange.from && recordDate <= weekRange.to;
    }

    if (scope === "range") {
      if (from && recordDate < from) {
        return false;
      }
      if (to && recordDate > to) {
        return false;
      }
      return true;
    }

    if (scope === "month") {
      return month ? isDateInMonth(recordDate, month) : true;
    }

    return true;
  });
}

function summarizeFinancialRecords(records, metadata = {}) {
  const safeRecords = Array.isArray(records) ? records : [];
  const ingresos = safeRecords
    .filter((record) => record.tipo === "Ingreso")
    .reduce((sum, record) => sum + Number(record.monto || 0), 0);
  const egresos = safeRecords
    .filter((record) => record.tipo === "Egreso")
    .reduce((sum, record) => sum + Number(record.monto || 0), 0);
  const utilidad = ingresos - egresos;

  return {
    ...metadata,
    ingresos,
    egresos,
    utilidad,
    balance: utilidad,
    movimientos: safeRecords.length,
  };
}

function getCurrentFinanceYearRange(dateValue = getCurrentMexicoDateValue()) {
  const anchorDate = dateValue || getCurrentMexicoDateValue();
  const year = String(anchorDate || "").slice(0, 4) || String(new Date().getFullYear());

  return {
    year,
    from: `${year}-01-01`,
    to: anchorDate,
  };
}

function getExecutiveFinanceSnapshot({
  branch = "",
  records = getCentralFinanceRecords(),
  date = getCurrentMexicoDateValue(),
  respectCurrentBranch = true,
  displayMonth = "",
  historyMonth = "",
} = {}) {
  const anchorDate = date || getCurrentMexicoDateValue();
  const anchorMonth = String(anchorDate || getCurrentMexicoDateValue()).slice(0, 7);
  const windowMonth = displayMonth || anchorMonth;
  const selectedHistoryMonth = historyMonth || anchorMonth;
  const sourceRecords = Array.isArray(records) ? records : getCentralFinanceRecords();
  const currentMonthRecords = getFinanceRecordsForScope({
    records: sourceRecords,
    scope: "month",
    month: windowMonth,
    branch,
    respectCurrentBranch,
  });
  const historyMonthRecords = getFinanceRecordsForScope({
    records: sourceRecords,
    scope: "month",
    month: selectedHistoryMonth,
    branch,
    respectCurrentBranch,
  });
  const currentSummary = buildFinanceSummary(currentMonthRecords, {
    allRecords: sourceRecords,
    month: windowMonth,
    date: anchorDate,
    branch,
    respectCurrentBranch,
  });
  const historySummary = buildFinanceSummary(historyMonthRecords, {
    allRecords: sourceRecords,
    month: selectedHistoryMonth,
    date: anchorDate,
    branch,
    respectCurrentBranch,
  });
  const yearRange = getCurrentFinanceYearRange(anchorDate);
  const yearRecords = getFinanceRecordsForScope({
    records: sourceRecords,
    scope: "range",
    from: yearRange.from,
    to: yearRange.to,
    branch,
    respectCurrentBranch,
  });

  return {
    anchorDate,
    anchorMonth,
    windowMonth,
    historyMonth: selectedHistoryMonth,
    windows: currentSummary.windows,
    year: summarizeFinancialRecords(yearRecords, {
      key: yearRange.year,
      label: yearRange.year,
      from: yearRange.from,
      to: yearRange.to,
    }),
    monthlyHistory: historySummary.monthlyHistory,
    byBranch: historySummary.byBranch,
    alerts: currentSummary.alerts,
  };
}

function buildFinanceSummary(
  records,
  {
    allRecords = getCentralFinanceRecords(),
    month = selectedMonth,
    date = formatDateForInput(new Date()),
    branch = "",
    respectCurrentBranch = true,
    branchOrder = DASHBOARD_BRANCHES,
  } = {}
) {
  const anchorDate = normalizeLocalDateKey(date) || formatDateForInput(new Date());
  const sourceRecords = Array.isArray(allRecords) ? allRecords : [];
  const monthRecords = Array.isArray(records)
    ? records
    : getFinanceRecordsForScope({ records: sourceRecords, scope: "month", month, branch, respectCurrentBranch });

  const buildPeriodSummary = (periodRecords, metadata = {}) => {
    const ingresos = periodRecords
      .filter((record) => record.tipo === "Ingreso")
      .reduce((sum, record) => sum + Number(record.monto || 0), 0);
    const egresos = periodRecords
      .filter((record) => record.tipo === "Egreso")
      .reduce((sum, record) => sum + Number(record.monto || 0), 0);
    const utilidad = ingresos - egresos;

    return {
      ...metadata,
      ingresos,
      egresos,
      utilidad,
      balance: utilidad,
      movimientos: periodRecords.length,
    };
  };
  const formatMonthLabel = (monthValue, short = false) => {
    if (!monthValue) {
      return "-";
    }

    const monthDate = new Date(`${monthValue}-01T12:00:00`);
    if (Number.isNaN(monthDate.getTime())) {
      return monthValue;
    }

    return monthDate.toLocaleDateString("es-MX", {
      month: short ? "short" : "long",
      year: "numeric",
    });
  };
  const getWeekRange = (dateValue) => {
    const value = normalizeLocalDateKey(dateValue) || dateValue;
    const baseDate = parseLocalDateKey(value);
    if (!baseDate) {
      return {
        key: value,
        from: value,
        to: value,
        label: value,
      };
    }

    const day = baseDate.getDay();
    const diffToMonday = day === 0 ? -6 : 1 - day;
    const start = new Date(baseDate);
    start.setDate(baseDate.getDate() + diffToMonday);
    const end = new Date(start);
    end.setDate(start.getDate() + 6);
    const from = formatDateForInput(start);
    const to = formatDateForInput(end);
    return {
      key: `${from}_${to}`,
      from,
      to,
      label: `${formatDisplayDate(from)} - ${formatDisplayDate(to)}`,
    };
  };

  const dayRecords = getFinanceRecordsForScope({
    records: sourceRecords,
    scope: "day",
    date: anchorDate,
    branch,
    respectCurrentBranch,
  });
  const weekRange = getWeekRange(anchorDate);
  const weekRecords = getFinanceRecordsForScope({
    records: sourceRecords,
    scope: "week",
    date: anchorDate,
    branch,
    respectCurrentBranch,
  });
  const accumulatedRecords = getFinanceRecordsForScope({
    records: sourceRecords,
    scope: "accumulated",
    branch,
    respectCurrentBranch,
  });

  const daySummary = buildPeriodSummary(dayRecords, {
    key: anchorDate,
    label: formatDisplayDate(anchorDate),
    from: anchorDate,
    to: anchorDate,
  });
  const weekSummary = buildPeriodSummary(weekRecords, weekRange);
  const monthSummary = buildPeriodSummary(monthRecords, {
    key: month,
    label: formatMonthLabel(month),
  });
  const accumulatedSummary = buildPeriodSummary(accumulatedRecords, {
    key: "accumulated",
    label: "Acumulado",
  });

  const branchNames = (branch ? [branch] : branchOrder.concat(accumulatedRecords.map((record) => record.sucursal)))
    .filter(Boolean)
    .filter((value, index, list) => list.indexOf(value) === index);

  const byBranch = branchNames.map((branchName) => ({
    branch: branchName,
    day: buildPeriodSummary(
      getFinanceRecordsForScope({
        records: sourceRecords,
        scope: "day",
        date: anchorDate,
        branch: branchName,
        respectCurrentBranch,
      }),
      {
        key: anchorDate,
        label: formatDisplayDate(anchorDate),
        from: anchorDate,
        to: anchorDate,
      }
    ),
    week: buildPeriodSummary(
      getFinanceRecordsForScope({
        records: sourceRecords,
        scope: "week",
        date: anchorDate,
        branch: branchName,
        respectCurrentBranch,
      }),
      weekRange
    ),
    month: buildPeriodSummary(
      getFinanceRecordsForScope({
        records: sourceRecords,
        scope: "month",
        month,
        branch: branchName,
        respectCurrentBranch,
      }),
      {
        key: month,
        label: formatMonthLabel(month),
      }
    ),
    accumulated: buildPeriodSummary(
      getFinanceRecordsForScope({
        records: sourceRecords,
        scope: "accumulated",
        branch: branchName,
        respectCurrentBranch,
      }),
      {
        key: "accumulated",
        label: "Acumulado",
      }
    ),
  }));

  const monthlyHistoryMap = accumulatedRecords.reduce((map, record) => {
    const recordMonth = String(record.fecha || "").slice(0, 7);
    if (!recordMonth) {
      return map;
    }

    const bucket = map.get(recordMonth) || [];
    bucket.push(record);
    map.set(recordMonth, bucket);
    return map;
  }, new Map());
  const monthlyHistoryRows = [...monthlyHistoryMap.entries()]
    .sort((a, b) => b[0].localeCompare(a[0]))
    .map(([recordMonth, monthBucket]) =>
      buildPeriodSummary(monthBucket, {
        month: recordMonth,
        key: recordMonth,
        label: formatMonthLabel(recordMonth, true),
      })
    );
  const anchorYear = String(month || anchorDate).slice(0, 4);
  const currentYearRows = monthlyHistoryRows.filter((row) => String(row.month || "").startsWith(`${anchorYear}-`));
  const yearTotals = currentYearRows.reduce(
    (totals, row) => ({
      ingresos: totals.ingresos + row.ingresos,
      egresos: totals.egresos + row.egresos,
      utilidad: totals.utilidad + row.utilidad,
      balance: totals.balance + row.balance,
      movimientos: totals.movimientos + row.movimientos,
    }),
    {
      year: anchorYear,
      ingresos: 0,
      egresos: 0,
      utilidad: 0,
      balance: 0,
      movimientos: 0,
    }
  );
  const averagesDivisor = currentYearRows.length || 1;
  const averages = {
    ingresos: yearTotals.ingresos / averagesDivisor,
    egresos: yearTotals.egresos / averagesDivisor,
    utilidad: yearTotals.utilidad / averagesDivisor,
    balance: yearTotals.balance / averagesDivisor,
    movimientos: yearTotals.movimientos / averagesDivisor,
  };

  const alerts = [];
  if (monthSummary.movimientos === 0) {
    alerts.push({
      tone: "neutral",
      title: "Sin movimientos del mes",
      detail: "No hay registros financieros en el mes seleccionado.",
    });
  } else {
    if (monthSummary.utilidad < 0) {
      alerts.push({
        tone: "danger",
        title: "Utilidad mensual negativa",
        detail: `El mes actual lleva ${formatCurrency(monthSummary.utilidad)} de utilidad.`,
      });
    }

    if (monthSummary.ingresos > 0 && monthSummary.egresos >= monthSummary.ingresos * 0.8) {
      alerts.push({
        tone: "warning",
        title: "Egresos altos frente a ingresos",
        detail: "Los egresos ya consumen 80% o más de los ingresos del mes.",
      });
    }

    const branchesWithNegativeUtility = byBranch.filter((item) => item.month.utilidad < 0);
    branchesWithNegativeUtility.forEach((item) => {
      alerts.push({
        tone: "warning",
        title: `${item.branch} con presión financiera`,
        detail: `La utilidad mensual de ${item.branch} va en ${formatCurrency(item.month.utilidad)}.`,
      });
    });
  }

  if (alerts.length === 0) {
    alerts.push({
      tone: "positive",
      title: "Sin alertas críticas",
      detail: "La operación financiera del mes se mantiene estable con los registros actuales.",
    });
  }

  return {
    meta: {
      generatedAt: new Date().toISOString(),
      currency: "MXN",
      anchorDate,
      anchorMonth: month,
      branchFilter: branch,
      totalRecords: monthRecords.length,
      accumulatedRecords: accumulatedRecords.length,
    },
    totals: {
      ingresos: monthSummary.ingresos,
      egresos: monthSummary.egresos,
      utilidad: monthSummary.utilidad,
      balance: monthSummary.balance,
      movimientos: monthSummary.movimientos,
    },
    windows: {
      day: daySummary,
      week: weekSummary,
      month: monthSummary,
      accumulated: accumulatedSummary,
    },
    byBranch,
    monthlyHistory: {
      rows: monthlyHistoryRows,
      yearTotals,
      averages,
    },
    alerts,
  };
}

function matchesDashboardBranch(branch) {
  return matchesCurrentBranch(branch) && matchesOperationalSystemBranch(branch, dashboardBranchFilter.value);
}

function getValidSystemBranches() {
  return getActiveSystemBranches();
}

function isValidSystemBranch(branch) {
  return isActiveSystemBranch(branch);
}

function populateFinancialEntryBranchFields() {
  const branchOptions = getValidSystemBranches();
  [financeBranchField, balanceExpenseBranchField].filter(Boolean).forEach((field) => {
    populateSelectWithValues(field, branchOptions, "Selecciona una opcion");
  });
}

function getDashboardMonthProspects() {
  return prospects.filter(
    (prospect) => isProspectInSelectedMonth(prospect) && matchesDashboardBranch(prospect.sucursal)
  );
}

function getDashboardActiveStudents() {
  return getActiveStudents().filter((student) => matchesDashboardBranch(student.sucursal));
}

function getDashboardScopedStudents() {
  return students.filter((student) => !isStudentDeleted(student) && matchesDashboardBranch(student.sucursal));
}

function summarizeStudentCollectionLifecycle(studentsList = []) {
  return studentsList.reduce(
    (summary, student) => {
      const lifecycle = getStudentCollectionLifecycle(student, getPaymentDisplayRecord(student.id));
      if (lifecycle.activeForCollection) {
        summary.activeForCollection += 1;
      }
      if (
        !lifecycle.archivedNoContinuation &&
        !lifecycle.activeForCollection &&
        lifecycle.lastMonthlyPaid
      ) {
        summary.completedCourse += 1;
      }
      if (lifecycle.pendingFollowup) {
        summary.pendingFollowup += 1;
      }
      if (lifecycle.willContinue) {
        summary.willContinue += 1;
      }
      if (lifecycle.archivedNoContinuation) {
        summary.noContinue += 1;
      }
      return summary;
    },
    {
      activeForCollection: 0,
      completedCourse: 0,
      pendingFollowup: 0,
      willContinue: 0,
      noContinue: 0,
    }
  );
}

function getDashboardCollectionLifecycleSummary() {
  return summarizeStudentCollectionLifecycle(getDashboardScopedStudents());
}

function getPaymentsCollectionLifecycleSummary() {
  return summarizeStudentCollectionLifecycle(getCanonicalStudentsForPayments());
}

function getDashboardPaymentRecords() {
  const activeStudentIds = new Set(getDashboardActiveStudents().map((student) => student.id));
  return paymentRecords.filter(
    (record) => activeStudentIds.has(record.studentId) && getPaymentRecordMonth(record) === selectedMonth
  );
}

function getDashboardFinanceRecords() {
  return getFinanceRecordsForScope({
    month: dashboardSelectedMonth || selectedMonth,
    branch: getSingleActiveBranchForOperationalScope(dashboardBranchFilter.value),
  });
}

function getDashboardFinanceRecordIdentity(record) {
  return String(__veneziaGet(record, "reference") || __veneziaGet(record, "id") || "").trim();
}

function getDashboardOperationalInscriptionRecords() {
  return getOperationalInscriptionRecords().filter((record) => Number(__veneziaGet(record, "monto") || 0) > 0);
}

function getDashboardFinanceSnapshotRecords() {
  const baseRecords = getCentralFinanceRecords();
  const seenKeys = new Set(baseRecords.map(getDashboardFinanceRecordIdentity).filter(Boolean));
  const inscriptionRecords = getDashboardOperationalInscriptionRecords().filter((record) => {
    const key = getDashboardFinanceRecordIdentity(record);
    if (key && seenKeys.has(key)) {
      return false;
    }
    if (key) {
      seenKeys.add(key);
    }
    return true;
  });

  return baseRecords.concat(inscriptionRecords);
}

function getDashboardSelectedMonthValue() {
  return dashboardSelectedMonth || getCurrentMexicoDateValue().slice(0, 7);
}

function getDashboardInscriptionAnchorDate() {
  const selectedDashboardMonth = getDashboardSelectedMonthValue();
  const today = getCurrentMexicoDateValue();
  return selectedDashboardMonth === today.slice(0, 7) ? today : `${selectedDashboardMonth}-01`;
}

function getDashboardInscriptionIncomeSummary() {
  const records = getDashboardOperationalInscriptionRecords();
  const branch = getSingleActiveBranchForOperationalScope(dashboardBranchFilter.value);
  const selectedDashboardMonth = getDashboardSelectedMonthValue();
  const anchorDate = getDashboardInscriptionAnchorDate();
  const scope = ["day", "week", "month", "year"].includes(dashboardInscriptionScope)
    ? dashboardInscriptionScope
    : "month";
  let scopedRecords = [];
  let label = "";

  if (scope === "day") {
    scopedRecords = getFinanceRecordsForScope({
      records,
      scope: "day",
      date: anchorDate,
      branch,
    });
    label = `Día ${formatDisplayDate(anchorDate)}`;
  } else if (scope === "week") {
    const weekRange = getWeekRangeForDate(anchorDate);
    scopedRecords = getFinanceRecordsForScope({
      records,
      scope: "week",
      date: anchorDate,
      branch,
    });
    label = `Semana ${weekRange.label}`;
  } else if (scope === "year") {
    const today = getCurrentMexicoDateValue();
    const year = String(selectedDashboardMonth || today).slice(0, 4) || String(today).slice(0, 4);
    const toDate = year === String(today).slice(0, 4) ? today : `${year}-12-31`;
    scopedRecords = getFinanceRecordsForScope({
      records,
      scope: "range",
      from: `${year}-01-01`,
      to: toDate,
      branch,
    });
    label = `Año ${year}`;
  } else {
    scopedRecords = getFinanceRecordsForScope({
      records,
      scope: "month",
      month: selectedDashboardMonth,
      branch,
    });
    label = `Mes ${formatMonthLabelEs(selectedDashboardMonth)}`;
  }

  return {
    scope,
    label,
    count: scopedRecords.length,
    total: scopedRecords.reduce((sum, record) => sum + Number(__veneziaGet(record, "monto") || 0), 0),
  };
}

function syncDashboardInscriptionScopeButtons() {
  dashboardInscriptionScopeButtons.forEach((button) => {
    const isActive = button.dataset.dashboardInscriptionScope === dashboardInscriptionScope;
    button.classList.toggle("is-active", isActive);
    button.setAttribute("aria-pressed", isActive ? "true" : "false");
  });
}

function renderDashboardInscriptionIncome() {
  const summary = getDashboardInscriptionIncomeSummary();
  syncDashboardInscriptionScopeButtons();
  if (statInscriptionIncomeDashboard) {
    statInscriptionIncomeDashboard.textContent = formatCurrency(summary.total);
  }
  if (statInscriptionIncomeMeta) {
    statInscriptionIncomeMeta.textContent = `${summary.label} · ${summary.count} movimiento(s)`;
  }
}

function populateDashboardBranchFilter() {
  populateSelectWithValues(dashboardBranchFilter, getActiveSystemBranches(), "Todas");
}

function populateDashboardMonthFilter() {
  if (!dashboardMonthFilter) {
    return;
  }

  const baseMonth = dashboardSelectedMonth || getCurrentMexicoDateValue().slice(0, 7);
  const baseYear = String(baseMonth || getCurrentMexicoDateValue().slice(0, 7)).slice(0, 4) || String(new Date().getFullYear());
  const monthLabels = [
    "Enero",
    "Febrero",
    "Marzo",
    "Abril",
    "Mayo",
    "Junio",
    "Julio",
    "Agosto",
    "Septiembre",
    "Octubre",
    "Noviembre",
    "Diciembre",
  ];

  dashboardMonthFilter.innerHTML = monthLabels
    .map(
      (label, index) =>
        `<option value="${baseYear}-${String(index + 1).padStart(2, "0")}">${label} ${baseYear}</option>`
    )
    .join("");
  dashboardMonthFilter.value = baseMonth;
}

function normalizeDashboardOrigin(prospect) {
  const origen = normalizeLeadOrigin(prospect.origen);

  if (origen === "Redes sociales") return "Redes sociales";
  if (origen === "Referido") return "Referido";
  if (origen === "Pagina web" || origen === "Web") return "Web";
  if (origen === "WhatsApp") return "WhatsApp directo";
  return "Otro";
}

function getAdvisorNameForProspect(prospect) {
  const linkedStudent = students.find((student) => student.prospectId === prospect.id);
  const advisor = __veneziaGet(linkedStudent, "usuarioAlta") || prospect.inscribio || "";
  return DASHBOARD_ADVISORS.includes(advisor) ? advisor : "";
}

function renderDashboard() {
  populateDashboardBranchFilter();
  populateDashboardMonthFilter();
  const baseFinanceSnapshot = getExecutiveFinanceSnapshot({
    branch: getSingleActiveBranchForOperationalScope(dashboardBranchFilter.value),
    displayMonth: dashboardSelectedMonth,
  });
  const dashboardFinanceSnapshot = getExecutiveFinanceSnapshot({
    branch: getSingleActiveBranchForOperationalScope(dashboardBranchFilter.value),
    displayMonth: dashboardSelectedMonth,
    records: getDashboardFinanceSnapshotRecords(),
  });
  const financeSnapshot = {
    ...dashboardFinanceSnapshot,
    year: baseFinanceSnapshot.year,
  };
  const collectionSummary = getDashboardCollectionLifecycleSummary();

  statIngresosDashboard.textContent = formatCurrency(financeSnapshot.windows.month.ingresos);
  statEgresosDashboard.textContent = formatCurrency(financeSnapshot.windows.month.egresos);
  statBalanceDashboard.textContent = formatCurrency(financeSnapshot.windows.month.utilidad);
  if (statAnnualUtilityDashboard) {
    statAnnualUtilityDashboard.textContent = formatCurrency(financeSnapshot.year.utilidad);
  }
  if (statActiveForCollectionDashboard) {
    statActiveForCollectionDashboard.textContent = String(collectionSummary.activeForCollection);
  }
  if (statFinalMonthlyPaidDashboard) {
    statFinalMonthlyPaidDashboard.textContent = String(collectionSummary.completedCourse);
  }
  if (statPendingFollowupDashboard) {
    statPendingFollowupDashboard.textContent = String(collectionSummary.pendingFollowup);
  }
  if (statWillContinueDashboard) {
    statWillContinueDashboard.textContent = String(collectionSummary.willContinue);
  }
  if (statNoContinueDashboard) {
    statNoContinueDashboard.textContent = String(collectionSummary.noContinue);
  }

  renderDashboardInscriptionIncome();
  renderDashboardFinanceComparison(financeSnapshot);
}

function renderDashboardFinanceComparison(financeSnapshot) {
  if (!dashboardFinanceComparisonChart) {
    return;
  }

  const periods = [
    {
      key: "week",
      label: "Semana",
      summary: financeSnapshot.windows.week,
      range: financeSnapshot.windows.week.label,
    },
    {
      key: "month",
      label: "Mes",
      summary: financeSnapshot.windows.month,
      range: financeSnapshot.windows.month.label,
    },
    {
      key: "year",
      label: "Año",
      summary: financeSnapshot.year,
      range: `${formatDisplayDate(financeSnapshot.year.from)} - ${formatDisplayDate(financeSnapshot.year.to)}`,
    },
  ];
  const series = [
    { key: "ingresos", label: "Ingresos", className: "income" },
    { key: "egresos", label: "Egresos", className: "expense" },
    { key: "utilidad", label: "Utilidad", className: "utility" },
  ];
  const comparisonValues = [];
  periods.forEach((period) => {
    series.forEach((item) => {
      comparisonValues.push(Math.abs(Number(period.summary[item.key] || 0)));
    });
  });
  const maxValue = Math.max(
    1,
    ...comparisonValues
  );

  dashboardFinanceComparisonChart.innerHTML = periods
    .map(
      (period) => `
        <article class="dashboard-comparison-group">
          <header class="dashboard-comparison-group-header">
            <div>
              <p class="eyebrow">Comparativo</p>
              <h4>${escapeHtml(period.label)}</h4>
            </div>
            <small>${escapeHtml(period.range || "-")}</small>
          </header>
          <div class="dashboard-comparison-bars">
            ${series
              .map((item) => {
                const rawValue = Number(period.summary[item.key] || 0);
                const height = Math.max((Math.abs(rawValue) / maxValue) * 100, rawValue === 0 ? 0 : 12);
                const negativeClass = rawValue < 0 ? " is-negative" : "";

                return `
                  <article class="dashboard-comparison-bar">
                    <span class="dashboard-comparison-amount">${escapeHtml(formatCurrency(rawValue))}</span>
                    <div class="dashboard-comparison-bar-track${negativeClass}">
                      <div
                        class="dashboard-comparison-bar-fill dashboard-comparison-bar-${escapeHtml(item.className)}${negativeClass}"
                        style="height: ${height.toFixed(2)}%;"
                      ></div>
                    </div>
                    <strong>${escapeHtml(item.label)}</strong>
                  </article>
                `;
              })
              .join("")}
          </div>
        </article>
      `
    )
    .join("");

  if (dashboardFinanceComparisonMeta) {
    dashboardFinanceComparisonMeta.textContent = `Corte al ${formatDisplayDate(
      financeSnapshot.anchorDate
    )} con semana actual, mes ${financeSnapshot.windows.month.label} y acumulado anual.`;
  }
}

function populateStaffLinkedUsers() {
  syncStaffAccessFields();
}

function getVisibleInternalUsers() {
  return internalUsers.filter((user) =>
    __veneziaGet(getCurrentInternalUser(), "role") === "Director General" ? true : matchesCurrentBranch(user.branch)
  );
}

function renderInternalUsersTable() {
  const visibleUsers = getVisibleInternalUsers();

  internalUsersTableBody.innerHTML = visibleUsers
    .map(
      (user) => `
        <tr>
          <td>${escapeHtml(user.fullName)}</td>
          <td>${escapeHtml(user.username || user.phone)}</td>
          <td>${escapeHtml(toTeacherFacingLabel(user.role))}</td>
          <td>${escapeHtml(user.branch || "-")}</td>
          <td><span class="status-pill">${escapeHtml(user.status || "Activo")}</span></td>
          <td>
            <div class="actions-cell">
              <button class="table-action action-edit" type="button" data-action="edit-user" data-id="${user.id}">Editar</button>
              <button class="table-action secondary-btn" type="button" data-action="toggle-user" data-id="${user.id}">${user.status === "Activo" ? "Desactivar" : "Activar"}</button>
              <button class="table-action action-delete" type="button" data-action="delete-user" data-id="${user.id}">Eliminar</button>
            </div>
          </td>
        </tr>
      `
    )
    .join("");

  internalUsersEmptyState.hidden = visibleUsers.length > 0;
}

function getVisibleStaffRecords() {
  return staffRecords.filter((record) => matchesCurrentBranch(record.sucursal));
}

function getStaffAccessLabel(record) {
  if (record.username) {
    return record.username;
  }

  const user = internalUsers.find((item) => item.id === record.linkedUserId);
  return __veneziaGet(user, "username") || "-";
}

function renderStaffTable() {
  const visibleStaff = getVisibleStaffRecords();

  staffTableBody.innerHTML = visibleStaff
    .map(
      (record) => `
        <tr>
          <td>${escapeHtml(record.nombre)}</td>
          <td>${escapeHtml(record.telefono)}</td>
          <td>${escapeHtml(toTeacherFacingLabel(record.puesto))}</td>
          <td>${escapeHtml(record.area)}</td>
          <td>${escapeHtml(record.sucursal)}</td>
          <td>${escapeHtml(getDirectorContactScopeLabel(record.contactScheduleScope))}</td>
          <td>${escapeHtml(record.fechaIngreso)}</td>
          <td><span class="status-pill">${escapeHtml(record.estado)}</span></td>
          <td>${escapeHtml(getStaffAccessLabel(record))}</td>
          <td>
            <div class="actions-cell">
              <button class="table-action action-edit" type="button" data-action="edit-staff" data-id="${record.id}">Editar</button>
              <button class="table-action action-delete" type="button" data-action="delete-staff" data-id="${record.id}">Eliminar</button>
            </div>
          </td>
        </tr>
      `
    )
    .join("");

  staffEmptyState.hidden = visibleStaff.length > 0;
}

function editInternalUser(id) {
  const user = internalUsers.find((item) => item.id === id);
  if (!user) {
    return;
  }

  document.getElementById("internalUserId").value = user.id;
  document.getElementById("internalUserNombre").value = user.fullName;
  document.getElementById("internalUserLogin").value = user.username || user.phone;
  const internalUserPasswordInput = document.getElementById("internalUserPassword");
  internalUserPasswordInput.value = user.password || "";
  // Etapa 1: la contraseña está cifrada; al editar, el campo es opcional.
  internalUserPasswordInput.required = false;
  internalUserPasswordInput.placeholder = "Déjalo vacío para no cambiarla";
  document.getElementById("internalUserRol").value = user.role;
  document.getElementById("internalUserSucursal").value = user.branch;
  document.getElementById("internalUserEstado").value = user.status || "Activo";
  internalUserForm.querySelectorAll('input[name="permissions"]').forEach((input) => {
    input.checked = Array.isArray(user.permissions) && user.permissions.includes(input.value);
  });
  internalUserSubmitButton.textContent = "Actualizar usuario";
  setActiveModule("usuarios-accesos");
  scrollWindowToTopCompat();
}

async function toggleInternalUserState(id) {
  internalUsers = internalUsers.map((user) =>
    user.id === id ? { ...user, status: user.status === "Activo" ? "Inactivo" : "Activo" } : user
  );
  await saveInternalUsers();
  if (currentInternalUserId === id && __veneziaGet(getCurrentInternalUser(), "status") !== "Activo") {
    logoutInternalSession();
    return;
  }
  renderAll();
}

async function deleteInternalUser(id) {
  if (currentInternalUserId === id) {
    alert("No puedes eliminar tu propia sesión activa.");
    return;
  }
  const deleteResult = await dataService.entities.internalUsers.deleteOne(id);
  internalUsers = deleteResult.records;
  removeInternalUserPermissionOverride(id);
  renderAll();
  if (document.getElementById("internalUserId").value === id) {
    resetInternalUserForm();
  }
}

function editStaffRecord(id) {
  const record = staffRecords.find((item) => item.id === id);
  if (!record) {
    return;
  }

  document.getElementById("staffId").value = record.id;
  document.getElementById("staffNombre").value = record.nombre;
  document.getElementById("staffTelefono").value = record.telefono;
  // Un registro viejo con "miss de …" se muestra ya como "docente de …" para
  // que coincida con la lista y quede actualizado al guardar (CEO, 11/nov/2026).
  document.getElementById("staffPuesto").value = toTeacherFacingLabel(record.puesto);
  document.getElementById("staffArea").value = record.area;
  document.getElementById("staffSucursal").value = record.sucursal;
  document.getElementById("staffFechaIngreso").value = record.fechaIngreso;
  document.getElementById("staffFechaNacimiento").value = record.fechaNacimiento || "";
  document.getElementById("staffEstado").value = record.estado;
  document.getElementById("staffContactScheduleScope").value = normalizeDirectorContactScope(record.contactScheduleScope);
  document.getElementById("staffLinkedUser").value = record.linkedUserId || "";
  staffAccessUsername.value = record.username || "";
  staffTemporaryPassword.value = record.password || "";
  document.getElementById("staffObservaciones").value = record.observaciones || "";
  staffSubmitButton.textContent = "Actualizar personal";
  syncStaffAccessFields();
  setActiveModule("personal");
  scrollWindowToTopCompat();
}

async function deleteStaffRecord(id) {
  const deleteResult = await dataService.entities.staff.deleteOne(id, { alertOnFailure: false });
  staffRecords = deleteResult.records;
  if (!deleteResult.synced) {
    alert("No se pudo eliminar el registro de personal en Supabase.");
  }
  renderStaffTable();
  if (document.getElementById("staffId").value === id) {
    resetStaffForm();
  }
}

// Fecha que cuenta para ubicar a una prospecto Inscrita en el mes del filtro:
// la fecha en que se le dio de alta (fechaInscripcion), NO la fecha en que se
// capturo como prospecto (fechaContacto), que puede ser de meses antes. Se
// llena en 2 momentos (ver updateProspectQuickState "enroll" y
// finalizeAltaSubmission): cuando la asesora la marca "Inscrita" a mano, o
// cuando Direccion completa el alta formal en el modulo de Altas. Para
// registros viejos que quedaron "Inscrita"/"Alta completada" antes de que
// este campo existiera, cae de regreso a la fecha de contacto para no
// perderlos de la vista.
function getProspectEnrollmentDate(prospect) {
  return prospect.fechaInscripcion || getProspectDate(prospect);
}

// getBaseFilteredProspects() aplica mes/sucursal de sesion, busqueda y asesor,
// pero NO el filtro rapido de estado (Citas agendadas/Inscritas): asi los 2
// contadores de los botones siempre reflejan el total real, sin importar cual
// de los 2 este activo. getFilteredProspects() es la que si aplica ese filtro
// rapido y es la que usa renderTable() para pintar las filas.
//
// A peticion de Ismael (22/oct/2026): en "Inscritas" solo deben contar las
// altas DEL MES seleccionado -- por eso una prospecto "Inscrita" (dato crudo
// "Inscrita" o, ya con el alta formal hecha en Direccion, "Alta completada"
// -- ver normalizeProspectState con preserveOperationalState:false) se ubica
// en el mes por su fecha de inscripcion/alta (getProspectEnrollmentDate), no
// por su fecha de contacto original como el resto de los prospectos.
function getBaseFilteredProspects() {
  const base = prospects.filter((prospect) => {
    const isEnrolled =
      normalizeProspectState(prospect.estado, { preserveOperationalState: false }) === "Inscrita";
    const relevantDate = isEnrolled ? getProspectEnrollmentDate(prospect) : getProspectDate(prospect);
    return isDateInSelectedMonth(relevantDate) && matchesCurrentBranch(prospect.sucursal);
  });
  return base
    .filter((prospect) => {
      const matchesAdvisor = !activeAdvisorFilter || prospect.asesoraAsignada === activeAdvisorFilter;
      if (!matchesAdvisor) {
        return false;
      }

      if (!activeSearch) {
        return true;
      }

      const normalizedState = normalizeProspectState(prospect.estado, { preserveOperationalState: false });
      const normalizedTemperature = normalizeTemperatureValue(prospect.temperatura);
      const query = activeSearch.toLowerCase();
      return [
        prospect.nombre,
        prospect.curso,
        prospect.sucursal,
        normalizedState,
        normalizedTemperature,
        prospect.asesoraAsignada,
        prospect.proximoSeguimiento,
        prospect.origen,
        prospect.medio,
        prospect.informacion,
        prospect.accesoInteres,
      ]
        .join(" ")
        .toLowerCase()
        .includes(query);
    })
    .sort((left, right) => {
      const priorityDiff = getProspectPriorityRank(left) - getProspectPriorityRank(right);
      if (priorityDiff !== 0) {
        return priorityDiff;
      }

      const leftDate = left.proximoSeguimiento || "9999-12-31";
      const rightDate = right.proximoSeguimiento || "9999-12-31";
      if (leftDate !== rightDate) {
        return leftDate.localeCompare(rightDate);
      }

      return getProspectDate(right).localeCompare(getProspectDate(left));
    });
}

function getFilteredProspects() {
  const base = getBaseFilteredProspects();
  if (!activeCrmQuickFilter) {
    return base;
  }
  return base.filter(
    (prospect) =>
      normalizeProspectState(prospect.estado, { preserveOperationalState: false }) === activeCrmQuickFilter
  );
}

function renderCrmPriorityStats(baseProspects) {
  const stats = baseProspects.reduce(
    (accumulator, prospect) => {
      const state = normalizeProspectState(prospect.estado, { preserveOperationalState: false });
      if (state === "Cita agendada") accumulator.scheduledCount += 1;
      if (state === "Inscrita") accumulator.enrolledCount += 1;
      return accumulator;
    },
    { scheduledCount: 0, enrolledCount: 0 }
  );

  crmCountScheduled.textContent = stats.scheduledCount;
  const becaCupoLine = document.getElementById("crmBecaCupo");
  if (becaCupoLine) {
    const used = countBecaCupoUsed();
    becaCupoLine.textContent =
      used >= BECA_CUPO_TOTAL
        ? `Becas Venezia: las ${BECA_CUPO_TOTAL} becas ya se asignaron. Las siguientes aprobaciones van con descuento.`
        : `Becas Venezia: ${used} de ${BECA_CUPO_TOTAL} asignadas · quedan ${BECA_CUPO_TOTAL - used}.`;
    becaCupoLine.classList.toggle("is-full", used >= BECA_CUPO_TOTAL);
  }
  crmCountEnrolled.textContent = stats.enrolledCount;

  if (crmFilterScheduled) {
    crmFilterScheduled.setAttribute("aria-pressed", String(activeCrmQuickFilter === "Cita agendada"));
  }
  if (crmFilterEnrolled) {
    crmFilterEnrolled.setAttribute("aria-pressed", String(activeCrmQuickFilter === "Inscrita"));
  }
}

function renderTable() {
  renderCrmPriorityStats(getBaseFilteredProspects());

  const filteredProspects = getFilteredProspects();
  // Solo se muestran las primeras 3 por defecto; "Ver mas"/"Ver menos" (abajo)
  // alterna crmProspectsTableExpanded, igual que ya hacia Asistencias con
  // attendanceTableExpanded (ver renderAttendanceTable).
  const visibleProspects = crmProspectsTableExpanded ? filteredProspects : filteredProspects.slice(0, 3);

  tableBody.innerHTML = visibleProspects
    .map((prospect) => {
      const temperature = normalizeTemperatureValue(prospect.temperatura);
      const temperatureMarkup = temperature
        ? `<span class="status-pill status-pill-temperature status-pill-${escapeHtml(getTemperatureTone(temperature))}">${escapeHtml(temperature)}</span>`
        : `<span class="status-pill status-pill-temperature status-pill-default">Sin temperatura</span>`;
      const followup = getProspectFollowupMeta(prospect.proximoSeguimiento);
      const stateLabel = normalizeProspectState(prospect.estado, { preserveOperationalState: false }) || prospect.estado;
      const whatsappUrl = getProspectWhatsAppUrl(prospect);
      const whatsappDisabled = whatsappUrl ? "" : "disabled";
      const whatsappTitle = whatsappUrl
        ? "Abrir conversación en WhatsApp"
        : "La prospecta no tiene un teléfono válido";
      // Una prospecto "Inscrita" ya quedo marcada por la asesora y pasa a la
      // cola de Altas (ver getPendingAltas()): en el CRM ya no tiene mas
      // funcion, asi que solo se deja "Ver historial".
      const isEnrolled = stateLabel === "Inscrita";
      const becaReminder = getBecaReminderMeta(prospect);
      const becaAlreadyConfirmed = isBecaApplicationProspect(prospect) && !isBecaConfirmationPending(prospect);
      const becaReminderMarkup = becaReminder
        ? becaReminder.ready
          ? (() => {
              const nextSupport = resolveBecaSupportForConfirmation(prospect);
              const label =
                nextSupport === BECA_APOYO_DESCUENTO
                  ? "Enviar aprobación con DESCUENTO (WhatsApp)"
                  : "Enviar confirmación de beca (WhatsApp)";
              const hint =
                nextSupport === BECA_APOYO_DESCUENTO
                  ? `<small class="beca-cupo-hint">Las ${BECA_CUPO_TOTAL} becas ya se asignaron: a ella le toca descuento.</small>`
                  : `<small class="beca-cupo-hint">Quedan ${Math.max(0, BECA_CUPO_TOTAL - countBecaCupoUsed())} de ${BECA_CUPO_TOTAL} becas.</small>`;
              return `<button class="table-action action-beca-confirm" type="button" data-action="beca-confirm" data-id="${prospect.id}">${label}</button>${hint}`;
            })()
          : `<span class="status-pill followup-pill followup-pill-pending">Beca: confirmar en ${becaReminder.minutesLeft} min</span>`
        : becaAlreadyConfirmed
        ? (() => {
            const sentInfo = getBecaConfirmationSentInfo(prospect);
            const sentLine = [
              getBecaApprovedSupport(prospect) === BECA_APOYO_DESCUENTO
                ? "✅ Aprobación con descuento enviada"
                : "✅ Confirmación de beca enviada",
              sentInfo.by ? `por ${sentInfo.by}` : "",
              sentInfo.at ? `· ${formatDisplayDateTime(sentInfo.at)}` : "",
            ]
              .filter(Boolean)
              .join(" ");
            return `<span class="beca-sent-note">${escapeHtml(sentLine)}</span>
              <button class="table-action action-beca-reenviar" type="button" data-action="beca-reenviar" data-id="${prospect.id}" title="Usa esto solo si el WhatsApp no se llegó a enviar">¿No le llegó? Reintentar confirmación</button>`;
          })()
        : "";
      const becaDeclaredAdvisor = isBecaApplicationProspect(prospect) ? getBecaDeclaredAdvisor(prospect) : "";
      const advisorLabel = prospect.asesoraAsignada
        ? prospect.asesoraAsignada
        : becaDeclaredAdvisor
        ? `${becaDeclaredAdvisor} (según la solicitante)`
        : "-";
      const actionsMarkup = isEnrolled
        ? `<button class="table-action action-history" type="button" data-action="history" data-id="${prospect.id}">Ver historial</button>`
        : `
              <button class="table-action action-whatsapp" type="button" data-action="whatsapp" data-id="${prospect.id}" title="${escapeHtml(whatsappTitle)}" ${whatsappDisabled}>WhatsApp</button>
              <button class="table-action action-schedule" type="button" data-action="schedule" data-id="${prospect.id}">Agendar cita</button>
              <button class="table-action action-enrolled" type="button" data-action="enroll" data-id="${prospect.id}">Marcar como inscrita</button>
              <button class="table-action action-history" type="button" data-action="history" data-id="${prospect.id}">Ver historial</button>
              <button class="table-action action-edit" type="button" data-action="edit" data-id="${prospect.id}">Editar</button>
              <button class="table-action action-delete" type="button" data-action="delete" data-id="${prospect.id}">Eliminar</button>
            `;

      return `
        <tr>
          <td>
            <div class="prospect-primary-cell">
              <strong>${escapeHtml(prospect.nombre)}</strong>
              <small>${escapeHtml(prospect.origen)} | ${escapeHtml(getProspectDate(prospect))}</small>
              <div class="prospect-meta-row">
                ${temperatureMarkup}
                ${prospect.accesoInteres ? `<span class="status-pill prospect-access-pill">${escapeHtml(prospect.accesoInteres)}</span>` : ""}
              </div>
            </div>
          </td>
          <td>
            ${escapeHtml(prospect.telefono)}
            <small>${escapeHtml(prospect.medio)}</small>
          </td>
          <td>${escapeHtml(prospect.sucursal)}</td>
          <td>
            ${escapeHtml(prospect.curso)}
            <small>${escapeHtml(prospect.informacion)}</small>
          </td>
          <td>${escapeHtml(prospect.accesoInteres || "-")}</td>
          <td><span class="status-pill crm-state-pill crm-state-pill-${escapeHtml(stateLabel.toLowerCase().replace(/ /g, "-"))}">${escapeHtml(stateLabel)}</span></td>
          <td>
            <div class="prospect-followup-cell">
              <span class="status-pill followup-pill followup-pill-${escapeHtml(followup.tone)}">${escapeHtml(followup.label)}</span>
              <small>${escapeHtml(followup.detail || "Sin fecha definida.")}</small>
              <small>Asesor: ${escapeHtml(advisorLabel)}</small>
              ${becaReminderMarkup}
            </div>
          </td>
          <td>
            <div class="actions-cell actions-cell-prospect">
              ${actionsMarkup}
            </div>
          </td>
        </tr>
      `;
    })
    .join("");

  emptyState.hidden = filteredProspects.length > 0;
  if (crmProspectsToggleButton) {
    crmProspectsToggleButton.hidden = filteredProspects.length <= 3;
    crmProspectsToggleButton.textContent = crmProspectsTableExpanded ? "Ver menos" : "Ver mas";
  }
  updateStats();
}

function prospectAlreadyHasAlta(prospect) {
  const prospectPhone = normalizePhone(prospect.telefono);
  return students.some((student) => {
    if (isStudentDeleted(student)) {
      return false;
    }
    if (student.prospectId === prospect.id) {
      return true;
    }
    // Altas hechas manualmente (sin pasar por el botón "Preparar alta") no
    // quedan ligadas por prospectId, así que también se comparan por teléfono:
    // es como ya se relacionan prospecto/alumna en otras partes del sistema
    // (ver getAdvisorNameForProspect).
    return (
      matchesCurrentBranch(student.sucursal) &&
      Boolean(prospectPhone) &&
      normalizePhone(student.telefono) === prospectPhone
    );
  });
}

function getPendingAltas() {
  return prospects.filter(
    (prospect) =>
      prospect.estado === "Inscrita" &&
      matchesCurrentBranch(prospect.sucursal) &&
      !prospectAlreadyHasAlta(prospect)
  );
}

function renderPendingAltas() {
  const pendingAltas = getPendingAltas();

  pendingAltasTableBody.innerHTML = pendingAltas
    .map(
      (prospect) => `
        <tr>
          <td>
            <div class="alta-pending-primary">
              <strong>${escapeHtml(prospect.nombre)}</strong>
              <small>${escapeHtml(prospect.telefono)}</small>
            </div>
          </td>
          <td>${escapeHtml(prospect.telefono)}</td>
          <td>${escapeHtml(prospect.sucursal)}</td>
          <td>
            ${escapeHtml(prospect.curso)}
            <small>${escapeHtml(prospect.origen || "Inscrita desde CRM")}</small>
          </td>
          <td><span class="status-pill prospect-access-pill">${escapeHtml(prospect.accesoInteres || "-")}</span></td>
          <td><button class="table-action action-edit alta-action-button" type="button" data-action="alta" data-id="${prospect.id}">Preparar alta</button></td>
        </tr>
      `
    )
    .join("");

  pendingAltasEmptyState.hidden = pendingAltas.length > 0;
}

function getStudentInscriptionDate(student) {
  return getStudentStartDateValue(student);
}

function getCurrentWeekRange(dateValue = getCurrentMexicoDateValue()) {
  const baseDate = new Date(`${dateValue}T12:00:00`);
  if (Number.isNaN(baseDate.getTime())) {
    return {
      from: dateValue,
      to: dateValue,
    };
  }

  const day = baseDate.getDay();
  const diffToMonday = day === 0 ? -6 : 1 - day;
  const start = new Date(baseDate);
  start.setDate(baseDate.getDate() + diffToMonday);
  const end = new Date(start);
  end.setDate(start.getDate() + 6);

  return {
    from: formatDateForInput(start),
    to: formatDateForInput(end),
  };
}

function getFilteredAltaHistory() {
  return students
    .filter((student) => matchesCurrentBranch(student.sucursal) && !isStudentDeleted(student))
    .sort((a, b) => {
      const dateA = getStudentAltaCreatedDate(a) || "0000-00-00";
      const dateB = getStudentAltaCreatedDate(b) || "0000-00-00";
      if (dateA !== dateB) {
        return dateB.localeCompare(dateA);
      }
      return String(b.createdAt || "").localeCompare(String(a.createdAt || ""));
    });
}

function getCurrentWeekAltaHistory(dateValue = getCurrentMexicoDateValue()) {
  const currentWeek = getCurrentWeekRange(dateValue);
  return getFilteredAltaHistory().filter((student) => {
    const altaCreatedDate = getStudentAltaCreatedDate(student);
    return altaCreatedDate && altaCreatedDate >= currentWeek.from && altaCreatedDate <= currentWeek.to;
  });
}

function getAltaHistoryForDate(dateValue) {
  const normalizedDate = String(dateValue || "").trim();
  if (!normalizedDate) {
    return [];
  }

  return getFilteredAltaHistory().filter((student) => getStudentAltaCreatedDate(student) === normalizedDate);
}

function getAltaPendingFilterLabel(filterValue = activeAltaPendingFilter) {
  if (filterValue === "weekday") {
    return "Entre semana";
  }
  if (filterValue === "weekend") {
    return "Fin de semana";
  }
  return "Todas";
}

function classifyAltaScheduleType(student) {
  if (normalizeLooseText(__veneziaGet(student, "diaClases")) === "jueves") {
    // Desde el nuevo esquema de horarios, jueves es un dia de clase individual
    // (igual que viernes/sabado/domingo), no el antiguo bloque "Entre semana".
    return "weekend";
  }
  const scheduleText = [
    __veneziaGet(student, "diaClases"),
    __veneziaGet(student, "horario"),
    __veneziaGet(student, "modalidad"),
    __veneziaGet(student, "tipoHorario"),
    __veneziaGet(student, "frecuencia"),
    __veneziaGet(student, "turno"),
    __veneziaGet(student, "schedule"),
  ]
    .map(normalizeLooseText)
    .filter(Boolean)
    .join(" | ");

  if (!scheduleText) {
    return "unknown";
  }

  const weekdayPatterns = [
    /\bentre semana\b/,
    /\blunes\b/,
    /\bmartes\b/,
    /\bmiercoles\b/,
    /\bjueves\b/,
    /\b3 dias\b/,
    /\btres dias\b/,
    /\blunes a jueves\b/,
    /\bmartes y jueves\b/,
    /\blunes y miercoles\b/,
  ];
  const weekendPatterns = [
    /\bfin de semana\b/,
    /\bviernes\b/,
    /\bsabado\b/,
    /\bdomingo\b/,
    /\b1 dia\b/,
    /\bun dia\b/,
    /\bviernes y sabado\b/,
    /\bsabado y domingo\b/,
  ];

  if (weekendPatterns.some((pattern) => pattern.test(scheduleText))) {
    return "weekend";
  }
  if (weekdayPatterns.some((pattern) => pattern.test(scheduleText))) {
    return "weekday";
  }
  return "unknown";
}

function normalizeDirectorContactScope(value) {
  const normalizedValue = normalizeLooseText(value);
  if (!normalizedValue) {
    return "";
  }
  if (normalizedValue === "all" || normalizedValue.includes("toda la sucursal") || normalizedValue.includes("general")) {
    return "all";
  }
  if (normalizedValue === "weekday" || normalizedValue.includes("entre semana")) {
    return "weekday";
  }
  if (
    normalizedValue === "weekend" ||
    normalizedValue.includes("fin de semana") ||
    normalizedValue.includes("sabado") ||
    normalizedValue.includes("domingo") ||
    normalizedValue.includes("viernes")
  ) {
    return "weekend";
  }
  return "";
}

function getDirectorContactScopeLabel(value) {
  return __veneziaGet(DIRECTOR_CONTACT_SCOPE_OPTIONS.find((option) => option.value === normalizeDirectorContactScope(value)), "label") || "Sin definir / único responsable";
}

function isDirectorInternalRole(role) {
  return String(role || "").trim() === "Director de sucursal";
}

function getLinkedStaffRecordForInternalUser(user) {
  if (!user) {
    return null;
  }

  return (
    staffRecords.find((record) => record.linkedUserId === user.id) ||
    staffRecords.find((record) => record.username && record.username === user.username) ||
    null
  );
}

function getDirectorContactBootstrapRule(branch, scheduleType) {
  const normalizedBranch = normalizeLooseText(branch);
  const normalizedScheduleType = String(scheduleType || "").trim().toLowerCase();

  return (
    DIRECTOR_CONTACT_BOOTSTRAP_RULES.find(
      (rule) =>
        normalizeLooseText(rule.branch) === normalizedBranch &&
        String(rule.scheduleType || "").trim().toLowerCase() === normalizedScheduleType
    ) || null
  );
}

function getDirectorContactCandidatesForBranch(branch) {
  const normalizedBranch = normalizeLooseText(branch);
  if (!normalizedBranch) {
    return [];
  }

  const candidates = internalUsers
    .filter((user) => String(user.status || "Activo").trim().toLowerCase() !== "inactivo")
    .filter((user) => isDirectorInternalRole(user.role))
    .map((user) => {
      const linkedStaff = getLinkedStaffRecordForInternalUser(user);
      const resolvedBranch = __veneziaGet(linkedStaff, "sucursal") || user.branch || "";
      const phone = normalizePhone(__veneziaGet(linkedStaff, "telefono") || user.phone);
      const coverage = normalizeDirectorContactScope(__veneziaGet(linkedStaff, "contactScheduleScope"));
      const position = __veneziaGet(linkedStaff, "puesto") || user.role || "";
      const name = __veneziaGet(linkedStaff, "nombre") || user.fullName || "";

      return {
        userId: user.id,
        branch: resolvedBranch,
        phone,
        coverage,
        position,
        name,
      };
    })
    .filter((candidate) => normalizeLooseText(candidate.branch) === normalizedBranch)
    .filter((candidate) => Boolean(candidate.phone) && String(candidate.name || "").trim());

  const getPriority = (position) => {
    const normalizedPosition = normalizeLooseText(position);
    if (normalizedPosition === "director de sucursal") return 0;
    if (normalizedPosition === "director administrativo de sucursal") return 1;
    if (normalizedPosition === "gerente de sucursal") return 2;
    return 99;
  };

  return candidates
    .sort((left, right) => {
      const priorityDiff = getPriority(left.position) - getPriority(right.position);
      if (priorityDiff !== 0) {
        return priorityDiff;
      }
      return String(left.name || "").localeCompare(String(right.name || ""), "es-MX");
    })
    .filter((candidate, index, collection) => collection.findIndex((item) => item.userId === candidate.userId) === index);
}

function getUniquePhonesFromDirectorCandidates(candidates) {
  return Array.from(new Set(candidates.map((candidate) => normalizePhone(candidate.phone)).filter(Boolean)));
}

function resolveDirectorContactByBranchAndSchedule(branch, scheduleType = "unknown") {
  const candidates = getDirectorContactCandidatesForBranch(branch);
  const uniquePhones = getUniquePhonesFromDirectorCandidates(candidates);

  if (candidates.length === 1) {
    return {
      phone: candidates[0].phone,
      source: "branch-single-director",
      candidate: candidates[0],
    };
  }

  if (candidates.length > 1) {
    const scopedMatches =
      scheduleType === "weekday" || scheduleType === "weekend"
        ? candidates.filter((candidate) => candidate.coverage === scheduleType)
        : [];
    const scopedMatchPhones = getUniquePhonesFromDirectorCandidates(scopedMatches);
    if (scopedMatches.length === 1 || scopedMatchPhones.length === 1) {
      return {
        phone: __veneziaGet(scopedMatches[0], "phone") || scopedMatchPhones[0] || "",
        source: "branch-schedule-match",
        candidate: scopedMatches[0] || null,
      };
    }

    const generalMatches = candidates.filter((candidate) => candidate.coverage === "all");
    const generalMatchPhones = getUniquePhonesFromDirectorCandidates(generalMatches);
    if (generalMatches.length === 1 || generalMatchPhones.length === 1) {
      return {
        phone: __veneziaGet(generalMatches[0], "phone") || generalMatchPhones[0] || "",
        source: "branch-general-director",
        candidate: generalMatches[0] || null,
      };
    }

    if (uniquePhones.length === 1) {
      return {
        phone: uniquePhones[0],
        source: "branch-shared-phone",
        candidate: candidates[0] || null,
      };
    }
  }

  const bootstrapRule = getDirectorContactBootstrapRule(branch, scheduleType);
  if (bootstrapRule) {
    return {
      phone: normalizePhone(bootstrapRule.phone),
      source: "bootstrap-rule",
      candidate: null,
    };
  }

  return {
    phone: "",
    source: candidates.length > 0 ? "ambiguous-branch-directors" : "missing-branch-director",
    candidate: null,
  };
}

function buildWhatsAppUrlWithMessage(phone, message) {
  return `https://wa.me/${OFFICIAL_WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

function hasPendingCourseStart(student, today = getCurrentMexicoDateValue()) {
  const startDate = getStudentCourseStartDateValue(student);
  return Boolean(startDate) && startDate >= today;
}

function getAltaPendingDebugEntry(student) {
  return {
    id: __veneziaGet(student, "id") || "-",
    nombre: __veneziaGet(student, "nombre") || "-",
    fechaAlta: getStudentAltaCreatedDate(student) || "-",
    fechaInicio: getStudentCourseStartDateValue(student) || "-",
    curso: __veneziaGet(student, "curso") || "-",
    diaClases: String(__veneziaGet(student, "diaClases") || "").trim() || "-",
    horario: String(__veneziaGet(student, "horario") || "").trim() || "-",
    modalidadDetectada: classifyAltaScheduleType(student),
  };
}

function matchesAltaPendingMonth(student, month) {
  if (!month) {
    return true;
  }

  const altaCreatedDate = getStudentAltaCreatedDate(student);
  const courseStartDate = getStudentCourseStartDateValue(student);
  return isDateInMonth(altaCreatedDate, month) || isDateInMonth(courseStartDate, month);
}

function getAltasPendientesPorIniciarDataset({
  month = selectedMonth,
  scheduleFilter = activeAltaPendingFilter,
  today = getCurrentMexicoDateValue(),
} = {}) {
  const baseRecords = getFilteredAltaHistory();
  const monthFiltered = baseRecords.filter((student) => matchesAltaPendingMonth(student, month));
  const pendingStartFiltered = monthFiltered.filter((student) => hasPendingCourseStart(student, today));
  const finalRecords = scheduleFilter === "all"
    ? pendingStartFiltered
    : pendingStartFiltered.filter((student) => classifyAltaScheduleType(student) === scheduleFilter);

  console.log("[Altas pendientes por iniciar] Dataset base", {
    month,
    scheduleFilter,
    today,
    count: baseRecords.length,
    records: baseRecords.map(getAltaPendingDebugEntry),
  });
  console.log("[Altas pendientes por iniciar] Después de filtro mes", {
    month,
    count: monthFiltered.length,
    excluded: baseRecords
      .filter((student) => !matchesAltaPendingMonth(student, month))
      .map(getAltaPendingDebugEntry),
  });
  console.log("[Altas pendientes por iniciar] Después de filtro no han iniciado", {
    today,
    count: pendingStartFiltered.length,
    excluded: monthFiltered
      .filter((student) => !hasPendingCourseStart(student, today))
      .map(getAltaPendingDebugEntry),
  });
  console.log("[Altas pendientes por iniciar] Después de filtro modalidad", {
    scheduleFilter,
    count: finalRecords.length,
    excluded: scheduleFilter === "all"
      ? []
      : pendingStartFiltered
          .filter((student) => classifyAltaScheduleType(student) !== scheduleFilter)
          .map(getAltaPendingDebugEntry),
  });

  return {
    baseRecords,
    monthFiltered,
    pendingStartFiltered,
    finalRecords,
  };
}

function getAltasPendientesPorIniciar(options = {}) {
  return getAltasPendientesPorIniciarDataset(options).finalRecords;
}

function isStudentEligibleForAltaContinuityStart(student) {
  const normalizedStatus = normalizeLooseText(getStudentStatus(student));
  const continuityStatus = normalizeContinuitySelection(__veneziaGet(student, "continuityStatus"));
  const nextCourse = normalizeNextCourse(__veneziaGet(student, "nextCourse"));
  const nextCourseStartDate = normalizeLocalDateKey(__veneziaGet(student, "nextCourseStartDate"));

  if (!matchesCurrentBranch(__veneziaGet(student, "sucursal"))) {
    return false;
  }
  if (isStudentDeleted(student)) {
    return false;
  }
  if (["baja temporal", "baja definitiva", "archivada", "archivado"].includes(normalizedStatus)) {
    return false;
  }
  if (normalizeLifecycleStatus(__veneziaGet(student, "lifecycleStatus")) === STUDENT_LIFECYCLE_STATUS.ARCHIVED_NO_CONTINUATION) {
    return false;
  }
  if (continuityStatus !== "will_continue") {
    return false;
  }

  return Boolean(nextCourse && nextCourseStartDate);
}

function getContinuidadesPorIniciarDataset() {
  return students
    .filter(isStudentEligibleForAltaContinuityStart)
    .sort((left, right) => {
      const leftDate = normalizeLocalDateKey(__veneziaGet(left, "nextCourseStartDate")) || "9999-99-99";
      const rightDate = normalizeLocalDateKey(__veneziaGet(right, "nextCourseStartDate")) || "9999-99-99";
      if (leftDate !== rightDate) {
        return leftDate.localeCompare(rightDate);
      }
      return String(__veneziaGet(left, "nombre") || "").localeCompare(
        String(__veneziaGet(right, "nombre") || ""),
        "es-MX"
      );
    });
}

function renderContinuidadesPorIniciar() {
  if (!altaContinuityTableBody || !altaContinuityEmptyState) {
    return;
  }

  const continuityStudents = getContinuidadesPorIniciarDataset();
  altaContinuityTableBody.innerHTML = continuityStudents
    .map((student) => {
      const nextCourse = normalizeNextCourse(__veneziaGet(student, "nextCourse"));
      const nextCourseStartDate = normalizeLocalDateKey(__veneziaGet(student, "nextCourseStartDate"));
      return `
        <tr>
          <td>
            <div class="alta-pending-primary">
              <strong>${escapeHtml(__veneziaGet(student, "nombre") || "-")}</strong>
              <small>${escapeHtml(__veneziaGet(student, "telefono") || "-")}</small>
            </div>
          </td>
          <td>${escapeHtml(__veneziaGet(student, "curso") || "-")}</td>
          <td>${escapeHtml(nextCourse || "-")}</td>
          <td>${escapeHtml(nextCourseStartDate || "-")}</td>
          <td><span class="status-pill prospect-access-pill">Por activar</span></td>
          <td>
            <button class="table-action secondary-btn" type="button" disabled aria-disabled="true">Activar nuevo ciclo</button>
          </td>
        </tr>
      `;
    })
    .join("");

  altaContinuityEmptyState.hidden = continuityStudents.length > 0;
}

function syncAltaPendingFilterChips() {
  altaPendingFilterChips.forEach((chip) => {
    const isActive = chip.dataset.altaPendingFilter === activeAltaPendingFilter;
    chip.classList.toggle("is-active", isActive);
    chip.setAttribute("aria-pressed", isActive ? "true" : "false");
  });
}

function getActiveStudentBranchSummary() {
  const activeStudents = students.filter((student) => !isStudentDeleted(student));
  const tlaxcalaCount = activeStudents.filter(
    (student) => normalizeInternalLookupValue(student.sucursal) === "tlaxcala"
  ).length;
  const pueblaCount = activeStudents.filter(
    (student) => normalizeInternalLookupValue(student.sucursal) === "puebla"
  ).length;

  return {
    tlaxcalaCount,
    pueblaCount,
    totalCount: activeStudents.length,
  };
}

function renderAltaHistory() {
  const today = getCurrentMexicoDateValue();
  const altaHistory = getFilteredAltaHistory();
  const currentWeekAltas = getCurrentWeekAltaHistory(today);
  const currentDayAltas = getAltaHistoryForDate(today);
  const pendingAltasDataset = getAltasPendientesPorIniciarDataset();
  const visibleAltas = pendingAltasDataset.finalRecords;
  const dayCount = currentDayAltas.length;
  const weekCount = currentWeekAltas.length;
  const monthCount = altaHistory.filter((student) => isDateInMonth(getStudentAltaCreatedDate(student), selectedMonth)).length;

  if (altaDayCount) {
    altaDayCount.textContent = dayCount;
  }
  if (altaWeekCount) {
    altaWeekCount.textContent = weekCount;
  }
  if (altaMonthCount) {
    altaMonthCount.textContent = monthCount;
  }
  if (altaPendingStartCount) {
    altaPendingStartCount.textContent = visibleAltas.length;
  }
  if (altaPendingStartMeta) {
    altaPendingStartMeta.textContent = `${formatMonthLabelEs(selectedMonth)} · ${getAltaPendingFilterLabel()}`;
  }
  syncAltaPendingFilterChips();
  renderContinuidadesPorIniciar();

  altaHistoryTableBody.innerHTML = visibleAltas
    .map((student) => {
      const altaCreatedDate = getStudentAltaCreatedDate(student);
      const courseStartDate = getStudentCourseStartDateValue(student);
      return `
        <tr>
          <td><span class="alta-history-code">${escapeHtml(student.studentCode || student.id || "-")}</span></td>
          <td>${escapeHtml(altaCreatedDate || "-")}</td>
          <td>${escapeHtml(courseStartDate || "-")}</td>
          <td>
            <div class="alta-history-primary">
              <strong>${escapeHtml(student.nombre || "-")}</strong>
              <small>${escapeHtml(student.telefono || "-")}</small>
            </div>
          </td>
          <td>${escapeHtml(student.sucursal || "-")}</td>
          <td>${escapeHtml(student.curso || "-")}</td>
          <td><span class="status-pill prospect-access-pill">${escapeHtml(student.accesoElegido || "-")}</span></td>
          <td>${escapeHtml(student.horario || "-")}</td>
          <td>${escapeHtml(student.metodoPago || "-")}</td>
          <td>${escapeHtml(student.cantidadPago || "-")}</td>
          <td>${escapeHtml(student.asesoraInscribio || student.usuarioAlta || "-")}</td>
          <td>
            <div class="actions-cell">
              <button class="table-action action-edit" type="button" data-action="edit-student" data-id="${student.id}">Editar</button>
              <button class="table-action secondary-btn" type="button" data-action="view-student-file" data-id="${student.id}">Ver expediente</button>
              <button class="table-action action-delete" type="button" data-action="delete-student" data-id="${student.id}">Eliminar</button>
            </div>
          </td>
        </tr>
      `;
    })
    .join("");

  altaHistoryEmptyState.hidden = visibleAltas.length > 0;
  altaHistoryEmptyState.textContent = "No hay altas pendientes por iniciar en este filtro";
}

function getActiveStudents() {
  return students.filter((student) => {
    const prospect = prospects.find((item) => item.id === student.prospectId);
    return (
      matchesCurrentBranch(student.sucursal) &&
      !isStudentDeleted(student) &&
      !isStudentCourseCompleted(student) &&
      (!prospect || prospect.estado === "Alta completada" || prospect.estado === "Inscrita")
    );
  });
}

function getStudentById(studentId) {
  return students.find((student) => student.id === studentId);
}

function getStudentReglamentoStatus(student) {
  const fechaConfirmacion = String(__veneziaGet(student, "fechaLecturaReglamento") || "").trim();
  return {
    confirmado: Boolean(__veneziaGet(student, "lecturaReglamento") || fechaConfirmacion),
    fechaConfirmacion,
  };
}

function getStudentContratoStatus(student) {
  const fechaConfirmacion = String(__veneziaGet(student, "fechaLecturaContrato") || "").trim();
  return {
    confirmado: Boolean(__veneziaGet(student, "lecturaContrato") || fechaConfirmacion),
    fechaConfirmacion,
  };
}

function getStudentDocumentKey(value) {
  return normalizeLooseText(value);
}

function getStudentDocumentCanonicalMap() {
  return new Map(
    STUDENT_DOCUMENT_REQUIREMENTS.map((documentName) => [getStudentDocumentKey(documentName), documentName])
  );
}

function getStudentDocumentAliasMap() {
  return new Map([
    [getStudentDocumentKey("INE / identificación oficial"), ["INE"]],
    [getStudentDocumentKey("Comprobante de estudios"), ["Comprobante de último grado de estudios"]],
    [getStudentDocumentKey("Reglamento / contrato firmado"), ["Reglamento Oficial 2027", "Carta Compromiso de Inscripción"]],
    [getStudentDocumentKey("Reglamento firmado"), ["Reglamento Oficial 2027"]],
    [getStudentDocumentKey("Contrato firmado"), ["Carta Compromiso de Inscripción"]],
    [getStudentDocumentKey("Contrato de inscripción"), ["Carta Compromiso de Inscripción"]],
    // Nombres anteriores (antes del 19/nov/2026): las alumnas que ya los
    // tenían entregados siguen apareciendo con su documento entregado.
    [getStudentDocumentKey("Reglamento interno"), ["Reglamento Oficial 2027"]],
    [getStudentDocumentKey("Contrato de alumno"), ["Carta Compromiso de Inscripción"]],
  ]);
}

function resolveStudentDocumentNames(value, canonicalByKey, aliasesByKey) {
  const key = getStudentDocumentKey(value);
  if (!key) {
    return [];
  }
  if (canonicalByKey.has(key)) {
    return [canonicalByKey.get(key)];
  }
  if (aliasesByKey.has(key)) {
    return aliasesByKey.get(key);
  }
  return [];
}

function parseStudentDocumentList(value) {
  const rawItems = Array.isArray(value)
    ? value
    : String(value || "")
        .split(",")
        .map((item) => item.trim());
  const canonicalByKey = getStudentDocumentCanonicalMap();
  const aliasesByKey = getStudentDocumentAliasMap();
  const seen = new Set();

  return rawItems
    .map((item) => String(item || "").trim())
    .filter((item) => item && item !== "-")
    .reduce(
      (items, item) => items.concat(resolveStudentDocumentNames(item, canonicalByKey, aliasesByKey)),
      []
    )
    .filter((item) => {
      const key = getStudentDocumentKey(item);
      if (!key || seen.has(key)) {
        return false;
      }
      seen.add(key);
      return true;
    });
}

function normalizeStudentDocumentationStatus(value) {
  const normalized = normalizeLooseText(value);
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
  return String(value || "").trim();
}

function getStudentDeliveredDocuments(student) {
  const delivered = parseStudentDocumentList(__veneziaGet(student, "documentosEntregados"));
  const status = normalizeStudentDocumentationStatus(__veneziaGet(student, "documentos"));

  if (status === "Completa" && delivered.length === 0) {
    return [...STUDENT_DOCUMENT_REQUIREMENTS];
  }

  return delivered;
}

function getStudentDocumentationState(student) {
  const status = normalizeStudentDocumentationStatus(__veneziaGet(student, "documentos"));
  const delivered = getStudentDeliveredDocuments(student || {});
  const deliveredKeys = new Set(delivered.map(getStudentDocumentKey));
  const missing = STUDENT_DOCUMENT_REQUIREMENTS.filter((documentName) => !deliveredKeys.has(getStudentDocumentKey(documentName)));
  let safeStatus = status;

  if (missing.length === 0) {
    safeStatus = "Completa";
  } else if (safeStatus === "Completa") {
    safeStatus = "Parcial";
  } else if (!safeStatus) {
    safeStatus = delivered.length > 0 ? "Parcial" : "Incompleta";
  }

  return {
    status: safeStatus,
    delivered,
    missing,
    complete: missing.length === 0,
  };
}

function getStudentDocumentationSaveState(statusValue, deliveredValue, previousStudent = null) {
  const previousDelivered = getStudentDeliveredDocuments(previousStudent || {});
  const previousUnknownDelivered = previousDelivered.filter(
    (documentName) =>
      !STUDENT_DOCUMENT_REQUIREMENTS.some((requiredName) => getStudentDocumentKey(requiredName) === getStudentDocumentKey(documentName))
  );
  let status = normalizeStudentDocumentationStatus(statusValue);
  const baseDelivered = parseStudentDocumentList(deliveredValue);
  const delivered = (status === "Completa" && baseDelivered.length === 0 ? [...STUDENT_DOCUMENT_REQUIREMENTS] : baseDelivered).concat(previousUnknownDelivered);
  const uniqueDelivered = parseStudentDocumentList(delivered);
  const deliveredKeys = new Set(uniqueDelivered.map(getStudentDocumentKey));
  const missing = STUDENT_DOCUMENT_REQUIREMENTS.filter((documentName) => !deliveredKeys.has(getStudentDocumentKey(documentName)));

  if (missing.length === 0) {
    status = "Completa";
  } else if (status === "Completa") {
    status = "Parcial";
  } else if (!status && uniqueDelivered.length > 0) {
    status = "Parcial";
  }

  return {
    status,
    delivered: uniqueDelivered,
    missing,
  };
}

function renderStudentDocumentCheckboxList(deliveredDocuments = [], datasetAttributes = "") {
  const deliveredKeys = new Set(parseStudentDocumentList(deliveredDocuments).map(getStudentDocumentKey));
  return STUDENT_DOCUMENT_REQUIREMENTS.map((documentName) => {
    const checked = deliveredKeys.has(getStudentDocumentKey(documentName)) ? "checked" : "";
    return `
      <label>
        <input type="checkbox" name="documentosEntregados" value="${escapeHtml(documentName)}" ${datasetAttributes} ${checked} />
        <span>${escapeHtml(documentName)}</span>
      </label>
    `;
  }).join("");
}

function getCheckedDocumentNames(container) {
  if (!container) {
    return [];
  }

  return Array.from(container.querySelectorAll('input[name="documentosEntregados"]:checked')).map((field) => field.value);
}

function areStudentDocumentListsEqual(left = [], right = []) {
  const leftKeys = parseStudentDocumentList(left).map(getStudentDocumentKey).sort();
  const rightKeys = parseStudentDocumentList(right).map(getStudentDocumentKey).sort();

  return leftKeys.length === rightKeys.length && leftKeys.every((key, index) => key === rightKeys[index]);
}

function renderAltaDocumentChecklist(student = null) {
  if (!altaDocumentChecklist) {
    return;
  }

  const state = getStudentDocumentationState(student || { documentos: __veneziaGet(altaDocumentosField, "value") || "" });
  altaDocumentChecklist.innerHTML = renderStudentDocumentCheckboxList(state.delivered);
}

function syncAltaDocumentStatusFromChecklist() {
  if (!altaDocumentosField || !altaDocumentChecklist) {
    return;
  }

  const currentStatus = normalizeStudentDocumentationStatus(altaDocumentosField.value);
  const checkedDocuments = getCheckedDocumentNames(altaDocumentChecklist);
  const saveState = getStudentDocumentationSaveState(currentStatus, checkedDocuments);

  if (saveState.missing.length === 0 && checkedDocuments.length > 0) {
    altaDocumentosField.value = "Completa";
  } else if (currentStatus === "Completa") {
    altaDocumentosField.value = "Parcial";
  }
}

function syncAltaChecklistFromDocumentationStatus() {
  if (!altaDocumentosField || !altaDocumentChecklist) {
    return;
  }

  if (normalizeStudentDocumentationStatus(altaDocumentosField.value) === "Completa") {
    Array.from(altaDocumentChecklist.querySelectorAll('input[name="documentosEntregados"]')).forEach((field) => {
      field.checked = true;
    });
  }
}

function renderAttendanceDocumentEditor(student) {
  const state = getStudentDocumentationState(student);
  const badge = state.complete
    ? "Completa"
    : state.missing.length === STUDENT_DOCUMENT_REQUIREMENTS.length
      ? "Sin docs"
      : `${state.missing.length} falt.`;
  return `
    <details class="attendance-doc-editor">
      <summary><span class="status-pill attendance-doc-pill">${escapeHtml(badge)}</span></summary>
      <div class="attendance-doc-checklist">
        ${renderStudentDocumentCheckboxList(
          state.delivered,
          `data-attendance-field="documento" data-student-id="${escapeHtml(student.id)}"`
        )}
      </div>
    </details>
  `;
}

function getStudentDocumentBadge(student) {
  const state = getStudentDocumentationState(student);
  if (state.complete) {
    return "Completa";
  }
  if (state.missing.length === STUDENT_DOCUMENT_REQUIREMENTS.length) {
    return "Sin docs";
  }
  return `${state.missing.length} falt.`;
}

function getStudentAttendanceBaseDate(student, history = []) {
  const explicitStartDate = getStudentStartDateValue(student);
  const fallbackStartDate =
    history
      .map((record) => String(record.fecha || "").trim())
      .filter(Boolean)
      .sort((a, b) => a.localeCompare(b))[0] || "";
  const sourceDate = explicitStartDate || fallbackStartDate;

  if (!sourceDate) {
    return "";
  }

  return alignDateToSelectedClassDay(sourceDate, __veneziaGet(student, "diaClases") || "");
}

function getStudentAttendanceSessionDates(student) {
  if (!student) {
    return [];
  }

  const sessions = [];
  getStudentAttendanceSessionGroups(student).forEach((group) => {
    group.slots.forEach((slot, slotIndex) => {
      sessions.push({
        key: slot.key,
        index: group.index,
        date: slot.date,
        classLabel: slot.classLabel,
        weekNumber: group.index + 1,
        weekdayLabel: slot.fullLabel,
        shortLabel: slot.shortLabel,
        slotIndex,
      });
    });
  });
  return sessions;
}

function getStudentAttendanceCalendar(student) {
  if (!student) {
    return [];
  }

  const weekdayStudent = isWeekdayStudent(student);
  const history = attendanceRecords
    .filter((record) => record.studentId === student.id)
    .sort((a, b) => a.fecha.localeCompare(b.fecha));
  const recordsByDate = new Map();
  history.forEach((record) => {
    if (!recordsByDate.has(record.fecha)) {
      recordsByDate.set(record.fecha, record);
    }
  });

  return getStudentAttendanceSessionDates(student).map((session, index) => {
    const record = recordsByDate.get(session.date) || null;

    return {
      classLabel: session.classLabel || `S${index + 1}`,
      date: session.date,
      weekNumber: session.weekNumber || index + 1,
      weekdayLabel: session.weekdayLabel || "",
      shortLabel: session.shortLabel || "",
      isWeekdayStudent: weekdayStudent,
      resultLabel: record ? ATTENDANCE_STATUS_LABELS[record.estado] || record.estado || "-" : "Pendiente",
      record,
    };
  });
}

function loadStudentIntoAlta(studentId) {
  const student = getStudentById(studentId);
  if (!student) {
    return;
  }

  const startDate = getStudentCourseStartDateValue(student);
  const altaDate = getStudentAltaCreatedDate(student) || getCurrentMexicoDateValue();

  document.getElementById("altaStudentId").value = student.id;
  document.getElementById("altaProspectId").value = student.prospectId || "";
  document.getElementById("altaStudentCode").value = student.studentCode || "";
  document.getElementById("altaFechaInscripcion").value = startDate;
  document.getElementById("altaNombre").value = student.nombre || "";
  document.getElementById("altaTelefono").value = student.telefono || "";
  document.getElementById("altaCorreo").value = student.correo || "";
  document.getElementById("altaDireccion").value = student.direccion || "";
  document.getElementById("altaFechaNacimiento").value = student.fechaNacimiento || "";
  document.getElementById("altaGenero").value = student.genero || "";
  document.getElementById("altaTutor").value = student.tutor || "";
  document.getElementById("altaClaveElector").value = student.claveElector || "";
  document.getElementById("altaEscolaridad").value = student.escolaridad || "";
  document.getElementById("altaContactoEmergencia").value = student.contactoEmergencia || "";
  document.getElementById("altaSucursal").value = student.sucursal || "";
  // Al editar una alumna existente se conservan sus valores guardados aunque
  // ya no estén en el catálogo de altas nuevas (allowLegacy): curso
  // "Maquillaje", acceso "Plata", día "Entre semana", horarios anteriores...
  updateAltaCursoOptions(student.curso || "", { allowLegacy: true });
  updateAltaAccesoOptions(student.accesoElegido || "", { allowLegacy: true });
  document.getElementById("altaFechaInicio").value = startDate;
  // Orden obligado: curso → día → horario (cada uno depende del anterior, ver
  // getAltaDiaClasesOptionsForCurso y getAltaHorarioOptionsForCurso).
  updateAltaDiaClasesOptions(student.diaClases || "", { allowLegacy: true });
  updateAltaHorarioOptions(student.horario || "", { allowLegacy: true });
  document.getElementById("altaAsesoraInscribio").value = normalizeAdvisorName(student.asesoraInscribio || student.usuarioAlta);
  document.getElementById("altaMetodoPago").value = student.metodoPago || "";
  document.getElementById("altaTipoPago").value = student.tipoPago || "";
  document.getElementById("altaCantidadPago").value = student.cantidadPago || "";
  document.getElementById("altaMensualidad").value = student.mensualidad || "";
  document.getElementById("altaApoyoGobierno").value = student.apoyoGobierno || "";
  document.getElementById("altaDocumentos").value = student.documentos || "";
  renderAltaDocumentChecklist(student);
  document.getElementById("altaTieneHijos").value = student.tieneHijos || "";
  document.getElementById("altaTrabajaActualmente").value = student.trabajaActualmente || "";
  document.getElementById("altaNotasMedicas").value = student.notasMedicas || "";
  document.getElementById("altaObservaciones").value = student.observaciones || "";
  syncAltaDateDisplay(altaDate);

  syncAltaAutoFields();
  altaForm.querySelector('button[type="submit"]').textContent = "Actualizar alta";
  clearAltaValidation();
  closeAltaConfirmation();
  renderAltaSummary(getAltaSummaryData(getAltaFormData()));
  renderAltaGroupChangeBox(student);
  setActiveModule("altas");
  scrollWindowToTopCompat();
}

function populateSelectWithValues(select, values, defaultLabel) {
  const previousValue = select.value;
  const uniqueValues = [...new Set(values.filter(Boolean))].sort((a, b) => a.localeCompare(b));
  select.innerHTML = [`<option value="">${defaultLabel}</option>`]
    .concat(uniqueValues.map((value) => `<option value="${escapeHtml(value)}">${escapeHtml(value)}</option>`))
    .join("");

  if (uniqueValues.includes(previousValue)) {
    select.value = previousValue;
  }
}

function populateAttendanceFilters() {
  const filters = [
    {
      element: attendanceSucursalFilter,
      defaultLabel: "Todas",
      options: getActiveSystemBranches(),
    },
    {
      element: attendanceCursoFilter,
      defaultLabel: "Todos",
      options: ["Uñas", "Pestañas", "Barbería", "Maquillaje"],
    },
    {
      element: attendanceHorarioFilter,
      defaultLabel: "Todos",
      // Incluye los horarios vigentes y los anteriores, para poder filtrar
      // tanto alumnas nuevas como las que ya tenian un horario distinto.
      options: [
        "9am a 1pm",
        "2pm a 6pm",
        "9am a 12pm",
        "12pm a 3pm",
        "4pm a 7pm",
        "9am a 11am",
        "12pm a 2pm",
        "3pm a 5pm",
        "1pm a 5pm",
      ],
    },
    {
      element: attendanceDayFilter,
      defaultLabel: "Todos",
      options: ["Jueves", "Viernes", "Sábado", "Domingo", "Martes y Miércoles", "Entre semana"],
    },
  ];

  filters.forEach(({ element, defaultLabel, options }) => {
    const previousValue = element.value;
    element.innerHTML = [`<option value="">${defaultLabel}</option>`]
      .concat(options.map((value) => `<option value="${escapeHtml(value)}">${escapeHtml(value)}</option>`))
      .join("");
    if (options.includes(previousValue)) {
      element.value = previousValue;
    }
  });
}

function getAttendanceRecord(studentId, date) {
  return attendanceRecords.find((record) => record.studentId === studentId && record.fecha === date);
}

function getAttendanceLogicalKey(studentId, date) {
  return `${String(studentId || "").trim()}::${normalizeLocalDateKey(date) || String(date || "").trim()}`;
}

function mapRemoteAttendanceRecord(record) {
  return {
    id: __veneziaGet(record, "id") || "",
    studentId: __veneziaGet(record, "student_id") || "",
    fecha: __veneziaGet(record, "attendance_date") || "",
    estado: __veneziaGet(record, "status") || "",
    observaciones: __veneziaGet(record, "notes") || "",
    recordedBy: __veneziaGet(record, "recorded_by") || "",
    createdAt: __veneziaGet(record, "created_at") || "",
  };
}

function mergeAttendanceRecordForSync(remoteRecord, localRecord) {
  if (!remoteRecord) {
    return localRecord;
  }

  return {
    ...remoteRecord,
    ...localRecord,
    id: remoteRecord.id || localRecord.id,
    studentId: remoteRecord.studentId || localRecord.studentId,
    fecha: remoteRecord.fecha || localRecord.fecha,
    estado: localRecord.estado || remoteRecord.estado || "",
    observaciones: String(localRecord.observaciones || "").trim()
      ? localRecord.observaciones
      : remoteRecord.observaciones || "",
    recordedBy: localRecord.recordedBy || remoteRecord.recordedBy || "",
    createdAt: remoteRecord.createdAt || localRecord.createdAt || new Date().toISOString(),
  };
}

function mergeAttendanceRecordIntoMemory(nextRecord) {
  const nextKey = getAttendanceLogicalKey(nextRecord.studentId, nextRecord.fecha);
  attendanceRecords = attendanceRecords.filter((item) => {
    const itemKey = getAttendanceLogicalKey(item.studentId, item.fecha);
    return item.id === nextRecord.id || itemKey !== nextKey;
  });

  const existingIndex = attendanceRecords.findIndex((item) => item.id === nextRecord.id);
  if (existingIndex >= 0) {
    attendanceRecords[existingIndex] = nextRecord;
  } else {
    attendanceRecords.unshift(nextRecord);
  }

  dataService.entities.attendance.setLocalCache(attendanceRecords);
}

async function fetchRemoteAttendanceRecordsByStudentDates(studentId, dates = []) {
  const normalizedStudentId = String(studentId || "").trim();
  const normalizedDates = [...new Set(dates.map((date) => normalizeLocalDateKey(date)).filter(Boolean))];
  if (!normalizedStudentId || normalizedDates.length === 0) {
    return new Map();
  }

  const client = getSupabaseClientOrThrow();
  const { data, error } = await client
    .from("attendance_records")
    .select("id,student_id,attendance_date,status,notes,recorded_by,created_at")
    .eq("student_id", normalizedStudentId)
    .in("attendance_date", normalizedDates)
    .order("created_at", { ascending: false });

  if (error) {
    throw error;
  }

  return (data || []).reduce((recordsByDate, remoteRecord) => {
    const mappedRecord = mapRemoteAttendanceRecord(remoteRecord);
    const dateKey = normalizeLocalDateKey(mappedRecord.fecha);
    if (!dateKey) {
      return recordsByDate;
    }
    if (recordsByDate.has(dateKey)) {
      console.warn("Se detectaron asistencias remotas duplicadas para la misma alumna y fecha.", {
        studentId: normalizedStudentId,
        attendanceDate: dateKey,
        keptId: recordsByDate.get(dateKey).id,
        ignoredId: mappedRecord.id,
      });
      return recordsByDate;
    }
    recordsByDate.set(dateKey, mappedRecord);
    return recordsByDate;
  }, new Map());
}

function isDuplicateKeySupabaseError(error) {
  const message = String(
    __veneziaGet(error, "message") ||
      __veneziaGet(error, "details") ||
      __veneziaGet(error, "hint") ||
      ""
  ).toLowerCase();
  return String(__veneziaGet(error, "code") || "").trim() === "23505" || message.includes("duplicate key");
}

function getAttendanceScopedStudents() {
  const today = getCurrentMexicoDateValue();
  return students.filter((student) => isStudentVisibleInAttendance(student, today)).filter((student) => {
    if (!matchesOperationalSystemBranch(student.sucursal, attendanceSucursalFilter.value)) {
      return false;
    }
    return true;
  });
}

function hasStudentAttendanceClassRecord(studentId) {
  return attendanceRecords.some(
    (record) => record.studentId === studentId && String(__veneziaGet(record, "estado") || "").trim()
  );
}

function getAttendanceStartedSummaryStudents() {
  return getAttendanceScopedStudents().filter((student) => hasStudentAttendanceClassRecord(student.id));
}

function getAttendanceUpcomingStartStudents() {
  const today = getCurrentMexicoDateValue();
  return students
    .filter((student) => (
      isStudentUpcomingStartForAttendance(student, today) ||
      (isStudentVisibleInAttendance(student, today) && !hasStudentAttendanceClassRecord(student.id))
    ))
    .filter((student) => {
      if (!matchesOperationalSystemBranch(student.sucursal, attendanceSucursalFilter.value)) {
        return false;
      }
      return true;
    });
}

function getAttendanceBranchesByCourse(studentsList = []) {
  return studentsList.reduce((accumulator, student) => {
    const course = String(student.curso || "").trim();
    const branch = String(student.sucursal || "").trim();
    if (!course || !branch) {
      return accumulator;
    }
    const courseBranches = accumulator.get(course) || new Set();
    courseBranches.add(branch);
    accumulator.set(course, courseBranches);
    return accumulator;
  }, new Map());
}

function getAttendanceScheduleFilterStudents(filter = activeAttendanceQuickFilter) {
  if (!filter || filter.type !== "schedule") {
    return [];
  }

  const startedStudents = getAttendanceStartedSummaryStudents();
  const branchesByCourse = getAttendanceBranchesByCourse(startedStudents);
  return startedStudents.filter((student) => {
    const course = String(student.curso || "").trim();
    if (course !== filter.course) {
      return false;
    }

    const scheduleSummary = getAttendanceStudentScheduleSummary(student, {
      includeBranch: (branchesByCourse.get(course)?.size || 0) > 1,
    });
    return scheduleSummary.key === filter.scheduleKey;
  });
}

function getAttendanceBaseStudentsForActiveFilter() {
  if (!activeAttendanceQuickFilter) {
    return getAttendanceScopedStudents();
  }

  if (activeAttendanceQuickFilter.type === "schedule") {
    return getAttendanceScheduleFilterStudents(activeAttendanceQuickFilter);
  }

  if (activeAttendanceQuickFilter.type === "pending-start") {
    return getAttendanceUpcomingStartStudents();
  }

  return getAttendanceScopedStudents();
}

function getAttendanceQuickFilterLabel() {
  if (!activeAttendanceQuickFilter) {
    return "";
  }

  if (activeAttendanceQuickFilter.type === "pending-start") {
    return "Por iniciar curso";
  }

  return [activeAttendanceQuickFilter.course, activeAttendanceQuickFilter.label]
    .filter(Boolean)
    .join(" · ");
}

function isAttendanceScheduleQuickFilterActive(course, scheduleKey) {
  return Boolean(
    activeAttendanceQuickFilter &&
      activeAttendanceQuickFilter.type === "schedule" &&
      activeAttendanceQuickFilter.course === course &&
      activeAttendanceQuickFilter.scheduleKey === scheduleKey
  );
}

function isAttendancePendingStartQuickFilterActive() {
  return Boolean(activeAttendanceQuickFilter && activeAttendanceQuickFilter.type === "pending-start");
}

function setAttendanceScheduleQuickFilter({ course = "", scheduleKey = "", label = "" } = {}) {
  activeAttendanceQuickFilter = {
    type: "schedule",
    course,
    scheduleKey,
    label,
  };
  attendanceTableExpanded = true;
  renderAttendanceTable();
}

function setAttendancePendingStartQuickFilter() {
  activeAttendanceQuickFilter = {
    type: "pending-start",
    label: "Por iniciar curso",
  };
  attendanceTableExpanded = true;
  renderAttendanceTable();
}

function clearAttendanceQuickFilter() {
  activeAttendanceQuickFilter = null;
  renderAttendanceTable();
}

function getAttendanceGraduateStudents() {
  return students
    .filter((student) => matchesCurrentBranch(student.sucursal))
    .filter((student) => !isStudentDeleted(student))
    .filter((student) => isStudentInAttendanceHistoryStatus(student))
    .sort((a, b) => {
      const startA = getStudentCourseStartDateValue(a) || "0000-00-00";
      const startB = getStudentCourseStartDateValue(b) || "0000-00-00";
      if (startA !== startB) {
        return startB.localeCompare(startA);
      }
      return String(a.nombre || "").localeCompare(String(b.nombre || ""));
    });
}

function renderAttendanceGraduatesTable() {
  if (!attendanceGraduatesTableBody || !attendanceGraduatesEmptyState) {
    return;
  }

  const graduateStudents = getAttendanceGraduateStudents();
  attendanceGraduatesTableBody.innerHTML = graduateStudents
    .map((student) => {
      const payment = getLatestPaymentRecordForStudent(student.id);
      const lifecycle = getStudentCollectionLifecycle(student, payment);
      const schedule = [student.diaClases, student.horario].filter(Boolean).join(" / ");
      return `
        <tr>
          <td>
            <div class="attendance-student-cell">
              <strong>${escapeHtml(student.nombre || "-")}</strong>
              <small>${escapeHtml(student.studentCode || student.portalUser || "-")}</small>
            </div>
          </td>
          <td>${escapeHtml(student.curso || "-")}</td>
          <td>${escapeHtml(student.sucursal || "-")}</td>
          <td>${escapeHtml(schedule || "-")}</td>
          <td>${escapeHtml(getStudentCourseStartDateValue(student) || "-")}</td>
          <td>${escapeHtml(getStudentStatus(student) || "-")}</td>
          <td>${escapeHtml(getContinuityStatusLabel(lifecycle.continuityStatus) || "-")}</td>
          <td>
            <div class="actions-cell">
              <button class="table-action secondary-btn" type="button" data-action="view-student-file" data-id="${student.id}">Ver expediente</button>
              <button class="table-action action-edit" type="button" data-action="reactivate-attendance" data-id="${student.id}">Reactivar alumna</button>
            </div>
          </td>
        </tr>
      `;
    })
    .join("");

  attendanceGraduatesEmptyState.hidden = graduateStudents.length > 0;
}

async function reactivateStudentAttendanceFromGraduates(studentId) {
  await updateStudentAttendanceStatus(studentId, "Activa", {
    confirmMessage: "¿Seguro que deseas reactivar a esta alumna? Volverá a aparecer como activa académicamente.",
    messages: {
      "missing-student": "No se encontró la alumna para reactivar en Asistencias.",
      "not-in-attendance-history": "Esta alumna no está marcada como Curso finalizado o baja.",
      "save-failed": "No se pudo reactivar la alumna en Supabase.",
    },
    onBlocked(reason) {
      if (reason === "not-in-attendance-history") {
        renderAttendanceTable();
      }
    },
    onSuccess() {
      renderAttendanceTable();
      if (activeStudentFileId === studentId) {
        renderStudentFile(studentId);
      }
    },
  });
}

function resolveAttendanceDropStatus() {
  const response = window.prompt(
    "Selecciona el tipo de baja:\n1. Baja temporal\n2. Baja definitiva\n\nEscribe 1 o 2."
  );
  const normalizedResponse = normalizeLooseText(response);

  if (!normalizedResponse) {
    return "";
  }
  if (normalizedResponse === "1" || normalizedResponse.includes("temporal")) {
    return "Baja temporal";
  }
  if (normalizedResponse === "2" || normalizedResponse.includes("definitiva")) {
    return "Baja definitiva";
  }

  alert("Selecciona una opción válida: 1 para Baja temporal o 2 para Baja definitiva.");
  return "";
}

async function dropStudentFromAttendance(studentId) {
  const student = getStudentById(studentId);
  const blocker = getStudentAttendanceStatusUpdateBlocker(student, "Baja temporal");
  if (blocker === "missing-student") {
    alert("No se encontró la alumna para dar de baja.");
    return;
  }
  if (blocker === "deleted-student") {
    alert("Esta alumna está eliminada. La baja no debe usarse como eliminación.");
    return;
  }
  if (blocker === "already-in-attendance-history") {
    alert("Esta alumna ya está fuera de Asistencias activas.");
    renderAttendanceTable();
    return;
  }

  const nextStatus = resolveAttendanceDropStatus();
  if (!nextStatus) {
    return;
  }

  await updateStudentAttendanceStatus(studentId, nextStatus, {
    confirmMessage: "¿Seguro que deseas dar de baja a esta alumna? Se conservarán pagos, asistencias, documentos e historial.",
    messages: {
      "missing-student": "No se encontró la alumna para dar de baja.",
      "deleted-student": "Esta alumna está eliminada. La baja no debe usarse como eliminación.",
      "already-in-attendance-history": "Esta alumna ya está fuera de Asistencias activas.",
      "save-failed": "No se pudo guardar la baja en Supabase.",
    },
    onBlocked(reason) {
      if (reason === "already-in-attendance-history") {
        renderAttendanceTable();
      }
    },
    onSuccess() {
      renderAttendanceTable();
      if (activeStudentFileId === studentId) {
        renderStudentFile(studentId);
      }
    },
  });
}

function getAttendanceCourseSummaryItems(studentsList = getAttendanceScopedStudents()) {
  const preferredOrder = ["Uñas", "Pestañas", "Barbería", "Maquillaje"];
  const branchesByCourse = getAttendanceBranchesByCourse(studentsList);
  const summaryByCourse = studentsList.reduce((accumulator, student) => {
    const course = String(student.curso || "").trim();
    if (!course) {
      return accumulator;
    }
    const courseSummary = accumulator.get(course) || {
      course,
      count: 0,
      schedules: new Map(),
    };
    const scheduleSummary = getAttendanceStudentScheduleSummary(student, {
      includeBranch: (branchesByCourse.get(course)?.size || 0) > 1,
    });

    courseSummary.count += 1;
    if (scheduleSummary.key) {
      const currentSchedule = courseSummary.schedules.get(scheduleSummary.key) || {
        ...scheduleSummary,
        count: 0,
      };
      currentSchedule.count += 1;
      courseSummary.schedules.set(scheduleSummary.key, currentSchedule);
    }
    accumulator.set(course, courseSummary);
    return accumulator;
  }, new Map());

  const dynamicCourses = Array.from(summaryByCourse.keys()).filter((course) => !preferredOrder.includes(course));
  return preferredOrder
    .concat(dynamicCourses.sort((left, right) => left.localeCompare(right)))
    .filter((course, index, collection) => collection.indexOf(course) === index)
    .map((course) => summaryByCourse.get(course))
    .filter((summary) => summary && summary.count > 0)
    .map((summary) => ({
      course: summary.course,
      count: summary.count,
      schedules: Array.from(summary.schedules.values())
        .filter((schedule) => schedule.count > 0)
        .sort(compareAttendanceScheduleSummaryItems),
    }));
}

function getAttendanceScheduleDayDisplay(dayLabel) {
  const normalizedDay = normalizeAttendanceDayLabel(dayLabel);
  if (normalizedDay === "Martes y Miércoles") return "Mar/Mié";
  if (normalizedDay === "Jueves") return "Jue";
  if (normalizedDay === "Viernes") return "Vie";
  if (normalizedDay === "Sábado") return "Sáb";
  if (normalizedDay === "Domingo") return "Dom";
  return "";
}

function getAttendanceScheduleDaySortValue(dayLabel) {
  return __veneziaCoalesce({
    "Entre semana": 0,
    "Martes y Miércoles": 1,
    Jueves: 2,
    Viernes: 3,
    Sábado: 4,
    Domingo: 5,
  }[normalizeAttendanceDayLabel(dayLabel)], 9);
}

function getAttendanceStudentScheduleSummary(student, options = {}) {
  const { includeBranch = false } = options;
  const day = normalizeAttendanceDayLabel(__veneziaGet(student, "diaClases"));
  const dayDisplay = getAttendanceScheduleDayDisplay(day);
  const schedule = String(__veneziaGet(student, "horario") || "").trim();
  const modality = String(__veneziaGet(student, "modalidad") || "").trim();
  const branch = includeBranch ? String(__veneziaGet(student, "sucursal") || "").trim() : "";
  const baseSchedule = schedule || modality || "Horario sin definir";
  const labelParts = [
    dayDisplay ? `${dayDisplay} ${baseSchedule}` : baseSchedule,
    modality && modality !== schedule ? modality : "",
    branch,
  ].filter(Boolean);

  return {
    key: [day, schedule, modality, branch].join("|"),
    label: labelParts.join(" · "),
    daySort: getAttendanceScheduleDaySortValue(day),
    scheduleSort: baseSchedule,
    branchSort: branch,
  };
}

function compareAttendanceScheduleSummaryItems(left, right) {
  if (left.daySort !== right.daySort) {
    return left.daySort - right.daySort;
  }
  const scheduleComparison = String(left.scheduleSort || "").localeCompare(
    String(right.scheduleSort || ""),
    "es",
    { numeric: true, sensitivity: "base" }
  );
  if (scheduleComparison !== 0) {
    return scheduleComparison;
  }
  return String(left.branchSort || "").localeCompare(String(right.branchSort || ""), "es", {
    numeric: true,
    sensitivity: "base",
  });
}

function getFilteredStudentsForAttendance() {
  return getAttendanceBaseStudentsForActiveFilter().filter((student) => {
    const normalizedSearch = activeAttendanceSearch.trim().toLowerCase();
    const searchableText = [
      student.nombre,
      student.portalUser,
      student.telefono,
      student.studentCode,
    ].join(" ").toLowerCase();

    if (normalizedSearch && !searchableText.includes(normalizedSearch)) return false;

    if (!activeAttendanceQuickFilter) {
      if (!matchesOperationalSystemBranch(student.sucursal, attendanceSucursalFilter.value)) return false;
      if (attendanceCursoFilter.value && student.curso !== attendanceCursoFilter.value) return false;
      if (attendanceHorarioFilter.value && student.horario !== attendanceHorarioFilter.value) return false;
      if (
        attendanceDayFilter.value &&
        normalizeAttendanceDayLabel(student.diaClases) !== normalizeAttendanceDayLabel(attendanceDayFilter.value)
      ) {
        return false;
      }
    }
    return true;
  });
}

function renderAttendanceOptions(selectedValue) {
  return ATTENDANCE_STATUS_OPTIONS.map((option) => {
    const label = option ? ATTENDANCE_STATUS_LABELS[option] || option : "-";
    return `<option value="${escapeHtml(option)}" ${option === selectedValue ? "selected" : ""}>${escapeHtml(label)}</option>`;
  }).join("");
}

function getAttendanceSessionCountForCourse(course) {
  return getLegacyAttendanceSessionCountForCourse(course);
}

function getAttendanceSessionCount(studentsList = []) {
  if (studentsList.length === 0) {
    const explicitCourse = attendanceCursoFilter.value;
    return explicitCourse ? getAttendanceSessionCountForCourse(explicitCourse) : DEFAULT_ATTENDANCE_SESSION_COUNT;
  }

  return studentsList.reduce(
    (maxCount, student) => Math.max(maxCount, getStudentExpectedSessionCount(student)),
    DEFAULT_ATTENDANCE_SESSION_COUNT
  );
}

const WEEKDAY_ATTENDANCE_DAYS = [
  { key: "tue", shortLabel: "Mar", fullLabel: "Martes", weekdayIndex: 2, dayOffset: 0 },
  { key: "wed", shortLabel: "Mie", fullLabel: "Miércoles", weekdayIndex: 3, dayOffset: 1 },
  { key: "thu", shortLabel: "Jue", fullLabel: "Jueves", weekdayIndex: 4, dayOffset: 2 },
];

// "Martes y Miércoles" (grupo agregado el 03/sep/2026, ver ALTA_COURSE_CATALOG)
// son 2 clases por semana en vez de 1. Reutiliza el mismo mecanismo de "slots por
// semana" que ya existía para "Entre semana" (3 días), solo que con 2 días.
const MARTES_MIERCOLES_ATTENDANCE_DAYS = [
  { key: "tue", shortLabel: "Mar", fullLabel: "Martes", weekdayIndex: 2, dayOffset: 0 },
  { key: "wed", shortLabel: "Mie", fullLabel: "Miércoles", weekdayIndex: 3, dayOffset: 1 },
];

// Mapa único de "días de clase" que representan varias sesiones por semana (no un
// solo día). getAttendanceSessionGroups/isWeekdayAttendanceDay/alignDateToSelectedClassDay
// usan este mapa para generar automáticamente una columna "Semana N" con un slot
// (y una fecha) por cada día del grupo. Agregar un nuevo día/horario aquí es lo único
// que se necesita para que Asistencias, el expediente y Mi Venezia generen bien
// las fechas de un grupo con más de una clase por semana.
const MULTI_DAY_ATTENDANCE_SCHEDULES = {
  "Entre semana": WEEKDAY_ATTENDANCE_DAYS,
  "Martes y Miércoles": MARTES_MIERCOLES_ATTENDANCE_DAYS,
};

function normalizeAttendanceDayLabel(dayLabel) {
  const normalized = String(dayLabel || "").trim().toLowerCase();
  if (!normalized) {
    return "";
  }

  if (normalized === "jueves") return "Jueves";
  if (normalized === "viernes") return "Viernes";
  if (normalized === "sábado" || normalized === "sabado") return "Sábado";
  if (normalized === "domingo") return "Domingo";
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
    normalized === "martes y miércoles" ||
    normalized === "martes y miercoles" ||
    normalized === "martes-miércoles" ||
    normalized === "martes-miercoles" ||
    normalized === "martes miercoles"
  ) {
    return "Martes y Miércoles";
  }

  return String(dayLabel || "").trim();
}

function isWeekdayAttendanceDay(dayLabel) {
  return Object.prototype.hasOwnProperty.call(MULTI_DAY_ATTENDANCE_SCHEDULES, normalizeAttendanceDayLabel(dayLabel));
}

function isWeekdayStudent(student) {
  return isWeekdayAttendanceDay(__veneziaGet(student, "diaClases"));
}

function addDaysToDateValue(dateValue, days) {
  const date = new Date(`${dateValue}T12:00:00`);
  date.setDate(date.getDate() + days);
  return formatDateForInput(date);
}

function getAttendanceSessionDates(baseDate, sessionCount = DEFAULT_ATTENDANCE_SESSION_COUNT) {
  return Array.from({ length: sessionCount }, (_, index) => ({
    key: `s${index + 1}`,
    date: addDaysToDateValue(baseDate, index * 7),
  }));
}

function getAttendanceWeekdayIndex(dayLabel) {
  const normalizedDay = normalizeAttendanceDayLabel(dayLabel);
  const multiDaySchedule = MULTI_DAY_ATTENDANCE_SCHEDULES[normalizedDay];
  if (multiDaySchedule) {
    // Ancla en el primer día del grupo (ej. Martes para "Entre semana" y para
    // "Martes y Miércoles"); alignDateToSelectedClassDay ajusta desde ahí.
    return Math.min(...multiDaySchedule.map((day) => day.weekdayIndex));
  }
  return __veneziaCoalesce({
    Jueves: 4,
    Viernes: 5,
    Sábado: 6,
    Domingo: 0,
  }[normalizedDay], null);
}

function alignDateToSelectedClassDay(dateValue, dayLabel) {
  const normalizedDay = normalizeAttendanceDayLabel(dayLabel);
  const weekday = getAttendanceWeekdayIndex(normalizedDay);
  if (weekday === null) {
    return dateValue;
  }

  const date = new Date(`${dateValue}T12:00:00`);
  const multiDaySchedule = MULTI_DAY_ATTENDANCE_SCHEDULES[normalizedDay];
  if (multiDaySchedule) {
    const weekdayIndexes = multiDaySchedule.map((day) => day.weekdayIndex);
    const minWeekday = Math.min(...weekdayIndexes);
    const maxWeekday = Math.max(...weekdayIndexes);
    const currentDay = date.getDay();
    if (currentDay >= minWeekday && currentDay <= maxWeekday) {
      date.setDate(date.getDate() - (currentDay - minWeekday));
      return formatDateForInput(date);
    }
  }
  const diff = (weekday - date.getDay() + 7) % 7;
  date.setDate(date.getDate() + diff);
  return formatDateForInput(date);
}

function getAttendanceBaseDate(studentsList) {
  const firstStartDate =
    studentsList
      .map((student) => getStudentStartDateValue(student))
      .filter(Boolean)
      .sort((a, b) => a.localeCompare(b))[0] || formatDateForInput(new Date());
  const selectedDay = attendanceDayFilter.value || __veneziaGet(studentsList[0], "diaClases") || "";
  return alignDateToSelectedClassDay(firstStartDate, selectedDay);
}

function getAttendanceSessionLabel(session) {
  const date = new Date(`${session.date}T12:00:00`);
  const dateLabel = date.toLocaleDateString("es-MX", { day: "2-digit", month: "short" });
  return `${dateLabel} / ${session.key}`;
}

function getAttendanceColumnLabel(columnIndex, studentsList = []) {
  const hasWeekdayStudents = studentsList.some((student) => isWeekdayStudent(student));
  return hasWeekdayStudents ? `Semana ${columnIndex + 1}` : `Clase ${columnIndex + 1}`;
}

function getAttendanceColumnDefinitions(studentsList = []) {
  const sessionCount = getAttendanceSessionCount(studentsList);
  return Array.from({ length: sessionCount }, (_, index) => ({
    key: `s${index + 1}`,
    index,
    label: getAttendanceColumnLabel(index, studentsList),
  }));
}

function getAttendanceSessionGroups(baseDate, sessionCount = DEFAULT_ATTENDANCE_SESSION_COUNT, dayLabel = "") {
  const normalizedDay = normalizeAttendanceDayLabel(dayLabel);
  const multiDaySchedule = MULTI_DAY_ATTENDANCE_SCHEDULES[normalizedDay];

  if (multiDaySchedule) {
    return Array.from({ length: sessionCount }, (_, index) => ({
      key: `w${index + 1}`,
      index,
      label: `Semana ${index + 1}`,
      classLabel: `Semana ${index + 1}`,
      slots: multiDaySchedule.map((weekday) => ({
        key: `w${index + 1}-${weekday.key}`,
        date: addDaysToDateValue(baseDate, index * 7 + weekday.dayOffset),
        shortLabel: weekday.shortLabel,
        fullLabel: weekday.fullLabel,
        classLabel: `Semana ${index + 1} · ${weekday.fullLabel}`,
        weekNumber: index + 1,
      })),
    }));
  }

  return getAttendanceSessionDates(baseDate, sessionCount).map((session, index) => ({
    key: session.key,
    index,
    label: `Clase ${index + 1}`,
    classLabel: `Clase ${index + 1}`,
    slots: [
      {
        key: session.key,
        date: session.date,
        shortLabel: `C${index + 1}`,
        fullLabel: normalizedDay || `Clase ${index + 1}`,
        classLabel: `Clase ${index + 1}`,
        weekNumber: index + 1,
      },
    ],
  }));
}

// ---------- Cambio de grupo (CEO, 14/nov/2026) ----------
// Cuando una alumna cambia de día a mitad del curso, sus clases ANTERIORES se
// quedan en el día viejo (con sus asistencias reales) y las SIGUIENTES se arman
// en el día nuevo, sin perder la numeración. El historial vive en las notas de
// la alumna ("Cambios de grupo"), varios cambios separados por " ; ":
//   "Clase 13 desde 2026-11-14: Viernes, 4pm a 7pm → Sábado, 12pm a 3pm"
// Sin historial, el cálculo es exactamente el de siempre.
const GROUP_CHANGE_SEPARATOR = " ; ";
const GROUP_CHANGE_PATTERN = /^Clase (\d+) desde (\d{4}-\d{2}-\d{2}): (.+?), (.+?) → (.+?), (.+)$/;

function parseStudentGroupChanges(value) {
  return String(value || "")
    .split(GROUP_CHANGE_SEPARATOR)
    .map((entry) => entry.trim())
    .map((entry) => {
      const match = entry.match(GROUP_CHANGE_PATTERN);
      if (!match) {
        return null;
      }
      return {
        fromClass: Number(match[1]),
        startDate: match[2],
        previousDay: match[3].trim(),
        previousSchedule: match[4].trim(),
        day: match[5].trim(),
        schedule: match[6].trim(),
      };
    })
    .filter((change) => change && change.fromClass >= 2)
    .sort((left, right) => left.fromClass - right.fromClass);
}

function formatStudentGroupChange(change) {
  return `Clase ${change.fromClass} desde ${change.startDate}: ${change.previousDay}, ${change.previousSchedule} → ${change.day}, ${change.schedule}`;
}

function serializeStudentGroupChanges(changes) {
  return changes.map(formatStudentGroupChange).join(GROUP_CHANGE_SEPARATOR);
}

function getStudentGroupChanges(student) {
  return parseStudentGroupChanges(__veneziaGet(student, "cambiosGrupo"));
}

// Arma las clases por tramos. Cada tramo se genera con el mecanismo de siempre
// (getAttendanceSessionGroups) desde una fecha base "virtual" corrida hacia atrás,
// para que la clase N del tramo caiga justo en la fecha del cambio y conserve su
// número, sus llaves (s13 / w13) y sus etiquetas.
function getGroupChangeSessionGroups(student, sourceDate, sessionCount, changes) {
  const segments = [
    { fromClass: 1, day: changes[0].previousDay, startDate: alignDateToSelectedClassDay(sourceDate, changes[0].previousDay) },
    ...changes.map((change) => ({
      fromClass: change.fromClass,
      day: change.day,
      startDate: alignDateToSelectedClassDay(change.startDate, change.day),
    })),
  ];
  const groups = [];
  segments.forEach((segment, segmentIndex) => {
    const nextFromClass = segmentIndex + 1 < segments.length ? segments[segmentIndex + 1].fromClass : sessionCount + 1;
    const lastClass = Math.min(nextFromClass - 1, sessionCount);
    const offset = segment.fromClass - 1;
    if (lastClass < segment.fromClass) {
      return;
    }
    const virtualBaseDate = addDaysToDateValue(segment.startDate, -7 * offset);
    getAttendanceSessionGroups(virtualBaseDate, lastClass, segment.day)
      .slice(offset, lastClass)
      .forEach((group) => groups.push(group));
  });
  return groups;
}

function getStudentAttendanceSessionGroups(student) {
  if (!student) {
    return [];
  }

  const history = attendanceRecords
    .filter((record) => record.studentId === student.id)
    .sort((a, b) => a.fecha.localeCompare(b.fecha));
  const sessionCount = getStudentExpectedSessionCount(student);
  const changes = getStudentGroupChanges(student);
  if (changes.length) {
    const sourceDate =
      getStudentStartDateValue(student) ||
      history.map((record) => String(record.fecha || "").trim()).filter(Boolean).sort()[0] ||
      "";
    if (sourceDate) {
      return getGroupChangeSessionGroups(student, sourceDate, sessionCount, changes);
    }
  }

  const baseDate = getStudentAttendanceBaseDate(student, history);

  if (!baseDate) {
    return [];
  }

  return getAttendanceSessionGroups(baseDate, sessionCount, __veneziaGet(student, "diaClases") || "");
}

function getStudentAttendanceReferenceSessions(student) {
  return getStudentAttendanceSessionGroups(student).map((group) => ({
    key: group.key,
    date: __veneziaGet(group.slots[0], "date") || "",
    classLabel: group.label,
  }));
}

function getVisibleAttendanceKeysFromSelection(studentsList = []) {
  return studentsList.reduce((visibleKeys, student) => {
    getStudentAttendanceSessionDates(student).forEach((session) => {
      visibleKeys.add(`${student.id}::${session.date}`);
    });
    return visibleKeys;
  }, new Set());
}

function getLatestPaymentRecordForStudent(studentId) {
  return getPaymentRecordsForStudentIdentity(studentId)
    .sort((a, b) => String(b.updatedAt || b.createdAt || "").localeCompare(String(a.updatedAt || a.createdAt || "")))[0] || {};
}

function getAttendanceMeta(record, label) {
  const source = String(__veneziaGet(record, "observaciones") || "");
  const segment = source.split(" | ").find((item) => item.startsWith(`${label}: `));
  return segment ? segment.slice(label.length + 2).trim() : "";
}

function buildAttendanceNotes({ reglamento, reportes, observaciones }) {
  return [
    `Reglamento firmado: ${reglamento || ""}`,
    `Reportes: ${reportes || ""}`,
    `Observaciones: ${observaciones || ""}`,
  ].join(" | ");
}

function getAttendanceNotesValue(record, label) {
  return getAttendanceMeta(record, label) || "";
}

function getAttendanceSummaryFromSelection(studentsList) {
  const visibleKeys = getVisibleAttendanceKeysFromSelection(studentsList);
  const visibleRecords = attendanceRecords.filter(
    (record) => visibleKeys.has(`${record.studentId}::${record.fecha}`)
  );

  return {
    groupCount: studentsList.length,
    asistencias: visibleRecords.filter((record) => record.estado === "Asistencia").length,
    permisos: visibleRecords.filter((record) => record.estado === "Permiso").length,
    faltas: visibleRecords.filter((record) => record.estado === "Falta").length,
    recuperaciones: visibleRecords.filter((record) => record.estado === "Recuperación").length,
  };
}

function renderAttendanceQuickFilterIndicator() {
  if (!attendanceSearchRow || !attendanceSearchInput) {
    return;
  }

  let indicator = document.getElementById("attendanceActiveQuickFilter");
  if (!indicator) {
    indicator = document.createElement("div");
    indicator.id = "attendanceActiveQuickFilter";
    indicator.className = "attendance-active-filter";
    attendanceSearchRow.insertBefore(indicator, attendanceSearchInput);
  }

  const filterLabel = getAttendanceQuickFilterLabel();
  if (!filterLabel) {
    indicator.hidden = true;
    indicator.innerHTML = "";
    return;
  }

  indicator.hidden = false;
  indicator.innerHTML = `
    <span>Filtro activo: <strong>${escapeHtml(filterLabel)}</strong></span>
    <button class="secondary-btn attendance-clear-filter-btn" type="button" data-action="clear-attendance-quick-filter">Quitar filtro</button>
  `;
}

function getAttendanceControlSnapshotValue(control) {
  if (!control) {
    return "";
  }
  if (control.type === "checkbox") {
    return control.checked ? "checked" : "";
  }
  return String(control.value || "").trim();
}

function hasAttendanceControlChanged(control) {
  return getAttendanceControlSnapshotValue(control) !== String(control.dataset.attendanceInitialValue || "").trim();
}

function hasUnsavedAttendanceTableChanges() {
  if (!attendanceTableBody) {
    return false;
  }

  return Array.from(attendanceTableBody.querySelectorAll("[data-attendance-field][data-attendance-initial-value]"))
    .some((control) => hasAttendanceControlChanged(control));
}

function setAttendanceSaveUiState(studentId, isSaving) {
  const button = attendanceTableBody.querySelector(
    `[data-action="save-attendance"][data-id="${studentId}"]`
  );
  if (!button) {
    return;
  }

  button.disabled = isSaving;
  button.setAttribute("aria-busy", isSaving ? "true" : "false");
  button.textContent = isSaving ? "Guardando..." : "Guardar";
}

function getAttendanceContinuityStatusValue(student) {
  return normalizeContinuitySelection(__veneziaGet(student, "continuityStatus")) || "pending_followup";
}

function getAttendanceNextCourseValue(student) {
  return normalizeNextCourse(__veneziaGet(student, "nextCourse"));
}

function getAttendanceNextCourseStartDateValue(student) {
  return normalizeLocalDateKey(__veneziaGet(student, "nextCourseStartDate")) || "";
}

function getAttendanceProgressSummary(student) {
  const sessionGroups = getStudentAttendanceSessionGroups(student);
  const totalClasses = sessionGroups.length;
  const completedClasses = sessionGroups.filter((group) =>
    group.slots.some((slot) => {
      const record = getAttendanceRecord(__veneziaGet(student, "id"), slot.date);
      return Boolean(String(__veneziaGet(record, "estado") || "").trim());
    })
  ).length;
  const remainingClasses = Math.max(totalClasses - completedClasses, 0);

  return {
    totalClasses,
    completedClasses,
    remainingClasses,
    nearCompletion: totalClasses > 0 && remainingClasses <= 3,
  };
}

function renderAttendanceContinuityStatusOptions(selectedValue) {
  const options = [
    { value: "pending_followup", label: "Pendiente" },
    { value: "will_continue", label: "Sí continúa" },
    { value: "will_not_continue", label: "No continúa" },
  ];

  return options
    .map(
      (option) =>
        `<option value="${escapeHtml(option.value)}" ${option.value === selectedValue ? "selected" : ""}>${escapeHtml(option.label)}</option>`
    )
    .join("");
}

function renderAttendanceNextCourseOptions(selectedValue) {
  return NEXT_COURSE_OPTIONS.map((option) => {
    const label = option || "Siguiente curso";
    return `<option value="${escapeHtml(option)}" ${option === selectedValue ? "selected" : ""}>${escapeHtml(label)}</option>`;
  }).join("");
}

function renderAttendanceContinuityControls(student, progressSummary) {
  const studentId = __veneziaGet(student, "id") || "";
  const continuityStatus = getAttendanceContinuityStatusValue(student);
  const nextCourse = getAttendanceNextCourseValue(student);
  const nextCourseStartDate = getAttendanceNextCourseStartDateValue(student);
  const disabled = !progressSummary.nearCompletion;
  const disabledAttribute = disabled ? "disabled" : "";
  const showNextCourseFields = continuityStatus === "will_continue";
  const remainingLabel =
    progressSummary.totalClasses > 0
      ? `Faltan ${progressSummary.remainingClasses} ${progressSummary.remainingClasses === 1 ? "clase" : "clases"}`
      : "Sin calendario";

  return `
    <div class="attendance-continuity-control${disabled ? " is-disabled" : ""}" data-attendance-continuity-control="${escapeHtml(studentId)}">
      <small class="attendance-session-date">${escapeHtml(remainingLabel)}</small>
      <select
        data-attendance-field="continuityStatus"
        data-student-id="${escapeHtml(studentId)}"
        data-attendance-initial-value="${escapeHtml(continuityStatus)}"
        ${disabledAttribute}
      >${renderAttendanceContinuityStatusOptions(continuityStatus)}</select>
      <div class="attendance-continuity-next-fields" data-attendance-continuity-next="${escapeHtml(studentId)}" ${showNextCourseFields ? "" : "hidden"}>
        <select
          data-attendance-field="nextCourse"
          data-student-id="${escapeHtml(studentId)}"
          data-attendance-initial-value="${escapeHtml(nextCourse)}"
          ${disabledAttribute}
        >${renderAttendanceNextCourseOptions(nextCourse)}</select>
        <input
          type="date"
          value="${escapeHtml(nextCourseStartDate)}"
          data-attendance-field="nextCourseStartDate"
          data-student-id="${escapeHtml(studentId)}"
          data-attendance-initial-value="${escapeHtml(nextCourseStartDate)}"
          ${disabledAttribute}
        />
      </div>
    </div>
  `;
}

function captureAttendanceContinuitySnapshot(studentId, student) {
  const continuityField = attendanceTableBody.querySelector(
    `[data-attendance-field="continuityStatus"][data-student-id="${studentId}"]`
  );
  const nextCourseField = attendanceTableBody.querySelector(
    `[data-attendance-field="nextCourse"][data-student-id="${studentId}"]`
  );
  const nextCourseStartDateField = attendanceTableBody.querySelector(
    `[data-attendance-field="nextCourseStartDate"][data-student-id="${studentId}"]`
  );
  const fallbackStatus = getAttendanceContinuityStatusValue(student);
  const fallbackNextCourse = getAttendanceNextCourseValue(student);
  const fallbackNextCourseStartDate = getAttendanceNextCourseStartDateValue(student);
  const status = normalizeContinuityStatus(__veneziaGet(continuityField, "value") || fallbackStatus);
  const nextCourse = status === "will_continue"
    ? normalizeNextCourse(__veneziaGet(nextCourseField, "value") || fallbackNextCourse)
    : "";
  const nextCourseStartDate = status === "will_continue"
    ? normalizeLocalDateKey(__veneziaGet(nextCourseStartDateField, "value") || fallbackNextCourseStartDate)
    : "";
  const initialStatus = String(__veneziaGet(__veneziaGet(continuityField, "dataset"), "attendanceInitialValue") || fallbackStatus);
  const initialNextCourse = String(__veneziaGet(__veneziaGet(nextCourseField, "dataset"), "attendanceInitialValue") || fallbackNextCourse);
  const initialNextCourseStartDate = String(
    __veneziaGet(__veneziaGet(nextCourseStartDateField, "dataset"), "attendanceInitialValue") || fallbackNextCourseStartDate
  );

  return Object.freeze({
    status,
    nextCourse,
    nextCourseStartDate,
    changed:
      status !== initialStatus ||
      nextCourse !== (initialStatus === "will_continue" ? initialNextCourse : "") ||
      nextCourseStartDate !== (initialStatus === "will_continue" ? initialNextCourseStartDate : ""),
  });
}

function captureAttendanceFormSnapshot(studentId, student) {
  const studentSessions = getStudentAttendanceSessionDates(student);
  const date = __veneziaGet(studentSessions[0], "date") || attendanceDate.value || getCurrentMexicoDateValue();
  const sessionSnapshots = Array.from(
    attendanceTableBody.querySelectorAll(`[data-attendance-field="session"][data-student-id="${studentId}"]`)
  )
    .map((field) => ({
      date: normalizeLocalDateKey(field.dataset.sessionDate) || field.dataset.sessionDate || "",
      value: String(field.value || "").trim(),
    }))
    .filter((session) => session.date);
  const selectedSessions = sessionSnapshots.filter((session) => session.value);
  const selectedSessionDates = [...new Set(selectedSessions.map((session) => session.date).filter(Boolean))];
  const reportesField = attendanceTableBody.querySelector(`[data-attendance-field="reportes"][data-student-id="${studentId}"]`);
  const observacionesField = attendanceTableBody.querySelector(`[data-attendance-field="observaciones"][data-student-id="${studentId}"]`);
  const documentFields = Array.from(
    attendanceTableBody.querySelectorAll(`[data-attendance-field="documento"][data-student-id="${studentId}"]`)
  );
  const checkedDocuments = documentFields.filter((field) => field.checked).map((field) => field.value);
  const currentDocumentationState = getStudentDocumentationState(student);
  const rawNextDocumentationState = getStudentDocumentationSaveState(student.documentos, checkedDocuments, student);
  const nextDocumentationState = {
    status: rawNextDocumentationState.status,
    delivered: [...rawNextDocumentationState.delivered],
    missing: [...rawNextDocumentationState.missing],
  };
  const documentsChanged =
    documentFields.length > 0 &&
    (nextDocumentationState.status !== currentDocumentationState.status ||
      !areStudentDocumentListsEqual(nextDocumentationState.delivered, currentDocumentationState.delivered));
  const continuitySnapshot = captureAttendanceContinuitySnapshot(studentId, student);

  return Object.freeze({
    studentId,
    date,
    firstSelectedSessionDate: __veneziaGet(selectedSessions[0], "date") || date,
    selectedSessions: Object.freeze(selectedSessions.map((session) => Object.freeze({ ...session }))),
    selectedSessionDates: Object.freeze(selectedSessionDates),
    reportesValue: String(__veneziaGet(reportesField, "value") || "").trim(),
    observacionesValue: String(__veneziaGet(observacionesField, "value") || "").trim(),
    nextDocumentationState: Object.freeze({
      ...nextDocumentationState,
      delivered: Object.freeze(nextDocumentationState.delivered),
      missing: Object.freeze(nextDocumentationState.missing),
    }),
    documentsChanged,
    continuity: continuitySnapshot,
    automaticReglamentoStatus: getStudentReglamentoStatus(student).confirmado ? "Sí" : "No",
  });
}

function renderAttendanceTable(options = {}) {
  const forceRender = Boolean(__veneziaGet(options, "force"));
  const allowDuringSave = Boolean(__veneziaGet(options, "allowDuringSave"));
  if (!allowDuringSave && attendanceSaveStudentIds.size > 0) {
    console.warn("ASISTENCIAS render omitido durante un guardado en curso.", {
      savingStudentIds: Array.from(attendanceSaveStudentIds),
    });
    return false;
  }
  if (!forceRender && activeModule === "asistencias" && hasUnsavedAttendanceTableChanges()) {
    console.warn("ASISTENCIAS render omitido para conservar cambios sin guardar.");
    return false;
  }

  const studentsList = getFilteredStudentsForAttendance();
  const visibleStudents = attendanceTableExpanded ? studentsList : studentsList.slice(0, 3);
  const selectedDate = getAttendanceBaseDate(studentsList);
  attendanceDate.value = selectedDate;
  const sessionColumns = getAttendanceColumnDefinitions(visibleStudents);
  renderAttendanceQuickFilterIndicator();

  attendanceTableHead.innerHTML = `
    <tr>
      <th>#</th>
      <th>DOC</th>
      <th>Nombre del alumno</th>
      <th>Celular</th>
      <th>PAGO C1</th>
      <th>PAGO C2</th>
      <th>MENS</th>
      <th>1ra M</th>
      <th>2da M</th>
      <th>3ra M</th>
      <th>4ta M</th>
      <th>5ta M</th>
      <th>6ta M</th>
      <th>TRANS O EFEC</th>
      <th>OBSERVA.</th>
      ${sessionColumns
        .map((column) => {
          const paymentReferenceRule = getPaymentReferenceRuleBySessionIndex(column.index);
          if (!paymentReferenceRule) {
            return `<th>${escapeHtml(column.label)}</th>`;
          }

          const isPriority = ATTENDANCE_PRIORITY_PAYMENT_REFERENCE_FIELDS.has(paymentReferenceRule.field);
          const toneClass = getAttendancePaymentReferenceToneClass(paymentReferenceRule);
          return `
            <th class="attendance-payment-column ${toneClass}${isPriority ? " attendance-payment-column-priority" : ""}">
              <div class="attendance-payment-column-heading">
                <span>${escapeHtml(column.label)}</span>
                <small class="attendance-payment-badge${isPriority ? " is-priority" : ""}">${escapeHtml(getPaymentReferenceShortLabel(paymentReferenceRule))}</small>
              </div>
            </th>
          `;
        })
        .join("")}
      <th>Continuidad</th>
      <th>Acciones</th>
    </tr>
  `;

  attendanceTableBody.innerHTML = visibleStudents
    .map((student, index) => {
      const studentSessionGroups = getStudentAttendanceSessionGroups(student);
      const studentReferenceSessions = getStudentAttendanceReferenceSessions(student);
      const metadataRecord = getLatestAttendanceMetadataRecord(student.id);
      const payment = getLatestPaymentRecordForStudent(student.id);
      const monthlyPayment5 = getPaymentStatusForCourseField("mensualidad5", student, payment) || "-";
      const monthlyPayment6 = getPaymentStatusForCourseField("mensualidad6", student, payment) || "-";
      const observationsValue = getAttendanceNotesValue(metadataRecord, "Observaciones") || "";
      const isSavingAttendance = attendanceSaveStudentIds.has(student.id);
      const attendanceProgress = getAttendanceProgressSummary(student);
      return `
        <tr>
          <td>${index + 1}</td>
          <td>${renderAttendanceDocumentEditor(student)}</td>
          <td>
            <div class="attendance-student-cell">
              <strong>${escapeHtml(student.nombre)}</strong>
              <small>${escapeHtml(student.studentCode || student.portalUser || "-")}</small>
            </div>
          </td>
          <td>${escapeHtml(student.telefono || "-")}</td>
          <td>${escapeHtml(payment.certificadoP1 || "-")}</td>
          <td>${escapeHtml(payment.certificadoP2 || "-")}</td>
          <td>${escapeHtml(payment.mensualidadPactada || student.mensualidad || "-")}</td>
          <td>${escapeHtml(payment.mensualidad1 || "-")}</td>
          <td>${escapeHtml(payment.mensualidad2 || "-")}</td>
          <td>${escapeHtml(payment.mensualidad3 || "-")}</td>
          <td>${escapeHtml(payment.mensualidad4 || "-")}</td>
          <td>${escapeHtml(monthlyPayment5)}</td>
          <td>${escapeHtml(monthlyPayment6)}</td>
          <td>${escapeHtml(payment.metodoPago || "-")}</td>
          <td><input type="text" value="${escapeHtml(observationsValue)}" placeholder="Observaciones" data-attendance-field="observaciones" data-student-id="${student.id}" data-attendance-initial-value="${escapeHtml(observationsValue)}" /></td>
          ${sessionColumns
            .map((column) => {
              const sessionGroup = studentSessionGroups[column.index];
              if (!sessionGroup) {
                return `<td class="attendance-session-empty">-</td>`;
              }

              const paymentReference = getAttendancePaymentReferenceBySessionIndex(column.index, student, studentReferenceSessions);
              const paymentCellClass = paymentReference
                ? ` class="attendance-payment-cell ${paymentReference.toneClass}${paymentReference.isPriority ? " attendance-payment-cell-priority" : ""}"`
                : "";
              const sessionCellClass = `attendance-session-cell${paymentReference ? ` attendance-session-cell-payment ${paymentReference.toneClass}` : ""}${__veneziaGet(paymentReference, "isPriority") ? " attendance-session-cell-payment-priority" : ""}`;
              return `
                <td${paymentCellClass}>
                  <div class="${sessionCellClass}">
                    <div class="attendance-session-meta">
                      <small class="attendance-session-date">${escapeHtml(sessionGroup.label)}</small>
                      ${paymentReference
                        ? `<span class="attendance-payment-badge${paymentReference.isPriority ? " is-priority" : ""}">${escapeHtml(paymentReference.shortLabel)}</span>`
                        : ""}
                    </div>
                    <div class="attendance-session-slot-list">
                      ${sessionGroup.slots
                        .map((slot) => {
                          const record = getAttendanceRecord(student.id, slot.date);
                          const selectedAttendanceValue = __veneziaGet(record, "estado") || "";
                          const title = [
                            `${slot.classLabel} · ${formatDisplayDate(slot.date) || slot.date}`,
                            paymentReference ? `Referencia ${paymentReference.shortLabel}` : "",
                          ]
                            .filter(Boolean)
                            .join(" · ");
                          return `
                            <div class="attendance-session-slot-item">
                              <small class="attendance-session-slot-label">${escapeHtml(slot.fullLabel)}</small>
                              <small class="attendance-session-date">${escapeHtml(formatDisplayDate(slot.date) || "-")}</small>
                              <select
                                class="attendance-session-select"
                                data-attendance-field="session"
                                data-session-date="${slot.date}"
                                data-student-id="${student.id}"
                                data-attendance-initial-value="${escapeHtml(selectedAttendanceValue)}"
                                title="${escapeHtml(title)}"
                              >${renderAttendanceOptions(selectedAttendanceValue)}</select>
                            </div>
                          `;
                        })
                        .join("")}
                    </div>
                  </div>
                </td>
              `;
            })
            .join("")}
          <td>${renderAttendanceContinuityControls(student, attendanceProgress)}</td>
          <td>
            <div class="actions-cell">
              <button class="table-action action-edit" type="button" data-action="edit-student" data-id="${student.id}">Editar</button>
              <button class="table-action action-edit" type="button" data-action="save-attendance" data-id="${student.id}" ${isSavingAttendance ? 'disabled aria-busy="true"' : 'aria-busy="false"'}>${isSavingAttendance ? "Guardando..." : "Guardar"}</button>
              <button class="table-action secondary-btn" type="button" data-action="view-student-file" data-id="${student.id}">Ver expediente</button>
              <button class="table-action secondary-btn" type="button" data-action="view-history" data-id="${student.id}">Ver historial</button>
              <button class="table-action secondary-btn" type="button" data-action="complete-course" data-id="${student.id}">Curso finalizado</button>
              <button class="table-action action-delete" type="button" data-action="drop-student" data-id="${student.id}">Dar de baja</button>
              <button class="table-action action-delete" type="button" data-action="delete-attendance" data-id="${student.id}">Eliminar</button>
            </div>
          </td>
        </tr>
      `;
    })
    .join("");

  attendanceEmptyState.hidden = visibleStudents.length > 0;
  if (attendanceToggleButton) {
    attendanceToggleButton.hidden = studentsList.length <= 3;
    attendanceToggleButton.textContent = attendanceTableExpanded ? "Ver menos" : "Ver mas";
  }
  updateAttendanceSummary(studentsList);
  renderAttendanceGraduatesTable();
  return true;
}

async function saveAttendanceForStudent(studentId) {
  if (attendanceSaveStudentIds.has(studentId)) {
    console.warn("ASISTENCIA segundo guardado bloqueado mientras la primera operación sigue activa.", { studentId });
    return;
  }

  const student = getStudentById(studentId);
  if (!student) {
    alert("No se encontró la alumna vinculada para guardar la asistencia.");
    return;
  }

  const attendanceSnapshot = captureAttendanceFormSnapshot(studentId, student);
  if (
    attendanceSnapshot.selectedSessions.length === 0 &&
    !attendanceSnapshot.documentsChanged &&
    !attendanceSnapshot.continuity.changed
  ) {
    alert("Selecciona al menos una asistencia A, P o F, actualiza documentos o continuidad antes de guardar.");
    return;
  }

  attendanceSaveStudentIds.add(studentId);
  setAttendanceSaveUiState(studentId, true);

  try {
    let remoteAttendanceRecordsByDate = new Map();

    if (attendanceSnapshot.selectedSessionDates.length > 0) {
      try {
        remoteAttendanceRecordsByDate = await fetchRemoteAttendanceRecordsByStudentDates(
          studentId,
          attendanceSnapshot.selectedSessionDates
        );
      } catch (error) {
        console.error("No se pudo verificar la asistencia remota antes de guardar.", error);
        alert("No se pudo verificar si ya existía asistencia en Supabase. No se guardó para evitar duplicados.");
        return;
      }
    }

    const recordsToSave = attendanceSnapshot.selectedSessions.map((session) => {
      const sessionDate = session.date;
      const remoteRecord = remoteAttendanceRecordsByDate.get(sessionDate) || null;
      const existingRecord = getAttendanceRecord(studentId, sessionDate) || null;
      const matchedRecord = remoteRecord || existingRecord;
      const localRecord = {
        id: __veneziaGet(matchedRecord, "id") || createMiVeneziaCompatibleId(),
        studentId,
        fecha: sessionDate,
        estado: session.value,
        observaciones:
          sessionDate === attendanceSnapshot.date || sessionDate === attendanceSnapshot.firstSelectedSessionDate
            ? buildAttendanceNotes({
                reglamento: attendanceSnapshot.automaticReglamentoStatus,
                reportes: attendanceSnapshot.reportesValue,
                observaciones: attendanceSnapshot.observacionesValue,
              })
            : __veneziaGet(matchedRecord, "observaciones") || "",
        recordedBy: __veneziaGet(getCurrentInternalUser(), "id") || "",
        createdAt: __veneziaGet(matchedRecord, "createdAt") || new Date().toISOString(),
      };
      return mergeAttendanceRecordForSync(remoteRecord, localRecord);
    });

    let studentSaveResult = { synced: true };
    if (attendanceSnapshot.documentsChanged || attendanceSnapshot.continuity.changed) {
      studentSaveResult = await saveStudentRecord({
        ...student,
        ...(attendanceSnapshot.documentsChanged
          ? {
              documentos: attendanceSnapshot.nextDocumentationState.status,
              documentosEntregados: [...attendanceSnapshot.nextDocumentationState.delivered],
            }
          : {}),
        ...(attendanceSnapshot.continuity.changed
          ? {
              continuityStatus: attendanceSnapshot.continuity.status,
              nextCourse: attendanceSnapshot.continuity.nextCourse,
              nextCourseStartDate: attendanceSnapshot.continuity.nextCourseStartDate,
            }
          : {}),
      });
    }

    if (!studentSaveResult.synced) {
      updateAttendanceSummary();
      alert("No se pudo actualizar la información académica en Supabase.");
      return;
    }

    const saveResults = [];
    for (const record of recordsToSave) {
      saveResults.push(await saveAttendanceRecord(record, { remoteRecordsByDate: remoteAttendanceRecordsByDate }));
    }

    if (saveResults.some((result) => !result.synced)) {
      updateAttendanceSummary();
      if (selectedAttendanceStudentId === studentId) {
        renderAttendanceHistory(studentId);
      }
      alert("No se pudo guardar toda la asistencia en Supabase. Revisa tu conexión e inténtalo de nuevo.");
      return;
    }

    renderAttendanceTable({ force: true, allowDuringSave: true });
    updateAttendanceSummary();
    if (selectedAttendanceStudentId === studentId) {
      renderAttendanceHistory(studentId);
    }

    if (activeStudentFileId === studentId) {
      renderStudentFile(studentId);
    }

    if ((attendanceSnapshot.documentsChanged || attendanceSnapshot.continuity.changed) && recordsToSave.length === 0) {
      alert("La información académica se actualizó correctamente.");
    }
  } finally {
    attendanceSaveStudentIds.delete(studentId);
    setAttendanceSaveUiState(studentId, false);
  }
}

async function completeStudentCourseFromAttendance(studentId) {
  const student = getStudentById(studentId);
  if (!student) {
    alert("No se encontró la alumna para marcar el curso como finalizado.");
    return;
  }

  const confirmed = confirm(`Marcar el curso de ${student.nombre || "esta alumna"} como finalizado? Ya no aparecerá en Asistencias.`);
  if (!confirmed) {
    return;
  }

  await updateStudentAttendanceStatus(studentId, ATTENDANCE_COURSE_COMPLETED_STATUS, {
    messages: {
      "missing-student": "No se encontró la alumna para marcar el curso como finalizado.",
      "save-failed": "No se pudo marcar el curso como finalizado en Supabase.",
    },
    onSuccess() {
      renderAttendanceTable();
    },
  });
}

function updateAttendanceSummary(studentsList = getFilteredStudentsForAttendance()) {
  const scopedStudents = getAttendanceStartedSummaryStudents();
  const upcomingStartStudents = getAttendanceUpcomingStartStudents();
  const courseCounts = getAttendanceCourseSummaryItems(scopedStudents);

  if (attendanceSummaryGrid) {
    attendanceSummaryGrid.innerHTML = [
      ...courseCounts.map(
        (entry) => `
          <article class="stat-card attendance-summary-card attendance-summary-course-card">
            <div class="attendance-summary-main">
              <p>${escapeHtml(entry.course)}</p>
              <strong>${entry.count}</strong>
            </div>
            ${
              entry.schedules.length > 0
                ? `
                  <div class="attendance-schedule-breakdown" aria-label="Horarios activos de ${escapeHtml(entry.course)}">
                    ${entry.schedules
                      .map(
                        (schedule) => {
                          const isActive = isAttendanceScheduleQuickFilterActive(entry.course, schedule.key);
                          return `
                          <button
                            class="attendance-schedule-chip${isActive ? " is-active" : ""}"
                            type="button"
                            title="${escapeHtml(`${schedule.label}: ${schedule.count}`)}"
                            data-attendance-summary-filter="schedule"
                            data-attendance-course="${escapeHtml(entry.course)}"
                            data-attendance-schedule-key="${escapeHtml(schedule.key)}"
                            data-attendance-schedule-label="${escapeHtml(schedule.label)}"
                            aria-pressed="${isActive ? "true" : "false"}"
                          >
                            <span>${escapeHtml(schedule.label)}</span>
                            <span class="attendance-schedule-count">${schedule.count}</span>
                          </button>
                        `;
                        }
                      )
                      .join("")}
                  </div>
                `
                : ""
            }
          </article>
        `
      ),
      `
        <article
          class="stat-card attendance-summary-card attendance-summary-pending-card attendance-summary-filter-card${isAttendancePendingStartQuickFilterActive() ? " is-active" : ""}"
          role="button"
          tabindex="0"
          data-attendance-summary-filter="pending-start"
          aria-pressed="${isAttendancePendingStartQuickFilterActive() ? "true" : "false"}"
        >
          <p>Por iniciar curso</p>
          <strong>${upcomingStartStudents.length}</strong>
        </article>
      `,
      `
        <article class="stat-card attendance-summary-card attendance-summary-total-card">
          <p>Total de alumnas</p>
          <strong id="attendanceGroupCount">${scopedStudents.length}</strong>
        </article>
      `,
    ].join("");
  } else if (attendanceGroupCount) {
    attendanceGroupCount.textContent = scopedStudents.length;
  }
}

function renderAttendanceHistory(studentId) {
  selectedAttendanceStudentId = studentId;
  const student = students.find((item) => item.id === studentId);
  const history = attendanceRecords
    .filter((record) => record.studentId === studentId)
    .sort((a, b) => b.fecha.localeCompare(a.fecha));

  attendanceHistoryTitle.textContent = student ? `Historial de ${student.nombre}` : "Ver historial";
  attendanceHistoryBody.innerHTML = history
    .map(
      (record) => `
        <tr>
          <td>${escapeHtml(record.fecha)}</td>
          <td>${escapeHtml(record.estado)}</td>
          <td>${escapeHtml(record.observaciones || "-")}</td>
        </tr>
      `
    )
    .join("");

  attendanceHistoryPanel.hidden = false;
  attendanceHistoryEmptyState.hidden = history.length > 0;
}

function getPaymentRecord(studentId) {
  const currentMonthRecord = getPaymentRecordsForStudentIdentity(studentId).find(
    (record) => getPaymentRecordMonth(record) === selectedPaymentsMonth
  );
  if (currentMonthRecord) {
    return currentMonthRecord;
  }

  return (
    getPaymentRecordsForStudentIdentity(studentId).find(
      (record) => !record.mesPago && getPaymentRecordMonth(record) === selectedPaymentsMonth
    ) || createEmptyPaymentRecord({ studentId, month: selectedPaymentsMonth })
  );
}

function normalizeLastMonthlyPaymentStatus(value) {
  const normalizedValue = String(value || "").trim().toLowerCase();
  if (normalizedValue === "pagada") return "Pagada";
  if (normalizedValue === "pendiente") return "Pendiente";
  return "";
}

function normalizeContinuityStatus(value) {
  const normalizedValue = String(value || "").trim().toLowerCase();
  if (normalizedValue === "pending_followup") return "pending_followup";
  if (normalizedValue === "will_continue") return "will_continue";
  if (normalizedValue === "will_not_continue") return "will_not_continue";
  if (normalizedValue === "active_payment_pending") return "active_payment_pending";
  return "active_payment_pending";
}

function normalizeContinuitySelection(value) {
  const normalizedValue = String(value || "").trim();
  if (!normalizedValue || normalizedValue === "active_payment_pending") {
    return "";
  }
  const normalizedStatus = normalizeContinuityStatus(normalizedValue);
  return normalizedStatus === "active_payment_pending" ? "" : normalizedStatus;
}

function normalizeLifecycleStatus(value) {
  const normalizedValue = String(value || "").trim().toLowerCase();
  if (normalizedValue === STUDENT_LIFECYCLE_STATUS.ARCHIVED_NO_CONTINUATION) {
    return STUDENT_LIFECYCLE_STATUS.ARCHIVED_NO_CONTINUATION;
  }
  if (normalizedValue === STUDENT_LIFECYCLE_STATUS.COMPLETED_PENDING_CONTINUITY) {
    return STUDENT_LIFECYCLE_STATUS.COMPLETED_PENDING_CONTINUITY;
  }
  if (normalizedValue === STUDENT_LIFECYCLE_STATUS.ENROLLED_TO_NEXT_COURSE) {
    return STUDENT_LIFECYCLE_STATUS.ENROLLED_TO_NEXT_COURSE;
  }
  return STUDENT_LIFECYCLE_STATUS.ACTIVE;
}

function normalizeNextCourse(value) {
  const normalizedValue = String(value || "").trim().toLowerCase();
  return NEXT_COURSE_OPTIONS.find((option) => option.toLowerCase() === normalizedValue) || "";
}

function getCourseMonthlyPaymentFields(student) {
  const fields = ["mensualidad1", "mensualidad2", "mensualidad3", "mensualidad4"];
  if (studentUsesFifthMonth(student)) {
    fields.push("mensualidad5");
  }
  if (studentUsesSixthMonth(student)) {
    fields.push("mensualidad6");
  }
  return fields;
}

function getFinalMonthlyPaymentField(student) {
  const fields = getCourseMonthlyPaymentFields(student);
  return fields[fields.length - 1] || "mensualidad4";
}

function getStudentPaymentReferenceDateByField(field, student, sessions = getStudentAttendanceReferenceSessions(student)) {
  const rule = getStudentPaymentReferenceRule(field);
  if (!rule) {
    return "";
  }

  if (!isPaymentReferenceRuleApplicableForStudent(rule, student)) {
    return "";
  }

  return __veneziaGet(sessions[rule.sessionIndex], "date") || "";
}

function isMonthlyPaymentCovered(status) {
  const normalizedStatus = String(status || "").trim();
  return normalizedStatus === "Pagado" || normalizedStatus === "No aplica";
}

function hasStudentPendingMonthlyPayments(student, paymentRecord) {
  return getCourseMonthlyPaymentFields(student).some((field) => !isMonthlyPaymentCovered(getPaymentStatusForCourseField(field, student, paymentRecord)));
}

function isLastMonthlyPaymentSettled(student, paymentRecord) {
  const explicitStatus = normalizeLastMonthlyPaymentStatus(__veneziaGet(paymentRecord, "lastMonthlyPaymentStatus"));
  if (explicitStatus === "Pagada") {
    return true;
  }

  const finalField = getFinalMonthlyPaymentField(student);
  return getPaymentStatusForCourseField(finalField, student, paymentRecord) === "Pagado";
}

function getStudentCollectionLifecycle(student, paymentRecord = getPaymentDisplayRecord(__veneziaGet(student, "id")), anchorDate = getCurrentMexicoDateValue()) {
  const continuityStatus = normalizeContinuityStatus(__veneziaGet(paymentRecord, "continuityStatus") || __veneziaGet(student, "continuityStatus"));
  const nextCourse = continuityStatus === "will_continue"
    ? normalizeNextCourse(__veneziaGet(paymentRecord, "nextCourse") || __veneziaGet(student, "nextCourse"))
    : "";
  const lastMonthlyPaymentStatus = normalizeLastMonthlyPaymentStatus(
    __veneziaGet(paymentRecord, "lastMonthlyPaymentStatus") || __veneziaGet(student, "lastMonthlyPaymentStatus")
  );
  const finalMonthlyReferenceDate = getStudentPaymentReferenceDateByField(getFinalMonthlyPaymentField(student), student);
  const finalMonthlyReferencePassed = Boolean(finalMonthlyReferenceDate && finalMonthlyReferenceDate < anchorDate);
  const lastMonthlyPaid = lastMonthlyPaymentStatus === "Pagada" || isLastMonthlyPaymentSettled(student, paymentRecord);
  const hasPendingMonthlyPayments = hasStudentPendingMonthlyPayments(student, paymentRecord);
  const archivedNoContinuation = isStudentCourseCompleted(student);

  let lifecycleStatus = STUDENT_LIFECYCLE_STATUS.ACTIVE;
  if (archivedNoContinuation) {
    lifecycleStatus = STUDENT_LIFECYCLE_STATUS.ARCHIVED_NO_CONTINUATION;
  } else if (!hasPendingMonthlyPayments || lastMonthlyPaid || finalMonthlyReferencePassed) {
    lifecycleStatus = STUDENT_LIFECYCLE_STATUS.COMPLETED_PENDING_CONTINUITY;
  }

  const resolvedContinuityStatus =
    lifecycleStatus === STUDENT_LIFECYCLE_STATUS.COMPLETED_PENDING_CONTINUITY &&
    continuityStatus === "active_payment_pending"
      ? "pending_followup"
      : continuityStatus;

  const activeForCollection =
    !isStudentDeleted(student) &&
    lifecycleStatus !== STUDENT_LIFECYCLE_STATUS.ARCHIVED_NO_CONTINUATION &&
    hasPendingMonthlyPayments &&
    !lastMonthlyPaid &&
    !finalMonthlyReferencePassed;

  const pendingFollowup =
    lifecycleStatus === STUDENT_LIFECYCLE_STATUS.COMPLETED_PENDING_CONTINUITY &&
    resolvedContinuityStatus === "pending_followup";
  const willContinue =
    lifecycleStatus === STUDENT_LIFECYCLE_STATUS.COMPLETED_PENDING_CONTINUITY &&
    resolvedContinuityStatus === "will_continue";

  return {
    activeForCollection,
    hasPendingMonthlyPayments,
    finalMonthlyReferenceDate,
    finalMonthlyReferencePassed,
    lastMonthlyPaid,
    lastMonthlyPaymentStatus: lastMonthlyPaid ? "Pagada" : lastMonthlyPaymentStatus || "Pendiente",
    continuityStatus: resolvedContinuityStatus,
    nextCourse,
    lifecycleStatus,
    pendingFollowup,
    willContinue,
    archivedNoContinuation,
  };
}

function getContinuityStatusLabel(status) {
  return __veneziaGet(CONTINUITY_STATUS_OPTIONS.find((option) => option.value === normalizeContinuityStatus(status)), "label") || "Activa para cobro";
}

function getPaymentContinuityFollowupDisplay(lifecycle) {
  const status = normalizeContinuityStatus(__veneziaGet(lifecycle, "continuityStatus"));
  if (status === "will_continue") {
    return __veneziaGet(lifecycle, "nextCourse") || "Pendiente de seguimiento";
  }
  if (status === "will_not_continue" || __veneziaGet(lifecycle, "archivedNoContinuation")) {
    return "No continuará";
  }
  return "Pendiente de seguimiento";
}

function createEmptyPaymentRecord({ studentId = "", month = "" } = {}) {
  return {
    id: "",
    studentId,
    mensualidadPactada: "",
    certificadoP1: "",
    certificadoP2: "",
    mensualidad1: "",
    mensualidad2: "",
    mensualidad3: "",
    mensualidad4: "",
    mensualidad5: "",
    mensualidad6: "",
    pagosPendientes: "",
    metodoPago: "",
    cantidadPagada: "",
    reportes: "",
    observaciones: "",
    lastMonthlyPaymentStatus: "",
    continuityStatus: "",
    nextCourse: "",
    nextCourseStartDate: "",
    lifecycleStatus: STUDENT_LIFECYCLE_STATUS.ACTIVE,
    paymentMovementConcept: "",
    paymentRealDate: "",
    mesPago: month,
    createdAt: "",
    updatedAt: "",
  };
}

function getPersistentPaymentRecord(studentId) {
  const stickyFields = [
    "mensualidadPactada",
    "certificadoP1",
    "certificadoP2",
    "mensualidad1",
    "mensualidad2",
    "mensualidad3",
    "mensualidad4",
    "mensualidad5",
    "mensualidad6",
    "pagosPendientes",
    "lastMonthlyPaymentStatus",
    "continuityStatus",
    "nextCourse",
    "nextCourseStartDate",
    "lifecycleStatus",
  ];
  const studentRecords = getPaymentRecordsForStudentIdentity(studentId)
    .sort((left, right) =>
      String(left.updatedAt || left.createdAt || "").localeCompare(String(right.updatedAt || right.createdAt || ""))
    );
  const latestRecord = studentRecords[studentRecords.length - 1] || null;

  if (!latestRecord) {
    return createEmptyPaymentRecord({ studentId });
  }

  const mergedHistory = studentRecords.reduce(
    (accumulator, record) => {
      const nextRecord = { ...accumulator };

      stickyFields.forEach((field) => {
        const nextValue = String(__veneziaCoalesce(__veneziaGet(record, field), "")).trim();
        if (nextValue) {
          nextRecord[field] = record[field];
        }
      });

      return nextRecord;
    },
    createEmptyPaymentRecord({ studentId })
  );

  return {
    ...mergedHistory,
    id: latestRecord.id || "",
    studentId: latestRecord.studentId || studentId,
    mesPago: latestRecord.mesPago || getPaymentRecordMonth(latestRecord),
    createdAt: latestRecord.createdAt || "",
    updatedAt: latestRecord.updatedAt || latestRecord.createdAt || "",
  };
}

// Igual que getPersistentPaymentRecord, pero ya reconciliado con Finanzas
// (applyPaymentConceptDetailsToPaymentRecord): un concepto puede quedar
// "Pagado" en Finanzas sin que el campo crudo del pago (ej. mensualidad4)
// se haya marcado a mano. Cualquier cálculo de "¿qué le falta pagar a la
// alumna?" (paneles de cobro, próximo/siguiente fin de semana, pagos
// vencidos, lifecycle de continuidad) debe partir de este helper y NO de
// getPersistentPaymentRecord directo, o vuelve a aparecer el bug de
// alumnas que ya pagaron pero siguen saliendo como pendientes (reportado
// por el CEO, 02/nov/2026).
function getReconciledPersistentPaymentRecord(studentId) {
  return applyPaymentConceptDetailsToPaymentRecord(getPersistentPaymentRecord(studentId));
}

function buildPaymentEditableRecord(historyRecord, monthRecord, month, studentId) {
  if (!__veneziaGet(monthRecord, "id")) {
    return {
      ...historyRecord,
      id: "",
      studentId,
      mesPago: month,
      metodoPago: "",
      cantidadPagada: "",
      reportes: "",
      observaciones: "",
      lastMonthlyPaymentStatus: historyRecord.lastMonthlyPaymentStatus || "",
      continuityStatus: historyRecord.continuityStatus || "",
      nextCourse: historyRecord.nextCourse || "",
      nextCourseStartDate: historyRecord.nextCourseStartDate || "",
      lifecycleStatus: historyRecord.lifecycleStatus || STUDENT_LIFECYCLE_STATUS.ACTIVE,
      paymentRealDate: "",
      paymentMovementConcept: "",
      createdAt: "",
      updatedAt: "",
    };
  }

  return {
    ...historyRecord,
    id: monthRecord.id || "",
    studentId,
    mesPago: month,
    metodoPago: monthRecord.metodoPago || "",
    cantidadPagada: monthRecord.cantidadPagada || "",
    reportes: monthRecord.reportes || "",
    observaciones: monthRecord.observaciones || "",
    lastMonthlyPaymentStatus: monthRecord.lastMonthlyPaymentStatus || historyRecord.lastMonthlyPaymentStatus || "",
    continuityStatus: monthRecord.continuityStatus || historyRecord.continuityStatus || "",
    nextCourse: monthRecord.nextCourse || historyRecord.nextCourse || "",
    nextCourseStartDate: monthRecord.nextCourseStartDate || historyRecord.nextCourseStartDate || "",
    lifecycleStatus: monthRecord.lifecycleStatus || historyRecord.lifecycleStatus || STUDENT_LIFECYCLE_STATUS.ACTIVE,
    paymentRealDate: monthRecord.paymentRealDate || "",
    paymentMovementConcept: monthRecord.paymentMovementConcept || "",
    createdAt: monthRecord.createdAt || "",
    updatedAt: monthRecord.updatedAt || monthRecord.createdAt || "",
  };
}

function getPaymentDisplayRecord(studentId) {
  const historyRecord = getPersistentPaymentRecord(studentId);
  const editingMonth = resolvePaymentSaveMonth();
  const editingMonthRecord = getPaymentRecordForDisplay(studentId, editingMonth);
  const editableRecord = buildPaymentEditableRecord(historyRecord, editingMonthRecord, editingMonth, studentId);

  return applyPaymentConceptDetailsToPaymentRecord(editableRecord);
}

function getPaymentStudentIdentityKey(student) {
  // La identidad de pagos se agrupa por teléfono/usuario de portal, pero SIEMPRE
  // acotada al curso vigente de cada alumna. Sin el curso en la llave, una alumna
  // reactivada (mismo teléfono, alta anterior editada en lugar de crear una nueva)
  // hereda el estatus de pagos ("Pagado"/"Pendiente") de su curso anterior ya
  // finalizado, y al guardar un pago se puede reutilizar por error el renglón de
  // student_payments del curso viejo, reescribiéndole el studentId. Ver diagnóstico
  // del caso Marlen Hernandez Briones (agosto 2026).
  const cursoKey = String(__veneziaGet(student, "curso") || "").trim().toLowerCase();
  const phoneKey = String(__veneziaGet(student, "telefono") || __veneziaGet(student, "portalUser") || "").trim().toLowerCase();
  if (phoneKey) {
    return `${phoneKey}|${cursoKey}`;
  }

  return [
    String(__veneziaGet(student, "nombre") || "").trim().toLowerCase(),
    cursoKey,
    String(__veneziaGet(student, "horario") || "").trim().toLowerCase(),
    String(__veneziaGet(student, "sucursal") || "").trim().toLowerCase(),
  ].join("|");
}

function getPaymentStudentAliasIds(studentId, studentsList = students) {
  const normalizedStudentId = String(studentId || "").trim();
  if (!normalizedStudentId) {
    return new Set();
  }

  const currentStudent = studentsList.find((student) => student.id === normalizedStudentId);
  if (!currentStudent) {
    return new Set([normalizedStudentId]);
  }

  const identityKey = getPaymentStudentIdentityKey(currentStudent);
  const aliasIds = studentsList
    .filter((student) => getPaymentStudentIdentityKey(student) === identityKey)
    .map((student) => student.id)
    .filter(Boolean);

  return new Set(aliasIds.length > 0 ? aliasIds : [normalizedStudentId]);
}

function getPaymentRecordsForStudentIdentity(studentId, records = paymentRecords) {
  const aliasIds = getPaymentStudentAliasIds(studentId);
  if (aliasIds.size === 0) {
    return [];
  }

  return records.filter((record) => aliasIds.has(record.studentId));
}

function getCanonicalStudentsForPayments(studentsList = getActiveStudents()) {
  const groupedStudents = new Map();

  studentsList.forEach((student) => {
    const key = getPaymentStudentIdentityKey(student);
    const bucket = groupedStudents.get(key) || [];
    bucket.push(student);
    groupedStudents.set(key, bucket);
  });

  const dedupedStudents = Array.from(groupedStudents.values()).map((entries) => {
    if (entries.length === 1) {
      return entries[0];
    }

    return [...entries].sort((left, right) => {
      const leftPayment = getPersistentPaymentRecord(left.id);
      const rightPayment = getPersistentPaymentRecord(right.id);
      const leftHasPayment = Boolean(__veneziaGet(leftPayment, "id"));
      const rightHasPayment = Boolean(__veneziaGet(rightPayment, "id"));

      if (leftHasPayment !== rightHasPayment) {
        return rightHasPayment ? 1 : -1;
      }

      const leftUpdated = String(__veneziaGet(leftPayment, "updatedAt") || __veneziaGet(leftPayment, "createdAt") || "");
      const rightUpdated = String(__veneziaGet(rightPayment, "updatedAt") || __veneziaGet(rightPayment, "createdAt") || "");
      if (leftUpdated !== rightUpdated) {
        return rightUpdated.localeCompare(leftUpdated);
      }

      return String(left.createdAt || "").localeCompare(String(right.createdAt || ""));
    })[0];
  });

  const duplicateCount = studentsList.length - dedupedStudents.length;
  if (duplicateCount > 0) {
    console.log("PAGOS duplicados de alumnas colapsados para vista de historial", {
      originalStudents: studentsList.length,
      visibleStudents: dedupedStudents.length,
      duplicateCount,
    });
  }

  return dedupedStudents;
}

function getPaymentRecordMonth(record) {
  if (record.mesPago) {
    return record.mesPago;
  }

  const baseDate = String(record.updatedAt || record.createdAt || "").slice(0, 10);
  return baseDate ? baseDate.slice(0, 7) : "";
}

function isPaymentRecordInSelectedMonth(record) {
  return getPaymentRecordMonth(record) === selectedPaymentsMonth;
}

function getScopedPaymentRecords() {
  const activeStudentIds = new Set(getActiveStudents().map((student) => student.id));
  return paymentRecords.filter((record) => activeStudentIds.has(record.studentId));
}

function getCanonicalPaymentRecordForStudent(studentId) {
  return (
    getPaymentRecordsForStudentIdentity(studentId)
      .filter((record) => isUuidValue(record.id))
      .sort((left, right) =>
        String(right.updatedAt || right.createdAt || "").localeCompare(String(left.updatedAt || left.createdAt || ""))
      )[0] || null
  );
}

function getExistingPaymentRowForSave(studentId, month = selectedPaymentsMonth) {
  const currentMonthRecord = getCanonicalPaymentRecord(studentId, month);
  if (isUuidValue(__veneziaGet(currentMonthRecord, "id"))) {
    return {
      record: currentMonthRecord,
      source: "currentMonthRecord",
    };
  }

  const legacyMonthRecord = getPaymentRecordsForStudentIdentity(studentId).find(
    (record) => isUuidValue(__veneziaGet(record, "id")) && !record.mesPago && getPaymentRecordMonth(record) === month
  );
  if (isUuidValue(__veneziaGet(legacyMonthRecord, "id"))) {
    return {
      record: legacyMonthRecord,
      source: "legacyMonthRecord",
    };
  }

  return {
    record: null,
    source: "newRecord",
  };
}

function resolvePaymentSaveMonth() {
  return selectedPaymentsMonth || getCurrentMexicoDateValue().slice(0, 7);
}

function getPreferredPaymentsMonth() {
  const currentMonth = getCurrentMonthValue();
  const scopedMonths = Array.from(
    new Set(getScopedPaymentRecords().map((record) => getPaymentRecordMonth(record)).filter(Boolean))
  ).sort();

  if (scopedMonths.includes(currentMonth)) {
    return currentMonth;
  }

  return scopedMonths[scopedMonths.length - 1] || currentMonth;
}

function syncPreferredPaymentsMonth({ force = false } = {}) {
  if (!paymentsMonthFilter) {
    return selectedPaymentsMonth;
  }

  if (paymentsMonthWasManuallySelected && !force) {
    paymentsMonthFilter.value = selectedPaymentsMonth;
    return selectedPaymentsMonth;
  }

  const preferredMonth = getPreferredPaymentsMonth();
  if (selectedPaymentsMonth !== preferredMonth) {
    console.log("PAGOS mes visible autoajustado", {
      previousMonth: selectedPaymentsMonth,
      nextMonth: preferredMonth,
      currentMonth: getCurrentMonthValue(),
      scopedPaymentRecords: getScopedPaymentRecords().length,
    });
  }
  selectedPaymentsMonth = preferredMonth;
  paymentsMonthFilter.value = preferredMonth;
  return preferredMonth;
}

function courseUsesFifthMonth(course) {
  const normalizedCourse = String(course || "").trim().toLowerCase();
  return normalizedCourse === "barbería" || normalizedCourse === "barberia";
}

function courseUsesSixthMonth(course) {
  const normalizedCourse = String(course || "").trim().toLowerCase();
  return normalizedCourse === "barbería" || normalizedCourse === "barberia";
}

function studentUsesFifthMonth(student) {
  const course = __veneziaGet(student, "curso");
  if (courseUsesFifthMonth(course)) {
    return true;
  }
  return studentUsesExtendedDuration(student) && getExtendedAttendanceSessionCountForCourse(course) >= STANDARD_COURSE_SESSION_COUNT;
}

function studentUsesSixthMonth(student) {
  return studentUsesExtendedDuration(student) && courseUsesSixthMonth(__veneziaGet(student, "curso"));
}

function isPaymentReferenceRuleApplicableForStudent(rule, student) {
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
  const normalizedValue = String(value || "").trim();
  if (!rule) {
    return normalizedValue;
  }
  if (!isPaymentReferenceRuleApplicableForStudent(rule, student)) {
    return "No aplica";
  }
  // "No aplica" puesto a mano por Dirección se respeta (p. ej. alumna que no
  // tramitará certificado): no cuenta como pendiente ni genera moratorio
  // (CEO, 04/dic/2026). Antes se convertía en "Pendiente".
  return normalizedValue;
}

function getPaymentStatusForCourseField(field, student, paymentRecord = {}) {
  return normalizePaymentStatusForCourseRule(
    __veneziaGet(paymentRecord, field),
    getStudentPaymentReferenceRule(field),
    student
  );
}

function renderPaymentSelectOptions(selectedValue, options, placeholderLabel = "Selecciona") {
  return options
    .map((option) => {
      const label = option || placeholderLabel;
      return `<option value="${escapeHtml(option)}" ${option === selectedValue ? "selected" : ""}>${escapeHtml(label)}</option>`;
    })
    .join("");
}

function getPaymentConceptDefinitionByKey(field) {
  return PAYMENT_CONCEPT_DETAIL_FIELDS.find((definition) => definition.key === field) || null;
}

function rememberPaymentConceptInteraction(studentId, field) {
  if (!studentId || !PAYMENT_CONCEPT_FIELD_KEYS.has(field)) {
    return;
  }

  paymentLastInteractedConceptByStudentId.set(studentId, field);
}

function hasPaymentControlChanged(control) {
  if (!control || !Object.prototype.hasOwnProperty.call(control.dataset, "paymentInitialValue")) {
    return false;
  }

  return String(control.value || "") !== String(control.dataset.paymentInitialValue || "");
}

function updatePaymentControlEditedState(control) {
  if (!control || !Object.prototype.hasOwnProperty.call(control.dataset, "paymentInitialValue")) {
    return;
  }

  if (hasPaymentControlChanged(control)) {
    control.dataset.paymentUserEdited = "true";
  } else {
    delete control.dataset.paymentUserEdited;
  }
}

function hasUnsavedPaymentTableChanges() {
  if (!paymentsTableBody) {
    return false;
  }

  return Array.from(paymentsTableBody.querySelectorAll("[data-payment-field][data-payment-initial-value]"))
    .some((control) => hasPaymentControlChanged(control));
}

// Valida el texto crudo que la usuaria escribió en "Cantidad pagada" antes de
// guardar. parsePaymentAmount() es intencionalmente permisivo (convierte
// basura/negativos silenciosamente a 0 o los acepta tal cual) porque también
// se usa para LEER montos ya guardados; esta función en cambio es para
// BLOQUEAR un guardado nuevo con un valor inválido. Cadena vacía es válida
// (significa "sin monto capturado todavía").
function getPaymentAmountValidationError(rawValue) {
  const trimmed = String(rawValue || "").trim();
  if (!trimmed) {
    return "";
  }
  const normalized = trimmed.replace(/[$,\s]/g, "");
  if (!/^-?\d+(\.\d{1,2})?$/.test(normalized)) {
    return "La cantidad pagada debe ser un número válido (ej. 1600 o 1600.50).";
  }
  if (Number(normalized) < 0) {
    return "La cantidad pagada no puede ser negativa.";
  }
  return "";
}

function capturePaymentFormSnapshot(studentId, paymentMonth) {
  const values = {};
  const editedFields = [];
  const paymentRecord = getPaymentDisplayRecord(studentId);

  PAYMENT_EDITABLE_FIELDS.forEach((field) => {
    const control = paymentsTableBody.querySelector(
      `[data-payment-field="${field}"][data-student-id="${studentId}"]`
    );
    values[field] = control
      ? String(control.value || "").trim()
      : String(__veneziaGet(paymentRecord, field) || "").trim();
    if (control && (hasPaymentControlChanged(control) || control.dataset.paymentUserEdited === "true")) {
      editedFields.push(field);
    }
  });

  const student = getStudentById(studentId);
  return Object.freeze({
    studentId,
    studentName: String(__veneziaGet(student, "nombre") || ""),
    branch: String(__veneziaGet(student, "sucursal") || ""),
    paymentMonth,
    values: Object.freeze({ ...values }),
    editedFields: Object.freeze([...editedFields]),
    lastInteractedConcept: paymentLastInteractedConceptByStudentId.get(studentId) || "",
  });
}

function setPaymentSaveUiState(studentId, isSaving) {
  const button = paymentsTableBody.querySelector(
    `[data-action="save-payment"][data-id="${studentId}"]`
  );
  if (!button) {
    return;
  }

  button.disabled = isSaving;
  button.setAttribute("aria-busy", isSaving ? "true" : "false");
  button.textContent = isSaving ? "Guardando…" : "Guardar";
}

function getPaymentPersistenceMismatches(expectedRecord, persistedRecord) {
  const fields = [
    "id",
    "studentId",
    "mesPago",
    "certificadoP1",
    "certificadoP2",
    "mensualidad1",
    "mensualidad2",
    "mensualidad3",
    "mensualidad4",
    "mensualidad5",
    "metodoPago",
    "cantidadPagada",
    "paymentRealDate",
    "paymentMovementConcept",
  ];

  return fields.filter(
    (field) =>
      String(__veneziaGet(expectedRecord, field) || "").trim() !==
      String(__veneziaGet(persistedRecord, field) || "").trim()
  );
}

function renderContinuityStatusOptions(selectedValue) {
  const options = [
    { value: "", label: "Seleccionar" },
    ...CONTINUITY_STATUS_OPTIONS.filter((option) => option.value !== "active_payment_pending"),
  ];

  return options
    .map(
      (option) =>
        `<option value="${escapeHtml(option.value)}" ${option.value === selectedValue ? "selected" : ""}>${escapeHtml(option.label)}</option>`
    )
    .join("");
}

function getPaymentLastMonthlySelection(paymentRecord, student) {
  return normalizeLastMonthlyPaymentStatus(
    __veneziaGet(paymentRecord, "lastMonthlyPaymentStatus") || __veneziaGet(student, "lastMonthlyPaymentStatus")
  );
}

function getPaymentContinuitySelection(paymentRecord, student) {
  const paymentSelection = normalizeContinuitySelection(__veneziaGet(paymentRecord, "continuityStatus"));
  return paymentSelection || normalizeContinuitySelection(__veneziaGet(student, "continuityStatus"));
}

function getPaymentNextCourseSelection(paymentRecord, student) {
  return normalizeNextCourse(__veneziaGet(paymentRecord, "nextCourse") || __veneziaGet(student, "nextCourse"));
}

function getPaymentNextCourseStartDateValue(paymentRecord) {
  return normalizeLocalDateKey(__veneziaGet(paymentRecord, "nextCourseStartDate")) || "";
}

function getStudentPaymentReferenceRule(field) {
  return STUDENT_PAYMENT_REFERENCE_RULES.find((rule) => rule.field === field) || null;
}

function getPaymentReferenceRuleBySessionIndex(sessionIndex) {
  return STUDENT_PAYMENT_REFERENCE_RULES.find((rule) => rule.sessionIndex === sessionIndex) || null;
}

function getPaymentReferenceShortLabel(reference) {
  return String(__veneziaGet(reference, "label") || "").trim().toUpperCase();
}

function getPaymentRealDateInputValue(paymentRecord) {
  const storedDate = getStoredPaymentRealDate(paymentRecord);
  if (storedDate) {
    return storedDate;
  }

  return __veneziaGet(paymentRecord, "id") ? "" : getCurrentMexicoDateValue();
}

function getAttendancePaymentReferenceToneClass(reference) {
  const shortLabel = getPaymentReferenceShortLabel(reference);

  if (shortLabel === "MEN1") return "attendance-payment-tone-men1";
  if (shortLabel === "MEN2") return "attendance-payment-tone-men2";
  if (shortLabel === "MEN3") return "attendance-payment-tone-men3";
  if (shortLabel === "MEN4") return "attendance-payment-tone-men4";
  if (shortLabel === "MEN5") return "attendance-payment-tone-men5";
  if (shortLabel === "MEN6") return "attendance-payment-tone-men5";
  if (shortLabel === "C1" || shortLabel === "C2") return "attendance-payment-tone-certificate";
  return "";
}

function buildAttendancePaymentReferenceEntry(rule, student, sessions = getStudentAttendanceReferenceSessions(student)) {
  if (!rule) {
    return null;
  }

  if (!isPaymentReferenceRuleApplicableForStudent(rule, student)) {
    return null;
  }

  const session = sessions[rule.sessionIndex];
  if (!session) {
    return null;
  }

  return {
    ...rule,
    shortLabel: getPaymentReferenceShortLabel(rule),
    toneClass: getAttendancePaymentReferenceToneClass(rule),
    isPriority: ATTENDANCE_PRIORITY_PAYMENT_REFERENCE_FIELDS.has(rule.field),
    value: formatDisplayDate(session.date) || session.date || "-",
  };
}

function getAttendancePaymentReferenceBySessionIndex(sessionIndex, student, sessions = getStudentAttendanceReferenceSessions(student)) {
  return buildAttendancePaymentReferenceEntry(getPaymentReferenceRuleBySessionIndex(sessionIndex), student, sessions);
}

function buildStudentPaymentReferenceEntry(rule, student, sessions = getStudentAttendanceReferenceSessions(student)) {
  if (!rule) {
    return null;
  }

  if (!isPaymentReferenceRuleApplicableForStudent(rule, student)) {
    return {
      ...rule,
      value: "No aplica",
    };
  }

  const session = sessions[rule.sessionIndex];
  return {
    ...rule,
    value: __veneziaGet(session, "date") ? formatDisplayDate(session.date) : "-",
  };
}

function getStudentPaymentReferenceByField(field, student, sessions = getStudentAttendanceReferenceSessions(student)) {
  return buildStudentPaymentReferenceEntry(getStudentPaymentReferenceRule(field), student, sessions);
}

function getStudentPaymentScheduleEntries(student) {
  const sessions = getStudentPortalSessionDates(student);

  return STUDENT_PAYMENT_REFERENCE_RULES
    .filter((rule) => isPaymentReferenceRuleApplicableForStudent(rule, student))
    .map((rule) => buildStudentPaymentReferenceEntry(rule, student, sessions))
    .filter(Boolean)
    .map((entry) => ({
      label: entry.label,
      value: entry.value,
    }));
}

function getStudentLateFeeSummary(
  student,
  payment = {},
  sessions = getStudentAttendanceReferenceSessions(student),
  conceptDetailsByKey = new Map(),
  now = new Date()
) {
  // Solo las alumnas Activas generan moratorio (CEO, 02/dic/2026): baja
  // temporal, baja definitiva, curso finalizado o eliminada no acumulan nada.
  if (!isStudentActiveForPaymentReview(student)) {
    return { hasLateFee: false, totalAmount: 0, maxDays: 0, overdueConcepts: [] };
  }
  // Recorre los mismos conceptos/fechas de referencia de Pagos (STUDENT_PAYMENT_REFERENCE_RULES)
  // y marca como atrasado cualquiera que siga "Pendiente" después de su corte
  // de mediodía (ver getLateFeeDaysForDueDate). Si una alumna tiene más de un
  // concepto atrasado a la vez, se suman: es el escenario conservador (nunca
  // se le cobra de menos) aunque en la práctica casi siempre es solo uno.
  const overdueConcepts = STUDENT_PAYMENT_REFERENCE_RULES
    .filter((rule) => isPaymentReferenceRuleApplicableForStudent(rule, student))
    .map((rule) => {
      const conceptDetail = conceptDetailsByKey.get(rule.field) || null;
      const status = normalizePaymentStatusForCourseRule(
        __veneziaGet(conceptDetail, "status") || payment[rule.field] || "",
        rule,
        student
      ) || "Pendiente";
      if (status !== "Pendiente") {
        return null;
      }
      const dueDate = __veneziaGet(sessions[rule.sessionIndex], "date") || "";
      const days = getLateFeeDaysForDueDate(dueDate, now, getLateFeeCutoffMinutes(student, dueDate));
      if (days <= 0) {
        return null;
      }
      return {
        field: rule.field,
        label: rule.label,
        dueDate,
        days,
        amount: getLateFeeAmountForDays(days),
      };
    })
    .filter(Boolean);

  const totalAmount = overdueConcepts.reduce((sum, item) => sum + item.amount, 0);
  const maxDays = overdueConcepts.reduce((max, item) => Math.max(max, item.days), 0);

  return {
    hasLateFee: overdueConcepts.length > 0,
    totalAmount,
    maxDays,
    overdueConcepts,
  };
}

function formatLateFeeSummaryTitle(summary) {
  if (!summary || !summary.hasLateFee) {
    return "";
  }
  return summary.overdueConcepts
    .map((item) => `${item.label}: ${item.days} día${item.days === 1 ? "" : "s"} de atraso ($${item.amount})`)
    .join(" | ");
}

function getStudentPaymentLateFeeSummary(student) {
  const payment = getPaymentDisplayRecord(student.id);
  const paymentConceptDetails = getPaymentConceptDetails(payment);
  const paymentConceptDetailsByKey = getPaymentConceptDetailsByKey(paymentConceptDetails);
  const sessions = getStudentAttendanceReferenceSessions(student);
  return getStudentLateFeeSummary(student, payment, sessions, paymentConceptDetailsByKey);
}

function getPaymentsLateFeeOverview() {
  let studentsWithLateFee = 0;
  let totalAmount = 0;
  getCanonicalStudentsForPayments().forEach((student) => {
    if (!isStudentActiveForPaymentReview(student)) {
      return;
    }
    const summary = getStudentPaymentLateFeeSummary(student);
    if (summary.hasLateFee) {
      studentsWithLateFee += 1;
      totalAmount += summary.totalAmount;
    }
  });
  return { studentsWithLateFee, totalAmount };
}

function renderPaymentStatusSelect(field, student, payment, sessions = getStudentAttendanceReferenceSessions(student), conceptDetailsByKey = new Map()) {
  const conceptDetail = conceptDetailsByKey.get(field) || null;
  const paymentRule = getStudentPaymentReferenceRule(field);
  const isApplicable = !paymentRule || isPaymentReferenceRuleApplicableForStudent(paymentRule, student);
  const selectedValue = !isApplicable
    ? "No aplica"
    : normalizePaymentStatusForCourseRule(__veneziaGet(conceptDetail, "status") || payment[field] || "", paymentRule, student);
  const disabled = isApplicable ? "" : "disabled";
  const reference = getStudentPaymentReferenceByField(field, student, sessions);
  const referenceLabel = __veneziaGet(reference, "value") || "-";
  const detailTitle = conceptDetail && conceptDetail.source === "concept-finance"
    ? [
      `Fuente: detalle por concepto`,
      conceptDetail.paymentRealDate ? `Fecha: ${conceptDetail.paymentRealDate}` : "",
      conceptDetail.paymentMethod ? `Método: ${conceptDetail.paymentMethod}` : "",
      conceptDetail.amount ? `Monto: ${conceptDetail.amount}` : "",
    ].filter(Boolean).join(" | ")
    : conceptDetail && conceptDetail.source === "legacy-payment"
      ? "Fuente: registro legacy"
      : "";
  const title = [reference ? `${reference.label}: ${reference.value}` : "", detailTitle].filter(Boolean).join(" | ");
  return `
    <div class="payment-status-cell" ${title ? `title="${escapeHtml(title)}"` : ""}>
      <small class="payment-reference-date">${escapeHtml(referenceLabel)}</small>
      <select
        data-payment-field="${field}"
        data-student-id="${student.id}"
        data-payment-initial-value="${escapeHtml(selectedValue)}"
        data-payment-concept-source="${escapeHtml(__veneziaGet(conceptDetail, "source") || "")}"
        data-payment-concept-reference="${escapeHtml(__veneziaGet(conceptDetail, "reference") || "")}"
        data-payment-concept-finance-id="${escapeHtml(__veneziaGet(conceptDetail, "financeRecordId") || "")}"
        data-payment-concept-date="${escapeHtml(__veneziaGet(conceptDetail, "paymentRealDate") || "")}"
        data-payment-concept-method="${escapeHtml(__veneziaGet(conceptDetail, "paymentMethod") || "")}"
        data-payment-concept-amount="${escapeHtml(String(__veneziaGet(conceptDetail, "amount") || ""))}"
        ${disabled}
      >${renderPaymentSelectOptions(selectedValue, PAYMENT_STATUS_OPTIONS)}</select>
    </div>
  `;
}

function parsePaymentAmount(value) {
  const normalized = String(value || "").replace(/[$,\s]/g, "");
  const amount = Number(normalized);
  return Number.isFinite(amount) ? amount : 0;
}

function getShortBranchLabel(branch) {
  const normalizedBranch = String(branch || "").trim().toLowerCase();
  if (normalizedBranch === "tlaxcala") return "Tlx";
  if (normalizedBranch === "puebla") return "Pue";
  return branch || "-";
}

function getStudentPortalSessionDates(student) {
  return getStudentAttendanceReferenceSessions(student);
}

function getLatestPaymentSortKey(student) {
  const latestPayment = getLatestPaymentRecordForStudent(student.id);
  const effectiveDate = getPaymentEffectiveDate(latestPayment);
  const updatedAt = String(latestPayment.updatedAt || latestPayment.createdAt || "");
  const fallbackDate = getStudentInscriptionDate(student) || "";
  return {
    date: effectiveDate || updatedAt.slice(0, 10) || fallbackDate || "0000-00-00",
    updatedAt: updatedAt || String(student.createdAt || ""),
  };
}

function getFilteredStudentsForPayments() {
  const normalizedSearch = activePaymentsSearch.trim().toLowerCase();

  return getCanonicalStudentsForPayments()
    .filter((student) => {
      if (!normalizedSearch) {
        return true;
      }

      const searchableText = [
        student.id,
        student.nombre,
        student.portalUser,
        student.telefono,
        student.studentCode,
      ].join(" ").toLowerCase();

      return searchableText.includes(normalizedSearch);
    })
    .filter((student) => {
      if (!paymentsLateFeeOnlyFilter) {
        return true;
      }
      return isStudentActiveForPaymentReview(student) && getStudentPaymentLateFeeSummary(student).hasLateFee;
    })
    .sort((left, right) => {
      const leftSortKey = getLatestPaymentSortKey(left);
      const rightSortKey = getLatestPaymentSortKey(right);

      if (leftSortKey.date !== rightSortKey.date) {
        return rightSortKey.date.localeCompare(leftSortKey.date);
      }

      return String(rightSortKey.updatedAt || "").localeCompare(String(leftSortKey.updatedAt || ""));
    });
}

function buildStudentLifecyclePatch(student, paymentRecord) {
  const lifecycle = getStudentCollectionLifecycle(student, paymentRecord);

  return {
    lifecycleStatus: lifecycle.lifecycleStatus,
    continuityStatus: normalizeContinuitySelection(__veneziaGet(paymentRecord, "continuityStatus")),
    nextCourse: normalizeNextCourse(__veneziaGet(paymentRecord, "nextCourse")),
    lastMonthlyPaymentStatus: normalizeLastMonthlyPaymentStatus(__veneziaGet(paymentRecord, "lastMonthlyPaymentStatus")),
  };
}

function addLocalDaysToDateKey(dateValue, days) {
  const baseDate = parseLocalDateKey(normalizeLocalDateKey(dateValue));
  if (!baseDate) {
    return "";
  }

  const nextDate = new Date(baseDate);
  nextDate.setDate(baseDate.getDate() + days);
  return formatDateForInput(nextDate);
}

function getLocalWeekdayIndex(dateValue) {
  const date = parseLocalDateKey(normalizeLocalDateKey(dateValue));
  return date ? date.getDay() : null;
}

function getNextMondayDateKey(anchorDate) {
  const day = getLocalWeekdayIndex(anchorDate);
  if (day === null) {
    return "";
  }

  const daysUntilNextMonday = day === 0 ? 1 : 8 - day;
  return addLocalDaysToDateKey(anchorDate, daysUntilNextMonday);
}

function getFridayForOperationalWeekend(anchorDate) {
  const day = getLocalWeekdayIndex(anchorDate);
  if (day === null) {
    return "";
  }

  if (day === 0) {
    return addLocalDaysToDateKey(anchorDate, -2);
  }
  return addLocalDaysToDateKey(anchorDate, 5 - day);
}

function getTuesdayForOperationalCollectionWeek(anchorDate) {
  const day = getLocalWeekdayIndex(anchorDate);
  if (day === null) {
    return "";
  }

  if (day === 1) {
    return addLocalDaysToDateKey(anchorDate, 1);
  }
  if (day === 0) {
    return addLocalDaysToDateKey(anchorDate, -5);
  }
  return addLocalDaysToDateKey(anchorDate, 2 - day);
}

function getCurrentWeekdayPaymentWindow(today) {
  const day = getLocalWeekdayIndex(today);
  if (day === null || day === 0 || day > 4) {
    return null;
  }

  const currentTuesday = addLocalDaysToDateKey(today, 2 - day);
  const currentThursday = addLocalDaysToDateKey(currentTuesday, 2);
  const from = today > currentTuesday ? today : currentTuesday;
  if (!from || !currentThursday || from > currentThursday) {
    return null;
  }

  return { from, to: currentThursday, type: "current-week", scope: "weekday" };
}

function getNextWeekdayPaymentWindow(today) {
  const day = getLocalWeekdayIndex(today);
  if (day === null) {
    return null;
  }

  const daysUntilNextTuesday = day === 0 ? 2 : 9 - day;
  const nextTuesday = addLocalDaysToDateKey(today, daysUntilNextTuesday);
  if (!nextTuesday) {
    return null;
  }

  return { from: nextTuesday, to: addLocalDaysToDateKey(nextTuesday, 2), type: "next-week", scope: "weekday" };
}

function getUpcomingPaymentDateWindows(scope, anchorDate = getCurrentMexicoDateValue()) {
  const today = normalizeLocalDateKey(anchorDate) || getCurrentMexicoDateValue();
  const day = getLocalWeekdayIndex(today);
  if (day === null) {
    return [];
  }

  if (scope === "weekday") {
    return [getCurrentWeekdayPaymentWindow(today), getNextWeekdayPaymentWindow(today)].filter(Boolean);
  }

  if (scope === "weekend") {
    const windows = [];
    const currentFriday = getFridayForOperationalWeekend(today);
    if (currentFriday && (day === 5 || day === 6 || day === 0)) {
      windows.push({ from: currentFriday, to: addLocalDaysToDateKey(currentFriday, 2), type: "current-weekend", scope });
    }

    const nextFriday = currentFriday
      ? addLocalDaysToDateKey(currentFriday, day === 5 || day === 6 || day === 0 ? 7 : 0)
      : "";
    if (nextFriday) {
      windows.push({ from: nextFriday, to: addLocalDaysToDateKey(nextFriday, 2), type: "next-weekend", scope });
    }
    return windows;
  }

  return [];
}

function findDateWindowForUpcomingPayment(dateValue, scope, anchorDate = getCurrentMexicoDateValue()) {
  const normalizedDate = normalizeLocalDateKey(dateValue);
  if (!normalizedDate) {
    return null;
  }

  return getUpcomingPaymentDateWindows(scope, anchorDate).find(
    (windowRange) => normalizedDate >= windowRange.from && normalizedDate <= windowRange.to
  ) || null;
}

function getUpcomingPaymentStatusLabel(dateValue, windowRange, anchorDate = getCurrentMexicoDateValue()) {
  const normalizedDate = normalizeLocalDateKey(dateValue);
  const today = normalizeLocalDateKey(anchorDate) || getCurrentMexicoDateValue();
  if (!normalizedDate) {
    return "Pendiente";
  }
  if (normalizedDate === today) {
    return "Vence hoy";
  }
  if (normalizedDate < today) {
    return "Pendiente";
  }
  if (__veneziaGet(windowRange, "type") === "next-week") {
    return "Próxima semana";
  }
  if (__veneziaGet(windowRange, "scope") === "weekend") {
    return "Próxima fin de semana";
  }
  return "Próxima esta semana";
}

function getUpcomingPaymentScheduleScope() {
  const currentUser = getCurrentInternalUser();
  const linkedStaff = getLinkedStaffRecordForInternalUser(currentUser);
  const staffScope = normalizeDirectorContactScope(__veneziaGet(linkedStaff, "contactScheduleScope"));

  if (staffScope === "weekday" || staffScope === "weekend") {
    return staffScope;
  }

  return "all";
}

function getUpcomingPaymentScopeLabel(scope) {
  if (scope === "weekday") {
    return "Entre semana";
  }
  if (scope === "weekend") {
    return "Fin de semana";
  }
  return "General";
}

function getUpcomingMonthlyPaymentLabel(field) {
  const concept = BALANCE_PAYMENT_CONCEPT_FIELDS.find((item) => item.key === field);
  return __veneziaGet(concept, "movementLabel") || __veneziaGet(concept, "label") || field;
}

function getUpcomingPaymentAmount(field, student, paymentRecord) {
  if (Object.prototype.hasOwnProperty.call(CERTIFICATE_PAYMENT_EXPECTED_AMOUNTS, field)) {
    return CERTIFICATE_PAYMENT_EXPECTED_AMOUNTS[field];
  }
  return String(
    __veneziaGet(paymentRecord, "mensualidadPactada") ||
      __veneziaGet(student, "mensualidad") ||
      __veneziaGet(student, "colegiatura") ||
      ""
  ).trim();
}

function getNextPendingMonthlyPayment(student, paymentRecord) {
  const rule = STUDENT_PAYMENT_REFERENCE_RULES.find((candidateRule) => {
    if (!isPaymentReferenceRuleApplicableForStudent(candidateRule, student)) {
      return false;
    }
    return !isMonthlyPaymentCovered(getPaymentStatusForCourseField(candidateRule.field, student, paymentRecord));
  });
  if (!rule) {
    return null;
  }

  return {
    field: rule.field,
    label: getUpcomingMonthlyPaymentLabel(rule.field),
    date: getStudentPaymentReferenceDateByField(rule.field, student),
    amount: getUpcomingPaymentAmount(rule.field, student, paymentRecord),
  };
}

function buildUpcomingPaymentEntry(student, { scope = getUpcomingPaymentScheduleScope(), anchorDate = getCurrentMexicoDateValue() } = {}) {
  const scheduleType = classifyAltaScheduleType(student);
  if (scheduleType !== "weekday" && scheduleType !== "weekend") {
    return null;
  }

  if ((scope === "weekday" || scope === "weekend") && scheduleType !== scope) {
    return null;
  }

  const paymentRecord = getReconciledPersistentPaymentRecord(student.id);
  const lifecycle = getStudentCollectionLifecycle(student, paymentRecord, anchorDate);
  if (!lifecycle.activeForCollection || lifecycle.archivedNoContinuation || lifecycle.lastMonthlyPaid) {
    return null;
  }

  const nextPayment = getNextPendingMonthlyPayment(student, paymentRecord);
  if (!nextPayment || !nextPayment.date) {
    return null;
  }

  const today = normalizeLocalDateKey(anchorDate) || getCurrentMexicoDateValue();
  const paymentDate = normalizeLocalDateKey(nextPayment.date);
  if (!paymentDate || paymentDate < today) {
    return null;
  }

  const windowRange = findDateWindowForUpcomingPayment(paymentDate, scheduleType, anchorDate);
  if (!windowRange) {
    return null;
  }

  return {
    student,
    scheduleType,
    scheduleLabel: getUpcomingPaymentScopeLabel(scheduleType),
    nextPayment,
    date: paymentDate,
    amount: nextPayment.amount,
    status: getUpcomingPaymentStatusLabel(paymentDate, windowRange, anchorDate),
  };
}

function getUpcomingPaymentEntries({
  studentsList = getCanonicalStudentsForPayments(getActiveStudents()),
  scope = getUpcomingPaymentScheduleScope(),
  anchorDate = getCurrentMexicoDateValue(),
} = {}) {
  return studentsList
    .map((student) => buildUpcomingPaymentEntry(student, { scope, anchorDate }))
    .filter(Boolean)
    .sort((left, right) => {
      if (left.date !== right.date) {
        return left.date.localeCompare(right.date);
      }
      if (left.scheduleType !== right.scheduleType) {
        return left.scheduleType.localeCompare(right.scheduleType);
      }
      return String(__veneziaGet(left.student, "nombre") || "").localeCompare(
        String(__veneziaGet(right.student, "nombre") || ""),
        "es-MX"
      );
    });
}

function getUpcomingWeekendPaymentWindows(anchorDate = getCurrentMexicoDateValue()) {
  const today = normalizeLocalDateKey(anchorDate) || getCurrentMexicoDateValue();
  const firstTuesday = getTuesdayForOperationalCollectionWeek(today);
  if (!firstTuesday) {
    return [];
  }

  // Ventana de martes a domingo (no solo viernes-domingo): así se alcanzan a ver
  // con anticipación los pagos que caen en días de clase entre semana (p. ej. jueves),
  // no solo los del fin de semana estricto.
  return [0, 7].map((offset, index) => {
    const from = addLocalDaysToDateKey(firstTuesday, offset);
    return {
      index,
      from,
      to: addLocalDaysToDateKey(from, 5),
    };
  });
}

function formatUpcomingWeekendRange(windowRange) {
  const from = parseLocalDateKey(__veneziaGet(windowRange, "from"));
  const to = parseLocalDateKey(__veneziaGet(windowRange, "to"));
  if (!from || !to) {
    return "";
  }

  const weekdayFormatter = new Intl.DateTimeFormat("es-MX", { weekday: "long" });
  const monthFormatter = new Intl.DateTimeFormat("es-MX", { month: "long" });
  const fromWeekday = weekdayFormatter.format(from);
  const toWeekday = weekdayFormatter.format(to);
  const fromMonth = monthFormatter.format(from);
  const toMonth = monthFormatter.format(to);

  return fromMonth === toMonth
    ? `Del ${fromWeekday} ${from.getDate()} al ${toWeekday} ${to.getDate()} de ${toMonth}`
    : `Del ${fromWeekday} ${from.getDate()} de ${fromMonth} al ${toWeekday} ${to.getDate()} de ${toMonth}`;
}

function getPendingPaymentConceptsUpTo(student, paymentRecord, maxDate, { excludeUpToDate = null } = {}) {
  // A diferencia de getNextPendingMonthlyPayment (que solo regresa el PRIMER
  // concepto pendiente), esta función regresa TODOS los conceptos pendientes
  // cuya fecha de referencia ya llegó (incluyendo atrasados), para que el
  // panel de cobro los muestre aunque la alumna ya esté en mora. excludeUpToDate
  // sirve para no duplicar, en la tabla del "siguiente" fin de semana, a
  // alumnas que ya aparecen en la tabla del fin de semana más próximo.
  const sessions = getStudentAttendanceReferenceSessions(student);
  const paymentConceptDetails = getPaymentConceptDetails(paymentRecord);
  const conceptDetailsByKey = getPaymentConceptDetailsByKey(paymentConceptDetails);

  return STUDENT_PAYMENT_REFERENCE_RULES
    .filter((rule) => isPaymentReferenceRuleApplicableForStudent(rule, student))
    .map((rule) => {
      const status = getPaymentStatusForCourseField(rule.field, student, paymentRecord);
      if (isMonthlyPaymentCovered(status)) {
        return null;
      }

      const date = getStudentPaymentReferenceDateByField(rule.field, student, sessions);
      if (!date || date > maxDate) {
        return null;
      }
      if (excludeUpToDate && date <= excludeUpToDate) {
        return null;
      }

      const conceptDetail = conceptDetailsByKey.get(rule.field) || null;
      const expectedAmount = parsePaymentAmount(getUpcomingPaymentAmount(rule.field, student, paymentRecord));
      const paidAmount = status === "Parcial" ? parsePaymentAmount(__veneziaGet(conceptDetail, "amount")) : 0;
      const remainingAmount = Math.max(expectedAmount - paidAmount, 0);

      return {
        field: rule.field,
        label: rule.label,
        date,
        status,
        expectedAmount,
        paidAmount,
        remainingAmount,
      };
    })
    .filter(Boolean)
    .sort((left, right) => left.date.localeCompare(right.date));
}

function getUpcomingPaymentsForWeekendWindow(windowRange, studentsList = getCanonicalStudentsForPayments(getActiveStudents()), { excludeUpToDate = null } = {}) {
  if (!windowRange) {
    return [];
  }

  return studentsList
    .filter(isStudentActiveForPaymentReview)
    .map((student) => {
      const paymentRecord = getReconciledPersistentPaymentRecord(student.id);
      const lifecycle = getStudentCollectionLifecycle(student, paymentRecord, windowRange.from);

      if (!lifecycle.activeForCollection || lifecycle.archivedNoContinuation || lifecycle.lastMonthlyPaid) {
        return null;
      }

      const concepts = getPendingPaymentConceptsUpTo(student, paymentRecord, windowRange.to, { excludeUpToDate });
      if (!concepts.length) {
        return null;
      }

      const totalExpectedAmount = concepts.reduce((sum, concept) => sum + concept.expectedAmount, 0);
      const totalPaidAmount = concepts.reduce((sum, concept) => sum + concept.paidAmount, 0);
      // "Fecha esperada" muestra la fecha del ÚLTIMO concepto pendiente (el más
      // reciente, p. ej. M3), no la del más atrasado (p. ej. C1) — así se ve cuándo
      // le toca pagar "hoy", aunque además arrastre conceptos de meses anteriores.
      const latestConceptDate = concepts[concepts.length - 1].date;

      return {
        student,
        date: latestConceptDate,
        concepts,
        amount: totalExpectedAmount,
        paidAmount: totalPaidAmount,
        lateFeeSummary: getStudentPaymentLateFeeSummary(student),
      };
    })
    .filter(Boolean)
    .sort((left, right) => {
      if (left.date !== right.date) {
        return left.date.localeCompare(right.date);
      }
      return String(left.student.nombre || "").localeCompare(String(right.student.nombre || ""), "es-MX");
    });
}

async function syncStudentLifecycleFromPaymentRecord(student, paymentRecord) {
  if (!__veneziaGet(student, "id")) {
    return {
      synced: true,
      skipped: true,
    };
  }

  const patch = buildStudentLifecyclePatch(student, paymentRecord);
  const nextStudentRecord = {
    ...student,
    ...patch,
  };

  return saveStudentRecord(nextStudentRecord);
}

function getStudentsPendingContinuityFollowup(studentsList = students) {
  return studentsList
    .filter((student) => !isStudentDeleted(student))
    .filter((student) => matchesCurrentBranch(student.sucursal))
    .filter((student) => normalizeLifecycleStatus(student.lifecycleStatus) !== STUDENT_LIFECYCLE_STATUS.ARCHIVED_NO_CONTINUATION)
    .filter((student) => {
      const lifecycle = getStudentCollectionLifecycle(student, getPaymentDisplayRecord(student.id));
      return !lifecycle.activeForCollection && !lifecycle.archivedNoContinuation;
    });
}

function getArchivedNoContinuationStudents(studentsList = students) {
  return studentsList
    .filter((student) => !isStudentDeleted(student))
    .filter((student) => matchesCurrentBranch(student.sucursal))
    .filter((student) => normalizeLifecycleStatus(student.lifecycleStatus) === STUDENT_LIFECYCLE_STATUS.ARCHIVED_NO_CONTINUATION);
}

function renderPaymentsTable(options = {}) {
  const forceRender = Boolean(__veneziaGet(options, "force"));
  const allowDuringSave = Boolean(__veneziaGet(options, "allowDuringSave"));
  if (!allowDuringSave && paymentSaveStudentIds.size > 0) {
    console.warn("PAGOS render omitido durante un guardado en curso.", {
      savingStudentIds: Array.from(paymentSaveStudentIds),
    });
    return false;
  }
  if (!forceRender && activeModule === "pagos" && hasUnsavedPaymentTableChanges()) {
    console.warn("PAGOS render omitido para conservar cambios sin guardar.", {
      selectedPaymentsMonth,
      activePaymentsSearch,
    });
    return false;
  }

  syncPreferredPaymentsMonth();
  const studentsList = getFilteredStudentsForPayments();
  const visibleStudents = activePaymentsSearch.trim() || paymentsTableExpanded || paymentsLateFeeOnlyFilter
    ? studentsList
    : studentsList.slice(0, 3);
  const scopedPaymentRecords = getScopedPaymentRecords();
  const paidScopedRecords = scopedPaymentRecords.filter((record) => isRealPaidPaymentRecord(record));
  const visibleMonthRecords = scopedPaymentRecords.filter((record) => getPaymentRecordMonth(record) === selectedPaymentsMonth);

  paymentsTableBody.innerHTML = visibleStudents
    .map((student) => {
      const payment = getPaymentDisplayRecord(student.id);
      const paymentConceptDetails = getPaymentConceptDetails(payment);
      const paymentConceptDetailsByKey = getPaymentConceptDetailsByKey(paymentConceptDetails);
      const studentSessions = getStudentAttendanceReferenceSessions(student);
      const mensualidadAsignada = payment.mensualidadPactada || student.mensualidad || student.colegiatura || "";
      const lastMonthlySelection = getPaymentLastMonthlySelection(payment, student);
      const continuitySelection = getPaymentContinuitySelection(payment, student);
      const nextCourseSelection = getPaymentNextCourseSelection(payment, student);
      const nextCourseStartDateValue = getPaymentNextCourseStartDateValue(payment);
      const paymentRealDateValue = getPaymentRealDateInputValue(payment);
      const paymentMethodValue = payment.metodoPago || "";
      const paymentAmountValue = payment.cantidadPagada || "";
      const lateFeeSummary = getStudentLateFeeSummary(student, payment, studentSessions, paymentConceptDetailsByKey);
      return `
        <tr data-payment-student-row="${escapeHtml(student.id)}">
          <td>
            <div class="payment-student-cell">
              <strong>${escapeHtml(student.nombre)}</strong>
              <small>${escapeHtml(student.studentCode || student.telefono || "-")}</small>
            </div>
          </td>
          <td>${escapeHtml(getShortBranchLabel(student.sucursal))}</td>
          <td>${escapeHtml(student.curso)}</td>
          <td>${escapeHtml(student.horario)}</td>
          <td><input type="text" value="${escapeHtml(mensualidadAsignada)}" data-payment-field="mensualidadPactada" data-student-id="${student.id}" data-payment-initial-value="${escapeHtml(mensualidadAsignada)}" /></td>
          <td>${renderPaymentStatusSelect("mensualidad1", student, payment, studentSessions, paymentConceptDetailsByKey)}</td>
          <td>${renderPaymentStatusSelect("mensualidad2", student, payment, studentSessions, paymentConceptDetailsByKey)}</td>
          <td>${renderPaymentStatusSelect("certificadoP1", student, payment, studentSessions, paymentConceptDetailsByKey)}</td>
          <td>${renderPaymentStatusSelect("mensualidad3", student, payment, studentSessions, paymentConceptDetailsByKey)}</td>
          <td>${renderPaymentStatusSelect("certificadoP2", student, payment, studentSessions, paymentConceptDetailsByKey)}</td>
          <td>${renderPaymentStatusSelect("mensualidad4", student, payment, studentSessions, paymentConceptDetailsByKey)}</td>
          <td>${renderPaymentStatusSelect("mensualidad5", student, payment, studentSessions, paymentConceptDetailsByKey)}</td>
          <td>${renderPaymentStatusSelect("mensualidad6", student, payment, studentSessions, paymentConceptDetailsByKey)}</td>
          <td><select data-payment-field="metodoPago" data-student-id="${student.id}" data-payment-initial-value="${escapeHtml(paymentMethodValue)}">${renderPaymentSelectOptions(paymentMethodValue, PAYMENT_METHOD_OPTIONS)}</select></td>
          <td><input type="text" value="${escapeHtml(paymentAmountValue || "")}" data-payment-field="cantidadPagada" data-student-id="${student.id}" data-payment-initial-value="${escapeHtml(paymentAmountValue || "")}" placeholder="$0" /></td>
          <td><input class="payment-real-date-input" type="date" value="${escapeHtml(paymentRealDateValue)}" data-payment-field="paymentRealDate" data-student-id="${student.id}" data-payment-initial-value="${escapeHtml(paymentRealDateValue)}" /></td>
          <td><input type="text" value="${escapeHtml(payment.reportes)}" data-payment-field="reportes" data-student-id="${student.id}" data-payment-initial-value="${escapeHtml(payment.reportes)}" /></td>
          <td><input type="text" value="${escapeHtml(payment.observaciones)}" data-payment-field="observaciones" data-student-id="${student.id}" data-payment-initial-value="${escapeHtml(payment.observaciones)}" /></td>
          <td class="payments-late-fee-cell"${lateFeeSummary.hasLateFee ? ` title="${escapeHtml(formatLateFeeSummaryTitle(lateFeeSummary))}"` : ""}>${
            lateFeeSummary.hasLateFee
              ? renderStudentFileBadge(`$${lateFeeSummary.totalAmount} · ${lateFeeSummary.maxDays}d`, "red")
              : renderStudentFileBadge("Sin atraso", "greige")
          }</td>
          <td class="payments-student-status-cell">${renderStudentAttendanceStatusBadge(student)}</td>
          <td>
            <div class="actions-cell">
              <button class="table-action action-edit" type="button" data-action="edit-student" data-id="${student.id}">Editar</button>
              <button class="table-action action-edit" type="button" data-action="save-payment" data-id="${student.id}">Guardar</button>
              <button class="table-action secondary-btn" type="button" data-action="view-student-file" data-id="${student.id}">Ver expediente</button>
              <button class="table-action secondary-btn" type="button" data-action="change-student-attendance-status" data-id="${student.id}">Cambiar estado</button>
              <button class="table-action action-delete" type="button" data-action="delete-payment" data-id="${student.id}">Eliminar</button>
            </div>
          </td>
        </tr>
      `;
    })
    .join("");

  paymentsEmptyState.hidden = visibleStudents.length > 0;
  if (paymentsToggleButton) {
    const shouldShowToggle = !activePaymentsSearch.trim() && !paymentsLateFeeOnlyFilter && studentsList.length > 3;
    paymentsToggleButton.hidden = !shouldShowToggle;
    paymentsToggleButton.textContent = paymentsTableExpanded ? "Ver menos" : "Ver mas";
  }

  const lateFeeOverview = getPaymentsLateFeeOverview();
  if (paymentsLateFeeStudentsCount) {
    paymentsLateFeeStudentsCount.textContent = String(lateFeeOverview.studentsWithLateFee);
  }
  if (paymentsLateFeeTotalAmount) {
    paymentsLateFeeTotalAmount.textContent = lateFeeOverview.studentsWithLateFee > 0
      ? formatCurrency(lateFeeOverview.totalAmount) + " en total"
      : "";
  }

  console.log("PAGOS render", {
    selectedPaymentsMonth,
    currentMonth: getCurrentMonthValue(),
    totalPaymentRecords: paymentRecords.length,
    scopedPaymentRecords: scopedPaymentRecords.length,
    paidScopedRecords: paidScopedRecords.length,
    visibleMonthRecords: visibleMonthRecords.length,
    visibleStudents: visibleStudents.length,
    branch: getAllowedBranch() || "Todas",
  });

  const trackedPaymentRecords = getTrackedPaymentSnapshots(studentsList).map((entry) => ({
    student: entry.student,
    studentId: entry.studentId,
    record: {
      history: entry.history,
      display: entry.display,
      canonicalMonthRecord: entry.canonicalMonthRecord,
      latestRecord: entry.latestRecord,
    },
    eligibility: {
      display: entry.displayEligibility,
      latest: entry.latestEligibility,
    },
  }));

  if (trackedPaymentRecords.length > 0) {
    console.log("PAGOS registros rastreados", trackedPaymentRecords);
  }

  renderPaymentsLifecyclePanels();
  return true;
}

function getPaymentReviewConceptRules(student) {
  return STUDENT_PAYMENT_REFERENCE_RULES.filter(
    (rule) => isPaymentReferenceRuleApplicableForStudent(rule, student)
  );
}

function getPaymentReviewConceptLabel(reference) {
  return (
    getPaymentReferenceShortLabel(reference) ||
    String(__veneziaGet(reference, "label") || reference.field || "").trim().toUpperCase()
  );
}

function isNoApplyPaymentStatus(status) {
  return String(status || "").trim() === "No aplica";
}

function hasLaterMarkedPaymentConcept(rule, rules, paymentRecord) {
  return rules.some(
    (candidate) =>
      Number(__veneziaGet(candidate, "sessionIndex")) > Number(__veneziaGet(rule, "sessionIndex")) &&
      isEligiblePaymentStatus(__veneziaGet(paymentRecord, candidate.field))
  );
}

function buildOverduePaymentReviewEntries(student, anchorDate = getCurrentMexicoDateValue()) {
  if (!student || isStudentDeleted(student) || isStudentCourseCompleted(student) || !matchesCurrentBranch(student.sucursal)) {
    return [];
  }

  const paymentRecord = getReconciledPersistentPaymentRecord(student.id);
  const lifecycle = getStudentCollectionLifecycle(student, paymentRecord, anchorDate);
  if (lifecycle.archivedNoContinuation) {
    return [];
  }

  const sessions = getStudentAttendanceReferenceSessions(student);
  const rules = getPaymentReviewConceptRules(student);

  return rules
    .map((rule) => {
      const expectedDate = getStudentPaymentReferenceDateByField(rule.field, student, sessions);
      const currentStatus = String(__veneziaGet(paymentRecord, rule.field) || "").trim();

      if (
        !expectedDate ||
        expectedDate >= anchorDate ||
        isNoApplyPaymentStatus(currentStatus) ||
        isEligiblePaymentStatus(currentStatus)
      ) {
        return null;
      }

      const laterMarked = hasLaterMarkedPaymentConcept(rule, rules, paymentRecord);

      return {
        student,
        concept: getPaymentReviewConceptLabel(rule),
        focusField: "paymentRealDate",
        expectedDate,
        currentStatus: currentStatus || "Sin marcar",
        problem: laterMarked ? "Concepto posterior pagado; revisar recibo" : "Vencido no marcado / revisar recibo",
        risk: laterMarked ? "ALTO" : "MEDIO",
      };
    })
    .filter(Boolean);
}

function getPaymentReviewRecordConcept(record) {
  const storedConcept =
    getSafeStoredPaymentConcept(record) ||
    normalizePaymentMovementConcept(__veneziaGet(record, "paymentMovementConcept"));
  if (storedConcept) {
    return storedConcept;
  }

  const conceptLabels = getPaymentMovementConceptLabels(record);
  return conceptLabels.length > 0 ? conceptLabels.join(" + ") : "Pago registrado";
}

function getPaymentReviewPaidStatusDisplay(record) {
  const statuses = getPaidPaymentConcepts(record)
    .map(({ key, label }) => {
      const status = String(__veneziaGet(record, key) || "").trim();
      const conceptLabel = getPaymentReviewConceptLabel({ label });
      return `${conceptLabel}: ${status || "-"}`;
    })
    .join(", ");

  return statuses || "Pagado";
}

function buildIncompletePaymentReviewEntry(record, studentsById) {
  if (!__veneziaGet(record, "id") || getPaidPaymentConcepts(record).length === 0) {
    return null;
  }

  const student = studentsById.get(record.studentId);
  if (!student || isStudentDeleted(student) || isStudentCourseCompleted(student) || !matchesCurrentBranch(student.sucursal)) {
    return null;
  }

  const amount = parsePaymentAmount(__veneziaGet(record, "cantidadPagada"));
  const method = String(__veneziaGet(record, "metodoPago") || "").trim();
  const paymentRealDate = getStoredPaymentRealDate(record);
  const linkedFinanceRecords = getLinkedPaymentFinanceRecords(record.id);
  const legacyLinkedFinanceRecords = getLinkedPaymentFinanceRecords(
    record.id,
    financeRecords,
    [],
    { includeConceptRecords: false }
  );
  const concept = getPaymentReviewRecordConcept(record);
  const paidConcepts = getPaidPaymentConcepts(record);
  const expectedCategory = getPaymentFinanceCategoryFromConcept(concept) || getPaymentFinanceCategory(record);
  const issues = [];

  if (amount <= 0) {
    issues.push({ label: "Pagado sin cantidad", risk: "ALTO" });
  }

  if (!paymentRealDate) {
    issues.push({ label: "Pagado sin fecha real", risk: "ALTO" });
  }

  if (amount > 0 && linkedFinanceRecords.length === 0) {
    issues.push({ label: "Pagado sin finance_record", risk: "ALTO" });
  }

  if (amount > 0 && !method) {
    const hasFinanceRecord = linkedFinanceRecords.length > 0;
    issues.push({ label: "Pagado sin método", risk: hasFinanceRecord ? "BAJO" : "ALTO" });
  }

  if (
    amount > 0 &&
    paymentRealDate &&
    legacyLinkedFinanceRecords.some((financeRecord) => {
      const financeDate = normalizeLocalDateKey(__veneziaGet(financeRecord, "fecha"));
      return financeDate && financeDate !== paymentRealDate;
    })
  ) {
    issues.push({ label: "Fecha distinta en finance_record", risk: "ALTO" });
  }

  if (
    amount > 0 &&
    expectedCategory &&
    legacyLinkedFinanceRecords.some((financeRecord) => {
      const financeCategory = String(__veneziaGet(financeRecord, "categoria") || "").trim();
      return financeCategory && financeCategory !== expectedCategory;
    })
  ) {
    issues.push({ label: "Categoría financiera por revisar", risk: "ALTO" });
  }

  if (
    amount > 0 &&
    legacyLinkedFinanceRecords.some((financeRecord) => parsePaymentAmount(__veneziaGet(financeRecord, "monto")) !== amount)
  ) {
    issues.push({ label: "Monto distinto en finance_record", risk: "ALTO" });
  }

  if (issues.length === 0) {
    return null;
  }

  const risk = issues.some((issue) => issue.risk === "ALTO")
    ? "ALTO"
    : issues.some((issue) => issue.risk === "MEDIO")
      ? "MEDIO"
      : "BAJO";

  return {
    student,
    concept,
    focusField: !paymentRealDate
      ? "paymentRealDate"
      : amount <= 0
        ? "cantidadPagada"
        : !method
          ? "metodoPago"
          : __veneziaGet(paidConcepts[0], "key") || "paymentRealDate",
    expectedDate: paymentRealDate || getPaymentEffectiveDate(record, linkedFinanceRecords) || getPaymentRecordMonth(record) || "",
    currentStatus: getPaymentReviewPaidStatusDisplay(record),
    problem: issues.map((issue) => issue.label).join("; "),
    risk,
  };
}

function getPaymentsReviewEntries({
  studentsList = getCanonicalStudentsForPayments(getActiveStudents()),
  payments = paymentRecords,
  anchorDate = getCurrentMexicoDateValue(),
  includeOverdue = false,
} = {}) {
  const activeReviewStudentsList = studentsList.filter(isStudentActiveForPaymentReview);
  const studentsByPaymentAliasId = new Map();
  activeReviewStudentsList.forEach((student) => {
    getPaymentStudentAliasIds(student.id).forEach((aliasId) => {
      studentsByPaymentAliasId.set(aliasId, student);
    });
  });
  const canonicalStudentIds = new Set(activeReviewStudentsList.map((student) => student.id));
  // Los vencidos sin pagar ya no van aquí: viven en "Atrasados" (ver
  // getPaymentsOverdueEntries). Esta tabla es solo "Pagos por completar":
  // pagos YA cobrados a los que les falta un dato o no cuadran con Finanzas.
  const overdueEntries = includeOverdue
    ? activeReviewStudentsList.flatMap((student) => buildOverduePaymentReviewEntries(student, anchorDate))
    : [];
  const incompleteEntries = payments
    .filter((record) => {
      const aliasIds = getPaymentStudentAliasIds(record.studentId);
      return Array.from(aliasIds).some((studentId) => canonicalStudentIds.has(studentId));
    })
    .map((record) => buildIncompletePaymentReviewEntry(record, studentsByPaymentAliasId))
    .filter(Boolean);
  const riskOrder = { ALTO: 0, MEDIO: 1, BAJO: 2 };

  return [...overdueEntries, ...incompleteEntries].sort((left, right) => {
    const riskComparison = (riskOrder[left.risk] ?? 9) - (riskOrder[right.risk] ?? 9);
    if (riskComparison !== 0) {
      return riskComparison;
    }

    const dateComparison = String(left.expectedDate || "").localeCompare(String(right.expectedDate || ""));
    if (dateComparison !== 0) {
      return dateComparison;
    }

    return String(__veneziaGet(left.student, "nombre") || "").localeCompare(String(__veneziaGet(right.student, "nombre") || ""), "es-MX");
  });
}

// "Atrasados" (CEO, 02/dic/2026): solo alumnas Activas de la sucursal con un
// concepto vencido sin pagar. Usa exactamente el mismo cálculo que el
// moratorio (getStudentPaymentLateFeeSummary), así lo que ves aquí es lo que
// la alumna ve en Mi Venezia.
function getPaymentsOverdueEntries(studentsList = getCanonicalStudentsForPayments(getActiveStudents())) {
  return studentsList
    .filter((student) => isStudentActiveForPaymentReview(student) && matchesCurrentBranch(student.sucursal))
    .flatMap((student) => {
      const summary = getStudentPaymentLateFeeSummary(student);
      if (!summary.hasLateFee) {
        return [];
      }
      const paymentRecord = getReconciledPersistentPaymentRecord(student.id);
      const rules = getPaymentReviewConceptRules(student);
      return summary.overdueConcepts.map((item) => {
        const rule = rules.find((candidate) => candidate.field === item.field);
        const monthMatch = String(item.field).match(/^mensualidad(\d+)$/);
        const certificateMatch = String(item.field).match(/^certificadoP(\d+)$/);
        const friendlyConcept = monthMatch
          ? `Mensualidad ${monthMatch[1]}`
          : certificateMatch
            ? `Certificado C${certificateMatch[1]}`
            : (rule ? getPaymentReviewConceptLabel(rule) : item.label);
        return {
          student,
          field: item.field,
          concept: friendlyConcept,
          dueDate: item.dueDate,
          days: item.days,
          amount: item.amount,
          laterMarked: rule ? hasLaterMarkedPaymentConcept(rule, rules, paymentRecord) : false,
        };
      });
    })
    .sort((left, right) =>
      right.days - left.days ||
      String(__veneziaGet(left.student, "nombre") || "").localeCompare(String(__veneziaGet(right.student, "nombre") || ""), "es-MX")
    );
}

function renderPaymentsOverduePanel() {
  if (!paymentsOverdueTableBody) {
    return;
  }
  const entries = getPaymentsOverdueEntries();
  const studentIds = new Set(entries.map((entry) => __veneziaGet(entry.student, "id")));
  const totalAmount = entries.reduce((sum, entry) => sum + entry.amount, 0);

  paymentsOverdueTableBody.innerHTML = entries
    .map((entry) => {
      const student = entry.student;
      const horario = [__veneziaGet(student, "diaClases"), getStudentScheduleOnDate(student, entry.dueDate)].filter(Boolean).join(" · ");
      return `
        <tr>
          <td class="payments-student-name-cell"><strong>${escapeHtml(__veneziaGet(student, "nombre") || "-")}</strong></td>
          <td>
            <div>${escapeHtml(__veneziaGet(student, "curso") || "-")}</div>
            <small class="payments-amount-detail">${escapeHtml(horario || "-")}</small>
          </td>
          <td>
            <div>${escapeHtml(entry.concept || "-")}</div>
            ${entry.laterMarked ? '<small class="payments-amount-detail">Tiene un pago posterior marcado: revisa si este ya se cobró.</small>' : ""}
          </td>
          <td class="payments-date-cell">${escapeHtml(formatDisplayDate(entry.dueDate) || entry.dueDate || "-")}</td>
          <td>${escapeHtml(`${entry.days} día${entry.days === 1 ? "" : "s"}`)}</td>
          <td class="payments-late-fee-cell"><strong>${escapeHtml(formatCurrency(entry.amount))}</strong></td>
          <td>
            <button
              class="table-action secondary-btn"
              type="button"
              data-action="focus-review-payment"
              data-student-id="${escapeHtml(__veneziaGet(student, "id") || "")}"
              data-payment-field="paymentRealDate"
            >Registrar pago</button>
          </td>
        </tr>
      `;
    })
    .join("");

  if (paymentsOverdueSubtitle) {
    paymentsOverdueSubtitle.textContent = entries.length
      ? `${studentIds.size} alumna${studentIds.size === 1 ? "" : "s"} · ${formatCurrency(totalAmount)} de moratorio acumulado`
      : "";
  }
  if (paymentsOverdueEmptyState) {
    paymentsOverdueEmptyState.hidden = entries.length > 0;
  }
}

// ===== Herramientas de Dirección (Blindaje Etapa 0, 04/dic/2026) =====
function canUseDirectorMaintenanceTools() {
  return __veneziaGet(getCurrentInternalUser(), "role") === "Director General";
}

function getPaymentMaintenancePreview() {
  const findings = auditPaymentFinanceLinks();
  const todayIncomplete = getTodayIncompletePaymentReconciliations({ today: getCurrentMexicoDateValue() });
  const invalidAltaInscriptions = getReconcilableInvalidAltaInscriptionRecords();
  const lines = [
    ["Pagos de hoy sin cantidad o fecha real", todayIncomplete.length],
    ["Pagos con fecha real distinta a Finanzas", findings.stalePaymentRealDate.length],
    ["Ingresos en Finanzas con fecha/categoría desactualizada", findings.staleLinkedFinanceRecord.length],
    ["Pagos cobrados sin su ingreso en Finanzas", findings.missingLinkedFinance.length],
    ["Ingresos duplicados de un mismo pago", findings.duplicateLinkedFinance.length],
    ["Inscripciones en Finanzas de altas eliminadas (se cancelan)", invalidAltaInscriptions.length],
  ];
  return {
    lines,
    total: lines.reduce((sum, [, count]) => sum + count, 0),
    staleLocalCount: getStaleLocalPaymentFallbacks().length,
  };
}

function renderDirectorToolsPanel() {
  if (!directorToolsPanel) {
    return;
  }
  const allowed = canUseDirectorMaintenanceTools();
  directorToolsPanel.hidden = !allowed;
  if (!allowed || !directorToolsSummary) {
    return;
  }
  const preview = getPaymentMaintenancePreview();
  directorToolsSummary.innerHTML = `
    <ul class="director-tools-list">
      ${preview.lines
        .map(([label, count]) => `<li><span>${escapeHtml(label)}</span><strong>${count}</strong></li>`)
        .join("")}
    </ul>
    ${
      preview.staleLocalCount
        ? `<p class="module-helper-copy">Este navegador tiene ${preview.staleLocalCount} pago(s) viejo(s) guardado(s) sin subir. Ya no se suben solos para no pisar datos buenos.</p>`
        : ""
    }
  `;
  if (directorRepairButton) {
    directorRepairButton.disabled = preview.total === 0;
    directorRepairButton.textContent = preview.total === 0 ? "Todo cuadra: nada que reparar" : `Aplicar ${preview.total} reparación(es)`;
  }
}

async function runDirectorPaymentRepair() {
  if (!canUseDirectorMaintenanceTools()) {
    return;
  }
  await refreshSharedSupabaseState({ force: true, render: false, syncLocalPayments: false });
  const preview = getPaymentMaintenancePreview();
  if (preview.total === 0) {
    renderDirectorToolsPanel();
    return;
  }
  const detail = preview.lines.filter(([, count]) => count > 0).map(([label, count]) => `• ${label}: ${count}`).join("\n");
  const confirmed = window.confirm(
    `Se van a aplicar estas reparaciones en Pagos y Finanzas:\n\n${detail}\n\nTe recomiendo descargar un respaldo antes. ¿Continuar?`
  );
  if (!confirmed) {
    return;
  }
  directorRepairButton.disabled = true;
  directorRepairButton.textContent = "Reparando…";
  await reconcilePaymentFinanceRecords();
  await reconcileAltaInscriptionRecords();
  await refreshSharedSupabaseState({ force: true, render: true, syncLocalPayments: false });
  renderDirectorToolsPanel();
}

const DIRECTOR_BACKUP_TABLES = [
  "students",
  "student_payments",
  "finance_records",
  "attendance_records",
  "prospects",
  "staff",
  "student_portal_profiles",
  "internal_users",
];
// Las contraseñas NO van en el archivo de respaldo (quedaría un archivo con
// todas las claves en texto plano en una computadora o en WhatsApp).
const DIRECTOR_BACKUP_OMIT_COLUMNS = new Set(["password", "portal_password"]);

async function downloadDirectorBackup() {
  if (!canUseDirectorMaintenanceTools()) {
    return;
  }
  const client = __veneziaGet(window.VeneziaSupabase, "client");
  if (!client) {
    window.alert("No hay conexión con la base de datos; intenta de nuevo en un momento.");
    return;
  }
  directorBackupButton.disabled = true;
  directorBackupButton.textContent = "Preparando respaldo…";
  const backup = { generadoEl: new Date().toISOString(), generadoPor: __veneziaGet(getCurrentInternalUser(), "fullName") || "", tablas: {} };
  const errors = [];
  for (const table of DIRECTOR_BACKUP_TABLES) {
    const rows = [];
    for (let from = 0; ; from += 1000) {
      const { data, error } = await client.from(table).select("*").range(from, from + 999);
      if (error) {
        errors.push(`${table}: ${error.message || error}`);
        break;
      }
      rows.push(...(data || []));
      if (!data || data.length < 1000) {
        break;
      }
    }
    backup.tablas[table] = rows.map((row) => {
      const clean = { ...row };
      DIRECTOR_BACKUP_OMIT_COLUMNS.forEach((column) => delete clean[column]);
      return clean;
    });
  }
  const stamp = getCurrentMexicoDateValue();
  const blob = new Blob([JSON.stringify(backup, null, 1)], { type: "application/json" });
  const link = document.createElement("a");
  link.href = URL.createObjectURL(blob);
  link.download = `respaldo-venezia-one-${stamp}.json`;
  document.body.appendChild(link);
  link.click();
  link.remove();
  setTimeout(() => URL.revokeObjectURL(link.href), 4000);
  directorBackupButton.disabled = false;
  directorBackupButton.textContent = "Descargar respaldo";
  if (directorToolsBackupStatus) {
    const counts = Object.entries(backup.tablas).map(([table, rows]) => `${table}: ${rows.length}`).join(" · ");
    directorToolsBackupStatus.textContent = errors.length
      ? `Respaldo descargado con avisos (${errors.join("; ")}). ${counts}`
      : `Respaldo descargado (${stamp}). ${counts}`;
  }
}

function renderPaymentReviewRiskBadge(risk) {
  const tone = risk === "ALTO" ? "red" : risk === "MEDIO" ? "gold" : "greige";
  return renderStudentFileBadge(risk, tone);
}

function renderPaymentsReviewPanel() {
  if (!paymentsReviewTableBody) {
    return;
  }

  const reviewEntries = getPaymentsReviewEntries();
  paymentsReviewTableBody.innerHTML = reviewEntries
    .map((entry) => {
      const student = entry.student;
      const displayDate = formatDisplayDate(entry.expectedDate) || entry.expectedDate || "-";

      return `
        <tr>
          <td class="payments-review-action-cell">
            <button
              class="table-action secondary-btn"
              type="button"
              data-action="focus-review-payment"
              data-student-id="${escapeHtml(__veneziaGet(student, "id") || "")}"
              data-payment-field="${escapeHtml(entry.focusField || "")}"
            >Editar</button>
            <button
              class="table-action secondary-btn"
              type="button"
              data-action="change-student-attendance-status"
              data-id="${escapeHtml(__veneziaGet(student, "id") || "")}"
            >Cambiar estado</button>
          </td>
          <td class="payments-student-name-cell"><strong>${escapeHtml(__veneziaGet(student, "nombre") || "-")}</strong></td>
          <td>${escapeHtml(__veneziaGet(student, "curso") || "-")}</td>
          <td>${escapeHtml(__veneziaGet(student, "modalidad") || __veneziaGet(student, "horario") || "-")}</td>
          <td>${escapeHtml(entry.concept || "-")}</td>
          <td class="payments-date-cell">${escapeHtml(displayDate)}</td>
          <td>${escapeHtml(entry.currentStatus || "-")}</td>
          <td>${escapeHtml(entry.problem || "Revisar recibo")}</td>
          <td class="payments-student-status-cell">${renderStudentAttendanceStatusBadge(student)}</td>
          <td>${renderPaymentReviewRiskBadge(entry.risk)}</td>
        </tr>
      `;
    })
    .join("");

  if (paymentsReviewEmptyState) {
    paymentsReviewEmptyState.hidden = reviewEntries.length > 0;
  }
}

function getPaymentsTableRowByStudentId(studentId) {
  if (!paymentsTableBody) {
    return null;
  }

  return Array.from(paymentsTableBody.querySelectorAll("[data-payment-student-row]")).find(
    (row) => row.dataset.paymentStudentRow === studentId
  ) || null;
}

function highlightPaymentsTableRow(row) {
  if (!row) {
    return;
  }

  if (paymentsReviewHighlightTimer) {
    window.clearTimeout(paymentsReviewHighlightTimer);
  }

  paymentsTableBody
    .querySelectorAll(".payment-row-focus-highlight")
    .forEach((highlightedRow) => highlightedRow.classList.remove("payment-row-focus-highlight"));
  row.classList.add("payment-row-focus-highlight");
  paymentsReviewHighlightTimer = window.setTimeout(() => {
    row.classList.remove("payment-row-focus-highlight");
    paymentsReviewHighlightTimer = null;
  }, 3600);
}

function focusPaymentReviewStudent(studentId, preferredField = "") {
  const student = getStudentById(studentId);
  if (!student) {
    alert("No se pudo localizar la alumna/o en Pagos.");
    return;
  }

  const searchValue = student.nombre || student.studentCode || student.telefono || student.id;
  activePaymentsSearch = searchValue;
  paymentsTableExpanded = true;
  if (paymentsSearchInput) {
    paymentsSearchInput.value = searchValue;
  }

  renderPaymentsTable();

  window.requestAnimationFrame(() => {
    const row = getPaymentsTableRowByStudentId(student.id);
    if (!row) {
      alert("No se pudo mostrar la fila de la alumna/o en Pagos con los filtros actuales.");
      return;
    }

    row.scrollIntoView({ behavior: "smooth", block: "center", inline: "nearest" });
    highlightPaymentsTableRow(row);

    const realDateControl = row.querySelector(`[data-payment-field="paymentRealDate"][data-student-id="${student.id}"]`);
    if (realDateControl && !getStoredPaymentRealDate(getPaymentDisplayRecord(student.id))) {
      realDateControl.value = "";
    }

    const preferredControl = preferredField
      ? row.querySelector(`[data-payment-field="${preferredField}"][data-student-id="${student.id}"]`)
      : null;
    const fallbackControl =
      preferredControl ||
      realDateControl ||
      row.querySelector(`[data-payment-field="cantidadPagada"][data-student-id="${student.id}"]`) ||
      row.querySelector(`[data-payment-field][data-student-id="${student.id}"]`);

    if (fallbackControl) {
      window.setTimeout(() => fallbackControl.focus({ preventScroll: true }), 300);
    }
  });
}

function resolvePaymentsAttendanceStatusChange(student) {
  const currentStatusInfo = getStudentAttendanceStatusInfo(student);
  const promptHeader = `Estado actual: ${currentStatusInfo.label}`;
  const canReactivate = isStudentInAttendanceHistoryStatus(student);
  const response = canReactivate
    ? window.prompt(`${promptHeader}\n\n1. Reactivar alumna (Activa)\n\nEscribe 1 o Activa.`)
    : window.prompt(
        `${promptHeader}\n\n1. Baja temporal\n2. Baja definitiva\n3. Curso finalizado\n\nEscribe 1, 2 o 3.`
      );
  const normalizedResponse = normalizeLooseText(response);

  if (!normalizedResponse) {
    return "";
  }
  if (canReactivate) {
    if (normalizedResponse === "1" || normalizedResponse === "activa" || normalizedResponse === "activo") {
      return "Activa";
    }
    alert("Selecciona una opción válida para reactivar a la alumna.");
    return "";
  }

  if (normalizedResponse === "1" || normalizedResponse.includes("temporal")) {
    return "Baja temporal";
  }
  if (normalizedResponse === "2" || normalizedResponse.includes("definitiva")) {
    return "Baja definitiva";
  }
  if (
    normalizedResponse === "3" ||
    normalizedResponse.includes("curso finalizado") ||
    normalizedResponse.includes("finalizado")
  ) {
    return ATTENDANCE_COURSE_COMPLETED_STATUS;
  }

  alert("Selecciona una opción válida para cambiar el estado académico.");
  return "";
}

function refreshPaymentsAfterAttendanceStatusChange(studentId) {
  renderPaymentsTable({ force: true });
  renderPaymentsLifecyclePanels();
  updatePaymentsSummary();
  renderAttendanceTable();
  renderDashboard();
  if (activeStudentFileId === studentId) {
    renderStudentFile(studentId);
  }
}

async function changeStudentAttendanceStatusFromPayments(studentId) {
  const student = getStudentById(studentId);
  if (!student) {
    alert("No se encontró la alumna para cambiar su estado desde Pagos.");
    return;
  }

  const nextStatus = resolvePaymentsAttendanceStatusChange(student);
  if (!nextStatus) {
    return;
  }

  const currentStatus = normalizeStudentAttendanceTargetStatus(getStudentStatus(student));
  if (normalizeLooseText(currentStatus) === normalizeLooseText(nextStatus)) {
    alert("La alumna ya tiene ese estado académico.");
    return;
  }

  const currentStatusInfo = getStudentAttendanceStatusInfo(student);
  await updateStudentAttendanceStatus(studentId, nextStatus, {
    confirmMessage: `¿Seguro que deseas cambiar el estado de ${student.nombre || "esta alumna"} de ${currentStatusInfo.label} a ${nextStatus}? Se conservarán pagos, asistencias, documentos e historial.`,
    messages: {
      "missing-student": "No se encontró la alumna para cambiar su estado desde Pagos.",
      "deleted-student": "Esta alumna está eliminada. No se puede cambiar su estado académico desde Pagos.",
      "not-in-attendance-history": "Esta alumna no está marcada como Curso finalizado o baja.",
      "already-in-attendance-history": "Esta alumna ya está fuera de Asistencias activas.",
      "save-failed": "No se pudo actualizar el estado académico en Supabase.",
    },
    refreshOptions: {
      force: true,
      render: false,
      syncLocalPayments: false,
      reconcilePaymentsFinance: false,
      reconcileAltaInscription: false,
    },
    onSuccess() {
      refreshPaymentsAfterAttendanceStatusChange(studentId);
    },
  });
}

function renderPaymentsUpcomingEntryRow(entry) {
  const student = entry.student;
  const conceptLabels = entry.concepts.map((concept) => concept.label).join(" y ");

  const amountMainText = formatCurrency(entry.amount);
  const amountDetailText = entry.paidAmount > 0
    ? `Abonado: ${formatCurrency(entry.paidAmount)} · Resta: ${formatCurrency(Math.max(entry.amount - entry.paidAmount, 0))}`
    : "";

  const lateFeeSummary = entry.lateFeeSummary;
  const lateFeeText = lateFeeSummary && lateFeeSummary.hasLateFee ? formatCurrency(lateFeeSummary.totalAmount) : "-";
  const lateFeeTitle = lateFeeSummary && lateFeeSummary.hasLateFee ? formatLateFeeSummaryTitle(lateFeeSummary) : "";

  return `
    <tr>
      <td class="payments-student-name-cell"><strong>${escapeHtml(student.nombre || "-")}</strong></td>
      <td>${escapeHtml(student.curso || "-")}</td>
      <td class="payments-date-cell">${escapeHtml(formatDisplayDate(entry.date) || entry.date || "-")}</td>
      <td>${escapeHtml(conceptLabels || "-")}</td>
      <td>
        <div>${escapeHtml(amountMainText)}</div>
        ${amountDetailText ? `<small class="payments-amount-detail">${escapeHtml(amountDetailText)}</small>` : ""}
      </td>
      <td class="payments-late-fee-cell" ${lateFeeTitle ? `title="${escapeHtml(lateFeeTitle)}"` : ""}>${escapeHtml(lateFeeText)}</td>
    </tr>
  `;
}

function renderPaymentsLifecyclePanels() {
  const weekendWindows = getUpcomingWeekendPaymentWindows();
  const nextWeekendWindow = weekendWindows[0] || null;
  const followingWeekendWindow = weekendWindows[1] || null;
  const nextWeekendEntries = getUpcomingPaymentsForWeekendWindow(nextWeekendWindow);
  // excludeUpToDate evita duplicar en "siguiente fin de semana" a quienes ya
  // aparecen en "próximo fin de semana" (p. ej. una alumna atrasada desde antes).
  const followingWeekendEntries = getUpcomingPaymentsForWeekendWindow(followingWeekendWindow, undefined, {
    excludeUpToDate: __veneziaGet(nextWeekendWindow, "to") || null,
  });
  const followupStudents = getStudentsPendingContinuityFollowup()
    .sort((left, right) => String(left.nombre || "").localeCompare(String(right.nombre || ""), "es-MX"));
  const archivedStudents = getArchivedNoContinuationStudents()
    .sort((left, right) => String(left.nombre || "").localeCompare(String(right.nombre || ""), "es-MX"));

  if (paymentsUpcomingTitle) {
    paymentsUpcomingTitle.textContent = "Próximo fin de semana";
  }

  if (paymentsUpcomingSubtitle) {
    paymentsUpcomingSubtitle.textContent = formatUpcomingWeekendRange(nextWeekendWindow);
  }

  if (paymentsUpcomingTableBody) {
    paymentsUpcomingTableBody.innerHTML = nextWeekendEntries.map(renderPaymentsUpcomingEntryRow).join("");
  }

  if (paymentsUpcomingEmptyState) {
    paymentsUpcomingEmptyState.hidden = nextWeekendEntries.length > 0;
  }

  if (paymentsFollowingWeekendSubtitle) {
    paymentsFollowingWeekendSubtitle.textContent = formatUpcomingWeekendRange(followingWeekendWindow);
  }

  if (paymentsFollowingWeekendTableBody) {
    paymentsFollowingWeekendTableBody.innerHTML = followingWeekendEntries.map(renderPaymentsUpcomingEntryRow).join("");
  }

  if (paymentsFollowingWeekendEmptyState) {
    paymentsFollowingWeekendEmptyState.hidden = followingWeekendEntries.length > 0;
  }

  renderPaymentsOverduePanel();
  renderPaymentsReviewPanel();
  renderDirectorToolsPanel();

  if (paymentsContinuityTableBody) {
    paymentsContinuityTableBody.innerHTML = followupStudents
      .map((student) => {
        const lifecycle = getStudentCollectionLifecycle(student, getPaymentDisplayRecord(student.id));
        const continuityDisplay = getPaymentContinuityFollowupDisplay(lifecycle);
        return `
          <tr>
            <td class="payments-student-name-cell"><strong>${escapeHtml(student.nombre || "-")}</strong></td>
            <td>${escapeHtml(student.curso || "-")}</td>
            <td>${escapeHtml(lifecycle.lastMonthlyPaymentStatus || "-")}</td>
            <td class="payments-continuity-next-cell">${escapeHtml(continuityDisplay)}</td>
          </tr>
        `;
      })
      .join("");
  }

  if (paymentsContinuityEmptyState) {
    paymentsContinuityEmptyState.hidden = followupStudents.length > 0;
  }

  if (paymentsArchivedTableBody) {
    paymentsArchivedTableBody.innerHTML = archivedStudents
      .map((student) => {
        const lifecycle = getStudentCollectionLifecycle(student, getPaymentDisplayRecord(student.id));
        return `
          <tr>
            <td>${escapeHtml(student.nombre || "-")}</td>
            <td>${escapeHtml(student.curso || "-")}</td>
            <td>${escapeHtml(getContinuityStatusLabel(lifecycle.continuityStatus))}</td>
            <td>${escapeHtml(lifecycle.lastMonthlyPaymentStatus || "-")}</td>
            <td>${escapeHtml(lifecycle.nextCourse || "-")}</td>
          </tr>
        `;
      })
      .join("");
  }

  if (paymentsArchivedEmptyState) {
    paymentsArchivedEmptyState.hidden = archivedStudents.length > 0;
  }
}

async function savePaymentForStudent(studentId) {
  if (paymentSaveStudentIds.has(studentId)) {
    console.warn("PAGO segundo guardado bloqueado mientras la primera operación sigue activa.", { studentId });
    return;
  }

  const targetPaymentMonth = resolvePaymentSaveMonth();
  const formSnapshot = capturePaymentFormSnapshot(studentId, targetPaymentMonth);
  const studentName = formSnapshot.studentName;

  const amountValidationError = getPaymentAmountValidationError(formSnapshot.values.cantidadPagada);
  if (amountValidationError) {
    alert(amountValidationError);
    return;
  }

  paymentSaveStudentIds.add(studentId);
  setPaymentSaveUiState(studentId, true);

  try {
  console.log("=== PAGO SAVE START ===", {
    stage: "savePaymentForStudent:start",
    studentName,
    studentId,
    paymentId: "",
    targetPaymentMonth,
  });
  console.log("PAGO savePaymentForStudent entrada", {
    studentId,
    selectedPaymentsMonth,
    targetPaymentMonth,
    currentUser: {
      id: __veneziaGet(getCurrentInternalUser(), "id") || "",
      username: __veneziaGet(getCurrentInternalUser(), "username") || "",
      role: __veneziaGet(getCurrentInternalUser(), "role") || "",
      branch: __veneziaGet(getCurrentInternalUser(), "branch") || "",
      allowedBranch: getAllowedBranch(),
    },
  });
  await refreshSharedSupabaseState({ force: true, render: false });
  const student = getStudentById(studentId);
  if (!student) {
    console.warn("PAGO savePaymentForStudent abortado: student no encontrado", {
      studentId,
      selectedPaymentsMonth,
    });
    alert("No se encontró la alumna vinculada para guardar el pago.");
    return;
  }

  const historyRecord = getReconciledPersistentPaymentRecord(studentId);
  const currentMonthRecord = getCanonicalPaymentRecord(studentId, targetPaymentMonth);
  const editingMonthRecord = applyPaymentConceptDetailsToPaymentRecord(
    buildPaymentEditableRecord(
      historyRecord,
      currentMonthRecord,
      targetPaymentMonth,
      studentId
    )
  );
  const existingPaymentRow = getExistingPaymentRowForSave(studentId, targetPaymentMonth);
  const recordToUpdate = existingPaymentRow.record;
  const shouldCreateNewPaymentRow = !__veneziaGet(recordToUpdate, "id");
  const resolvedPaymentId = isUuidValue(__veneziaGet(recordToUpdate, "id"))
    ? recordToUpdate.id
    : createPaymentUuid();
  console.log("=== PAGO EXISTING ROW CHECK ===", {
    studentName,
    studentId,
    targetPaymentMonth,
    existingPaymentRowFound: Boolean(__veneziaGet(recordToUpdate, "id")),
    existingPaymentRowSource: existingPaymentRow.source,
    existingPaymentRowId: __veneziaGet(recordToUpdate, "id") || "",
    reusedPaymentId: resolvedPaymentId,
  });
  console.log("=== PAYMENT SAVE START ===", {
    studentName,
    studentId,
    paymentId: resolvedPaymentId,
  });
  console.log("=== PERSISTED RECORD BEFORE SAVE ===", summarizePaymentSaveDebugRecord(recordToUpdate || editingMonthRecord || historyRecord));
  const baseRecord = {
    ...historyRecord,
    id: resolvedPaymentId,
    studentId,
    mesPago: targetPaymentMonth,
    createdAt: __veneziaGet(recordToUpdate, "createdAt") || new Date().toISOString(),
    updatedAt: __veneziaGet(recordToUpdate, "updatedAt") || "",
    metodoPago: editingMonthRecord.metodoPago || "",
    cantidadPagada: editingMonthRecord.cantidadPagada || "",
    reportes: editingMonthRecord.reportes || "",
    observaciones: editingMonthRecord.observaciones || "",
    paymentRealDate: editingMonthRecord.paymentRealDate || "",
    paymentMovementConcept: editingMonthRecord.paymentMovementConcept || "",
  };

  const newRecord = {
    id: resolvedPaymentId,
    studentId,
    mesPago: targetPaymentMonth,
    createdAt: baseRecord.createdAt || new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  };
  const formPayload = {};

  PAYMENT_EDITABLE_FIELDS.forEach((field) => {
    const value = __veneziaGet(formSnapshot.values, field) || "";
    formPayload[field] = value;
    newRecord[field] = value;
  });

  newRecord.lastMonthlyPaymentStatus = normalizeLastMonthlyPaymentStatus(newRecord.lastMonthlyPaymentStatus);
  newRecord.continuityStatus = normalizeContinuitySelection(newRecord.continuityStatus);
  newRecord.nextCourse = normalizeNextCourse(newRecord.nextCourse);
  newRecord.nextCourseStartDate = normalizeLocalDateKey(newRecord.nextCourseStartDate);
  newRecord.paymentRealDate = normalizeLocalDateKey(newRecord.paymentRealDate);
  formPayload.lastMonthlyPaymentStatus = newRecord.lastMonthlyPaymentStatus;
  formPayload.continuityStatus = newRecord.continuityStatus;
  formPayload.nextCourse = newRecord.nextCourse;
  formPayload.nextCourseStartDate = newRecord.nextCourseStartDate;
  formPayload.paymentRealDate = newRecord.paymentRealDate;

  console.log("=== FORM VALUES ===", {
    mensualidad1: formPayload.mensualidad1 || "",
    mensualidad2: formPayload.mensualidad2 || "",
    certificadoP1: formPayload.certificadoP1 || "",
    mensualidad3: formPayload.mensualidad3 || "",
    certificadoP2: formPayload.certificadoP2 || "",
    mensualidad4: formPayload.mensualidad4 || "",
    mensualidad5: formPayload.mensualidad5 || "",
    mensualidad6: formPayload.mensualidad6 || "",
    method: formPayload.metodoPago || "",
    amount: formPayload.cantidadPagada || "",
    paymentRealDate: formPayload.paymentRealDate || "",
  });

  if (newRecord.continuityStatus === "will_continue" && !newRecord.nextCourse) {
    alert("Selecciona el siguiente curso si la alumna continuará.");
    return;
  }

  const paidConceptsForCapture = getPaidPaymentConcepts(newRecord);
  if (paidConceptsForCapture.length > 0 && parsePaymentAmount(newRecord.cantidadPagada) <= 0) {
    alert("Captura la cantidad real pagada antes de guardar.");
    return;
  }

  if (paidConceptsForCapture.length > 0 && !String(newRecord.metodoPago || "").trim()) {
    alert("Selecciona el método de pago antes de guardar.");
    return;
  }

  console.log("PAGO payload que sale del formulario", {
    studentId,
    aliasStudentIds: Array.from(getPaymentStudentAliasIds(studentId)),
    paymentId: resolvedPaymentId,
    targetPaymentMonth,
    existingPaymentRowSource: existingPaymentRow.source,
    existingPaymentRowId: __veneziaGet(recordToUpdate, "id") || "",
    formPayload,
  });

  const existingFinanceRecord =
    getLinkedPaymentFinanceRecords(resolvedPaymentId, financeRecords, [], { includeConceptRecords: false })[0] || null;
  const nextRecord = { ...baseRecord, ...newRecord };
  const comparisonRecord = applyPaymentConceptDetailsToPaymentRecord(recordToUpdate || editingMonthRecord);
  const changedPaidConcepts = getChangedPaidPaymentConcepts(comparisonRecord, nextRecord);
  const paymentConceptsForSave = getPaymentConceptsForSave(studentId, changedPaidConcepts, formSnapshot);
  const preliminaryChanges = getPaymentFieldChanges(comparisonRecord, nextRecord);
  console.log("=== DETECTED CHANGES ===", {
    changedFields: preliminaryChanges,
    changedPaidConcepts: summarizePaymentConceptsForDebug(changedPaidConcepts),
    conceptKeyDetectado: paymentConceptsForSave.map((concept) => concept.key).join(", "),
  });
  if (paymentConceptsForSave.length > 1) {
    alert("Guarda un concepto de pago a la vez para registrar fecha, método y cantidad sin mezclar movimientos.");
    return;
  }

  if (isRealPaidPaymentRecord(nextRecord) && !getStoredPaymentRealDate(nextRecord)) {
    alert("Captura la Fecha real de pago antes de guardar para registrar el ingreso en el día correcto.");
    return;
  }

  if (!isRealPaidPaymentRecord(nextRecord)) {
    newRecord.paymentRealDate = "";
  }

  newRecord.paymentMovementConcept = paymentConceptsForSave.length > 0
    ? paymentConceptsForSave.map(({ movementLabel, label }) => movementLabel || label).join(" + ")
    : resolvePaymentMovementConcept(
      comparisonRecord,
      nextRecord,
      existingFinanceRecord
    );
  const finalRecord = { ...baseRecord, ...newRecord };
  const detectedChanges = getPaymentFieldChanges(comparisonRecord, finalRecord);

  const lifecycleAfterSave = getStudentCollectionLifecycle(student, finalRecord);
  finalRecord.lifecycleStatus = lifecycleAfterSave.lifecycleStatus;
  console.log("=== FINAL RECORD BEFORE UPSERT ===", summarizePaymentSaveDebugRecord(finalRecord));

  console.log("PAGO antes de savePaymentForStudent -> savePaymentRecord", {
    studentId,
    aliasStudentIds: Array.from(getPaymentStudentAliasIds(studentId)),
    paymentId: resolvedPaymentId,
    targetPaymentMonth,
    shouldCreateNewPaymentRow,
    historyRecord: summarizePaymentRecordForTrace(historyRecord),
    editingMonthRecord: summarizePaymentRecordForTrace(editingMonthRecord),
    recordToUpdate: summarizePaymentRecordForTrace(recordToUpdate || {}),
    student: {
      id: student.id || "",
      nombre: student.nombre || "",
      sucursal: student.sucursal || "",
    },
    currentRecord: summarizePaymentRecordForTrace(comparisonRecord),
    currentRecordEligibility: summarizePaymentEligibilityForTrace(comparisonRecord),
    nextRecord: summarizePaymentRecordForTrace(finalRecord),
    nextRecordEligibility: summarizePaymentEligibilityForTrace(finalRecord),
    changesDetected: detectedChanges,
    hasChanges: detectedChanges.length > 0,
  });

  console.log("=== PAYMENT SAVE PHASE START ===", {
    studentName,
    studentId,
    paymentId: resolvedPaymentId,
    paymentRealDate: finalRecord.paymentRealDate || "",
    amount: finalRecord.cantidadPagada || "",
    method: finalRecord.metodoPago || "",
  });

  const saveResult = await savePaymentRecord(finalRecord);
  const remoteVerification = __veneziaGet(__veneziaGet(saveResult, "response"), "remoteVerification") || null;
  const returnedRemoteRecord = __veneziaGet(__veneziaGet(__veneziaGet(saveResult, "response"), "data"), 0) || null;
  console.log("=== UPSERT RESULT ===", {
    synced: Boolean(saveResult.synced),
    error: saveResult.error
      ? {
          code: saveResult.error.code || "",
          message: saveResult.error.message || "",
          details: saveResult.error.details || "",
          hint: saveResult.error.hint || "",
        }
      : null,
    returnedRecord: saveResult.record ? summarizePaymentSaveDebugRecord(saveResult.record) : null,
    returnedRawRecord: returnedRemoteRecord,
  });
  console.log("=== REMOTE AFTER UPSERT ===", summarizePaymentSaveDebugRecord(saveResult.record || {}));
  console.log("=== PAYMENT SUPABASE UPSERT RESULT ===", {
    synced: Boolean(saveResult.synced),
    errorCode: __veneziaGet(saveResult, "error.code") || "",
    errorMessage:
      __veneziaGet(saveResult, "error.message") ||
      __veneziaGet(saveResult, "error.details") ||
      (saveResult.error ? String(saveResult.error) : ""),
    remoteVerificationResult: saveResult.recoveredFromSupabase
      ? "confirmed_remote"
      : remoteVerification
      ? remoteVerification
      : saveResult.synced
      ? "synced"
      : "not_confirmed",
  });
  console.log("PAGO después de savePaymentRecord", {
    studentId,
    paymentId: resolvedPaymentId,
    reusedExistingPaymentId: Boolean(__veneziaGet(recordToUpdate, "id")),
    existingPaymentRowSource: existingPaymentRow.source,
    synced: saveResult.synced,
    recoveredFromSupabase: Boolean(saveResult.recoveredFromSupabase),
    record: summarizePaymentRecordForTrace(saveResult.record),
    error: saveResult.error
      ? {
          code: saveResult.error.code || "",
          message: saveResult.error.message || "",
          details: saveResult.error.details || "",
          hint: saveResult.error.hint || "",
        }
      : null,
  });
  if (saveResult.synced) {
    console.log("=== PAGO SAVE SUCCESS ===", {
      studentName,
      studentId,
      paymentId: resolvedPaymentId,
      existingPaymentRowFound: Boolean(__veneziaGet(recordToUpdate, "id")),
      existingPaymentRowSource: existingPaymentRow.source,
      existingPaymentRowId: __veneziaGet(recordToUpdate, "id") || "",
      reusedPaymentId: resolvedPaymentId,
    });
  }
  if (!saveResult.synced) {
    console.warn("PAGO flujo finalizó sin persistir tras fallo de Supabase.", {
      studentId,
      paymentId: resolvedPaymentId,
    });
    const fallbackMessage = "No se pudo guardar el pago en Supabase. Tus datos siguen en el formulario para reintentar.";
    console.log("=== FINAL MESSAGE ===", {
      messageKey: "remote_save_failed",
      messageText: fallbackMessage,
    });
    console.log("=== PAYMENT FINAL USER MESSAGE ===", {
      messageKey: "remote_save_failed",
      messageText: fallbackMessage,
    });
    alert(fallbackMessage);
    return;
  }

  const returnedRecordForVerification = saveResult.record || {};
  const expectedConfirmedRecord = {
    ...finalRecord,
    id: returnedRecordForVerification.id || finalRecord.id,
  };
  const responseMismatches = getPaymentPersistenceMismatches(
    expectedConfirmedRecord,
    returnedRecordForVerification
  );
  if (responseMismatches.length > 0) {
    console.error("PAGO respuesta de Supabase no coincide con el snapshot capturado.", {
      studentId,
      paymentId: expectedConfirmedRecord.id,
      mismatches: responseMismatches,
      expected: summarizePaymentSaveDebugRecord(expectedConfirmedRecord),
      received: summarizePaymentSaveDebugRecord(returnedRecordForVerification),
    });
    alert("Supabase respondió, pero no se pudo confirmar que todos los datos coincidan. El formulario se conservó para revisión.");
    return;
  }

  const lifecycleSyncResult = await syncStudentLifecycleFromPaymentRecord(student, saveResult.record);
  if (!lifecycleSyncResult.synced) {
    const lifecycleMessage = "El pago se guardó, pero no se pudo actualizar el estado de continuidad de la alumna.";
    console.log("=== FINAL MESSAGE ===", {
      messageKey: "lifecycle_sync_failed",
      messageText: lifecycleMessage,
    });
    console.log("=== PAYMENT FINAL USER MESSAGE ===", {
      messageKey: "lifecycle_sync_failed",
      messageText: lifecycleMessage,
    });
    alert(lifecycleMessage);
    return;
  }

  const financeSyncResult = paymentConceptsForSave.length > 0
    ? await syncChangedPaymentConceptFinanceRecords(saveResult.record, { student, changedConcepts: paymentConceptsForSave })
    : await syncPaymentFinanceRecord(saveResult.record, { student });
  console.log("=== FINANCE CONCEPT RESULT ===", {
    conceptKey: paymentConceptsForSave.map((concept) => concept.key).join(", "),
    ...summarizeFinanceConceptResultForDebug(financeSyncResult),
  });
  console.log("=== PAYMENT FINANCE RESULT ===", {
    result: financeSyncResult.synced ? "success" : "fail",
    deleted: Boolean(financeSyncResult.deleted),
    duplicatesRemoved: financeSyncResult.duplicatesRemoved || 0,
    error: financeSyncResult.error
      ? {
          code: financeSyncResult.error.code || "",
          message: financeSyncResult.error.message || "",
          details: financeSyncResult.error.details || "",
          hint: financeSyncResult.error.hint || "",
        }
      : null,
  });
  console.log("PAGO después de syncPaymentFinanceRecord", {
    studentId,
    paymentId: resolvedPaymentId,
    synced: financeSyncResult.synced,
    deleted: financeSyncResult.deleted || false,
    duplicatesRemoved: financeSyncResult.duplicatesRemoved || 0,
    record: financeSyncResult.record
      ? {
          id: financeSyncResult.record.id || "",
          relatedPaymentId: financeSyncResult.record.relatedPaymentId || "",
          fecha: financeSyncResult.record.fecha || "",
          monto: financeSyncResult.record.monto || "",
          categoria: financeSyncResult.record.categoria || "",
        }
      : null,
    error: financeSyncResult.error
      ? {
          code: financeSyncResult.error.code || "",
          message: financeSyncResult.error.message || "",
          details: financeSyncResult.error.details || "",
          hint: financeSyncResult.error.hint || "",
        }
      : null,
  });
  if (!financeSyncResult.synced) {
    console.warn("PAGO guardado, pero finanzas no sincronizó.", {
      studentId,
      paymentId: resolvedPaymentId,
    });
    const financeMessage = "Pago guardado. Revisa el reflejo en Balance/Finanzas.";
    console.log("=== FINAL MESSAGE ===", {
      messageKey: "finance_sync_failed",
      messageText: financeMessage,
    });
    console.log("=== PAYMENT FINAL USER MESSAGE ===", {
      messageKey: "finance_sync_failed",
      messageText: financeMessage,
    });
    alert(financeMessage);
    return;
  }

  const refreshSucceeded = await refreshSharedSupabaseState({ force: true, render: false });
  console.log("=== PAYMENT REFRESH RESULT ===", {
    result: refreshSucceeded ? "success" : "fail",
  });
  if (!refreshSucceeded) {
    const refreshMessage = "El pago fue recibido por Supabase, pero no se pudo confirmar al refrescar. El formulario se conservó para revisión.";
    console.log("=== PAYMENT FINAL USER MESSAGE ===", {
      messageKey: "refresh_failed_after_remote_save",
      messageText: refreshMessage,
    });
    alert(refreshMessage);
    return;
  }

  const afterRefreshRecord =
    getCanonicalPaymentRecord(studentId, targetPaymentMonth) ||
    getCanonicalPaymentRecordForStudent(studentId) ||
    {};
  console.log("=== AFTER REFRESH/MERGE ===", {
    ...summarizePaymentSaveDebugRecord(afterRefreshRecord),
    sourceUsedByRender: summarizePaymentRenderSourcesForDebug(afterRefreshRecord),
  });
  const refreshMismatches = getPaymentPersistenceMismatches(expectedConfirmedRecord, afterRefreshRecord);
  if (refreshMismatches.length > 0) {
    console.error("PAGO refrescado no coincide con el snapshot confirmado.", {
      studentId,
      paymentId: expectedConfirmedRecord.id,
      mismatches: refreshMismatches,
      expected: summarizePaymentSaveDebugRecord(expectedConfirmedRecord),
      refreshed: summarizePaymentSaveDebugRecord(afterRefreshRecord),
    });
    alert("El pago fue recibido, pero el refresco no devolvió exactamente los datos capturados. El formulario se conservó para revisión.");
    return;
  }

  paymentLastInteractedConceptByStudentId.delete(studentId);
  renderPaymentsTable({ force: true, allowDuringSave: true });
  renderBalanceModule();
  renderFinanceTable();
  updateFinanceSummary();
  updatePaymentsSummary();
  renderDashboard();
  console.log("PAGO flujo completado y UI refrescada", {
    studentId,
    paymentId: resolvedPaymentId,
    refreshedModules: ["paymentsTable", "balanceModule", "financeTable", "financeSummary", "paymentsSummary", "dashboard"],
  });
  if (saveResult.recoveredFromSupabase) {
    const recoveredMessage = "Pago ya sincronizado en Supabase.";
    console.log("=== FINAL MESSAGE ===", {
      messageKey: "already_synced_remote",
      messageText: recoveredMessage,
    });
    console.log("=== PAYMENT FINAL USER MESSAGE ===", {
      messageKey: "already_synced_remote",
      messageText: recoveredMessage,
    });
    alert(recoveredMessage);
    return;
  }

  const successMessage = "Pago guardado correctamente.";
  console.log("=== FINAL MESSAGE ===", {
    messageKey: "remote_save_complete",
    messageText: successMessage,
  });
  console.log("=== PAYMENT FINAL USER MESSAGE ===", {
    messageKey: "remote_save_complete",
    messageText: successMessage,
  });
  alert(successMessage);
  } finally {
    paymentSaveStudentIds.delete(studentId);
    setPaymentSaveUiState(studentId, false);
  }
}

// Antes, un pago que fallaba al sincronizar con Supabase quedaba marcado
// internamente (localSyncStatus: "pending") pero sin ningún indicador
// visible en la interfaz -- solo un aviso flotante de 5 segundos que
// aparecía una sola vez, en el momento exacto del reintento fallido. Si
// nadie estaba viendo el módulo Pagos en ese instante, el pago quedaba
// invisible, guardado solo en ese navegador. Este banner es persistente:
// se recalcula cada vez que se renderiza Pagos, así que se ve mientras el
// problema siga existiendo, no solo en el momento en que ocurrió.
function renderPaymentsSyncPendingBanner() {
  if (!paymentsSyncPendingBanner || !paymentsSyncPendingList) {
    return;
  }

  const pendingRecords = paymentRecords.filter((record) => record.localSyncStatus === "pending");

  if (pendingRecords.length === 0) {
    paymentsSyncPendingBanner.hidden = true;
    paymentsSyncPendingList.innerHTML = "";
    return;
  }

  paymentsSyncPendingList.innerHTML = pendingRecords
    .map((record) => {
      const studentName = getPaymentAutoSyncStudentName(record);
      const amount = record.cantidadPagada ? formatCurrency(parsePaymentAmount(record.cantidadPagada)) : "";
      const attemptedAt = record.localSyncAttemptedAt ? formatDisplayDate(String(record.localSyncAttemptedAt).slice(0, 10)) : "";
      const detailParts = [amount, attemptedAt ? `último intento: ${attemptedAt}` : ""].filter(Boolean);
      return `<li><strong>${escapeHtml(studentName)}</strong>${detailParts.length ? ` — ${escapeHtml(detailParts.join(" · "))}` : ""}</li>`;
    })
    .join("");
  paymentsSyncPendingBanner.hidden = false;
}

function updatePaymentsSummary() {
  renderPaymentsSyncPendingBanner();
  const activeStudentIds = new Set(getActiveStudents().map((student) => student.id));
  const collectionSummary = getPaymentsCollectionLifecycleSummary();
  const today = getCurrentMexicoDateValue();
  const todaySummaryCandidates = paymentRecords
    .filter((record) => activeStudentIds.has(record.studentId))
    .map((record) => {
      const eligibility = summarizePaymentEligibilityForTrace(record);
      return {
        ...eligibility,
        includedInTodayTotal: eligibility.isRealPaid && eligibility.paymentRealDate === today,
      };
    });
  const todayTotal = todaySummaryCandidates
    .filter((record) => record.includedInTodayTotal)
    .reduce((total, record) => total + record.parsedAmount, 0);
  const trackedTodaySummary = getTrackedPaymentSnapshots(getActiveStudents()).map((entry) => ({
    student: entry.student,
    studentId: entry.studentId,
    displayEligibility: entry.displayEligibility,
    latestEligibility: entry.latestEligibility,
  }));

  console.log("PAGO todayTotal y minicontadores", {
    today,
    activeStudents: activeStudentIds.size,
    paymentRecords: paymentRecords.length,
    todayTotal,
    recordsCountedToday: todaySummaryCandidates.filter((record) => record.includedInTodayTotal).length,
    recordsEvaluated: todaySummaryCandidates.filter(
      (record) =>
        record.includedInTodayTotal ||
        PAYMENT_TRACE_STUDENT_NAMES.has(String(__veneziaGet(getStudentById(record.studentId), "nombre") || "").trim().toUpperCase())
    ),
    trackedTodaySummary,
  });

  if (paymentsTodayTotal) {
    paymentsTodayTotal.textContent = formatCurrency(todayTotal);
  }
  if (paymentsActiveStudentsCount) {
    paymentsActiveStudentsCount.textContent = String(collectionSummary.activeForCollection);
  }
  if (paymentsCompletedCourseCount) {
    paymentsCompletedCourseCount.textContent = String(collectionSummary.completedCourse);
  }
  if (paymentsRegisteredCount) {
    paymentsRegisteredCount.textContent = "0";
  }
  if (paymentsPendingCount) {
    paymentsPendingCount.textContent = "0";
  }
  if (paymentsMensualidadesPaid) {
    paymentsMensualidadesPaid.textContent = "0";
  }
  if (paymentsMonthlyIncome) {
    paymentsMonthlyIncome.textContent = formatCurrency(0);
  }
  if (paymentsTlaxcalaCount) {
    paymentsTlaxcalaCount.textContent = "0";
  }
  if (paymentsPueblaCount) {
    paymentsPueblaCount.textContent = "0";
  }
}

function getBalancePaymentDate(record) {
  return getPaymentEffectiveDate(record);
}

function matchesBalanceDate(value) {
  return !balanceDateFilter.value || normalizeLocalDateKey(value) === balanceDateFilter.value;
}

function getBalanceIncomeConcept(record) {
  const paidConcepts = getPaidPaymentConcepts(record).map(({ label }) => label);

  if (paidConcepts.length > 0) {
    return paidConcepts.join(", ");
  }

  if (record.mesPago) {
    return `Pago ${record.mesPago}`;
  }

  return "Pago registrado";
}

function isEligibleBalanceResponsiblePosition(position) {
  const normalizedPosition = String(position || "").trim().toLowerCase();
  return (
    normalizedPosition === "director de sucursal" ||
    normalizedPosition === "director administrativo de sucursal" ||
    normalizedPosition === "gerente de sucursal"
  );
}

function getBalanceResponsibleCandidates(branch) {
  const normalizedBranch = String(branch || "").trim().toLowerCase();
  if (!normalizedBranch) {
    return [];
  }

  const getPriority = (position) => {
    const normalizedPosition = String(position || "").trim().toLowerCase();
    if (normalizedPosition === "director de sucursal") return 0;
    if (normalizedPosition === "director administrativo de sucursal") return 1;
    if (normalizedPosition === "gerente de sucursal") return 2;
    return 99;
  };

  return staffRecords
    .filter((record) => {
      const recordBranch = String(record.sucursal || "").trim().toLowerCase();
      const status = String(record.estado || "").trim().toLowerCase();

      return (
        recordBranch === normalizedBranch &&
        status !== "inactivo" &&
        isEligibleBalanceResponsiblePosition(record.puesto) &&
        String(record.nombre || "").trim()
      );
    })
    .sort((left, right) => {
      const priorityDifference = getPriority(left.puesto) - getPriority(right.puesto);
      if (priorityDifference !== 0) {
        return priorityDifference;
      }

      return String(left.nombre || "").localeCompare(String(right.nombre || ""), "es-MX");
    });
}

function populateBalanceExpenseResponsibleOptions(selectedValue = "") {
  if (!balanceExpenseResponsibleField || !balanceExpenseBranchField) {
    return;
  }

  const normalizedSelectedValue = String(selectedValue || "").trim();
  const options = [`<option value="">Selecciona una opcion</option>`];
  const optionNames = new Set();

  getBalanceResponsibleCandidates(balanceExpenseBranchField.value).forEach((record) => {
    const name = String(record.nombre || "").trim();
    const normalizedName = name.toLowerCase();
    if (!name || optionNames.has(normalizedName)) {
      return;
    }

    optionNames.add(normalizedName);
    options.push(`<option value="${escapeHtml(name)}">${escapeHtml(name)}</option>`);
  });

  if (normalizedSelectedValue && !optionNames.has(normalizedSelectedValue.toLowerCase())) {
    options.push(`<option value="${escapeHtml(normalizedSelectedValue)}">${escapeHtml(normalizedSelectedValue)}</option>`);
  }

  balanceExpenseResponsibleField.innerHTML = options.join("");
  balanceExpenseResponsibleField.value = normalizedSelectedValue;
}

function getBalanceResponsibleSuggestion(branch) {
  return __veneziaGet(getBalanceResponsibleCandidates(branch)[0], "nombre") || "";
}

function syncBalanceExpenseResponsible({ force = false, selectedValue = "" } = {}) {
  if (!balanceExpenseResponsibleField || !balanceExpenseBranchField) {
    return;
  }

  const suggestedResponsible = getBalanceResponsibleSuggestion(balanceExpenseBranchField.value);
  const previousSuggested = balanceExpenseResponsibleField.dataset.autoFilledValue || "";
  const currentValue = String(selectedValue || balanceExpenseResponsibleField.value || "").trim();
  const shouldReplace = force || !currentValue || currentValue === previousSuggested;
  const nextValue = shouldReplace ? suggestedResponsible : currentValue;

  populateBalanceExpenseResponsibleOptions(nextValue);

  balanceExpenseResponsibleField.dataset.autoFilledValue = suggestedResponsible;
}

function getBalanceIncomeRows() {
  const studentsById = new Map(students.map((student) => [student.id, student]));

  return getCentralFinanceRecords()
    .filter((record) => record.sourceType === "payment" && record.tipo === "Ingreso")
    .filter(Boolean)
    .filter((record) => matchesCurrentBranch(record.sucursal))
    .filter((record) => matchesOperationalSystemBranch(record.sucursal, balanceBranchFilter.value))
    .filter((record) => matchesBalanceDate(record.fecha))
    .map((record) => ({
      id: record.sourceRecordId || record.id,
      studentId: record.sourceStudentId || "",
      fecha: record.fecha,
      alumna: __veneziaGet(studentsById.get(record.sourceStudentId), "nombre") || record.alumna || "-",
      concepto: getBalancePaymentConceptDisplay(record),
      monto: Number(record.monto || 0),
      sucursal: record.sucursal || "",
      metodoPago: record.metodoPago || "-",
    }))
    .sort((a, b) => {
      const dateComparison = String(b.fecha || "").localeCompare(String(a.fecha || ""));
      if (dateComparison !== 0) {
        return dateComparison;
      }
      return String(b.id || "").localeCompare(String(a.id || ""));
    });
}

function getBalanceInscriptionRows() {
  const anchorDate = __veneziaGet(balanceDateFilter, "value") || getCurrentMexicoDateValue();

  return getFinanceRecordsForScope({
    records: getOperationalInscriptionRecords(),
    scope: "day",
    date: anchorDate,
  })
    .filter((record) => matchesOperationalSystemBranch(record.sucursal, __veneziaGet(balanceBranchFilter, "value")))
    .map((record) => ({
      id: record.sourceRecordId || record.id,
      fecha: record.fecha,
      alumna: record.alumna || "-",
      concepto: record.concepto || ALTA_INSCRIPTION_CONCEPT_LABEL,
      monto: Number(record.monto || 0),
      sucursal: record.sucursal || "",
      metodoPago: record.metodoPago || "-",
    }));
}

function getBalanceMethodBucket(method) {
  const normalizedMethod = normalizeLooseText(method);
  if (!normalizedMethod || normalizedMethod === "-" || normalizedMethod === "n/a") {
    return "unknown";
  }

  if (normalizedMethod.includes("efectivo") || normalizedMethod.includes("cash")) {
    return "cash";
  }

  if (
    normalizedMethod.includes("transfer") ||
    normalizedMethod.includes("spei") ||
    normalizedMethod.includes("deposito") ||
    normalizedMethod.includes("banco")
  ) {
    return "transfer";
  }

  return "unknown";
}

function summarizeBalanceMethodTotals(records) {
  return records.reduce(
    (summary, record) => {
      const amount = Number(__veneziaGet(record, "monto") || __veneziaGet(record, "total") || 0);
      if (!(amount > 0)) {
        return summary;
      }

      const methodBucket = getBalanceMethodBucket(__veneziaGet(record, "metodoPago"));
      summary.total += amount;
      if (methodBucket === "cash") {
        summary.cash += amount;
      } else if (methodBucket === "transfer") {
        summary.transfer += amount;
      } else {
        summary.unknown += amount;
      }

      return summary;
    },
    {
      cash: 0,
      transfer: 0,
      unknown: 0,
      total: 0,
    }
  );
}

function getFilteredBalanceExpenses() {
  return getCentralFinanceRecords()
    .filter((record) => record.sourceType === "balance-expense" && record.tipo === "Egreso")
    .filter((record) => matchesCurrentBranch(record.sucursal))
    .filter((record) => matchesOperationalSystemBranch(record.sucursal, balanceBranchFilter.value))
    .filter((record) => matchesBalanceDate(record.fecha))
    .map((record) => ({
      id: record.sourceRecordId || record.id,
      fecha: record.fecha,
      nombreGasto: record.nombreGasto || record.concepto || "",
      cantidad: Number(record.cantidad || 0),
      costoUnitario: Number(record.costoUnitario || 0),
      total: Number(record.monto || 0),
      responsableGasto: record.responsableGasto || record.usuario || "",
      nota: record.observaciones || "",
      sucursal: record.sucursal || "",
      createdAt: record.createdAt || "",
    }))
    .sort((a, b) => {
      const dateComparison = String(b.fecha || "").localeCompare(String(a.fecha || ""));
      if (dateComparison !== 0) {
        return dateComparison;
      }
      return String(b.createdAt || "").localeCompare(String(a.createdAt || ""));
    });
}

function syncBalanceExpenseTotal() {
  const quantity = Number(document.getElementById("balanceExpenseQuantity").value || 0);
  const unitCost = Number(document.getElementById("balanceExpenseUnitCost").value || 0);
  const total = quantity > 0 && unitCost > 0 ? quantity * unitCost : 0;
  balanceExpenseTotalField.value = total ? String(total.toFixed(2)) : "";
}

function syncBalanceDailyView() {
  if (!balanceDateFilter) {
    return "";
  }

  const todayInMexico = getCurrentMexicoDateValue();
  const nextDate =
    balanceDateWasManuallySelected && balanceDateFilter.value
      ? balanceDateFilter.value
      : todayInMexico;

  balanceDateFilter.value = nextDate;
  balanceDateFilter.disabled = false;
  balanceDateFilter.title = "Balance usa la fecha visible del filtro para mostrar ingresos y egresos.";
  return nextDate;
}

function resetBalanceExpenseForm() {
  balanceExpenseForm.reset();
  document.getElementById("balanceExpenseId").value = "";
  balanceExpenseDateField.value = getCurrentMexicoDateValue();
  balanceExpenseTotalField.value = "";
  if (getAllowedBranch()) {
    balanceExpenseBranchField.value = getAllowedBranch();
  }
  balanceExpenseSubmitButton.textContent = "Guardar egreso";
  syncBalanceExpenseTotal();
  syncBalanceExpenseResponsible({ force: true });
}

function getBalanceExpenseFormData() {
  const formData = new FormData(balanceExpenseForm);
  const existingId = String(formData.get("id") || "").trim();
  const existingRecord = getBalanceExpenseRecordById(existingId);
  const cantidad = Number(formData.get("cantidad") || 0);
  const costoUnitario = Number(formData.get("costoUnitario") || 0);
  const total = Number((cantidad * costoUnitario).toFixed(2));
  const allowedBranch = getAllowedBranch();
  const sucursal = resolveSystemBranchForSave(
    allowedBranch || formData.get("sucursal"),
    __veneziaGet(existingRecord, "sucursal")
  );

  if (!isSystemBranchAllowedForSave(sucursal, __veneziaGet(existingRecord, "sucursal"))) {
    alert("Selecciona una sucursal valida del sistema para registrar el egreso.");
    return null;
  }

  return {
    id: existingId || createMiVeneziaCompatibleId(),
    fecha: String(formData.get("fecha") || "").trim(),
    sucursal,
    nombreGasto: String(formData.get("nombreGasto") || "").trim(),
    cantidad,
    costoUnitario,
    total,
    nota: String(formData.get("nota") || "").trim(),
    responsableGasto: String(formData.get("responsableGasto") || "").trim(),
    createdAt: __veneziaGet(existingRecord, "createdAt") || new Date().toISOString(),
  };
}

function getBalanceExpenseValidationErrors(record) {
  const errors = [];
  if (!record.fecha) errors.push("Fecha");
  if (!record.sucursal) errors.push("Sucursal");
  if (!record.nombreGasto) errors.push("Nombre del gasto");
  if (!(record.cantidad > 0)) errors.push("Cantidad");
  if (!(record.costoUnitario > 0)) errors.push("Costo unitario");
  if (!(record.total > 0)) errors.push("Total");
  if (!record.responsableGasto) errors.push("Responsable del gasto");
  return errors;
}

function saveBalanceExpensesCollection() {
  dataService.entities.balanceExpenses.setAll(balanceExpenses);
}

function renderBalanceIncomeTable() {
  const rows = getBalanceIncomeRows();
  balanceIncomeTableBody.innerHTML = rows
    .map(
      (record) => `
        <tr>
          <td>${escapeHtml(record.fecha || "-")}</td>
          <td>${escapeHtml(record.alumna || "-")}</td>
          <td>${escapeHtml(record.concepto)}</td>
          <td>${formatCurrency(record.monto)}</td>
          <td>${escapeHtml(record.metodoPago || "-")}</td>
        </tr>
      `
    )
    .join("");
  balanceIncomeEmptyState.hidden = rows.length > 0;
  return rows;
}

function renderBalanceExpensesTable() {
  const rows = getFilteredBalanceExpenses();
  balanceExpenseTableBody.innerHTML = rows
    .map(
      (record) => `
        <tr>
          <td>${escapeHtml(record.fecha || "-")}</td>
          <td>${escapeHtml(record.nombreGasto || "-")}</td>
          <td>${escapeHtml(String(record.cantidad || "-"))}</td>
          <td>${formatCurrency(record.costoUnitario || 0)}</td>
          <td>${formatCurrency(record.total || 0)}</td>
          <td>${escapeHtml(record.responsableGasto || "-")}</td>
          <td>${escapeHtml(record.nota || "-")}</td>
          <td>${escapeHtml(record.sucursal || "-")}</td>
          <td>
            <div class="actions-cell">
              <button class="table-action action-edit" type="button" data-action="edit-balance-expense" data-id="${record.id}">Editar</button>
              <button class="table-action action-delete" type="button" data-action="delete-balance-expense" data-id="${record.id}">Eliminar</button>
            </div>
          </td>
        </tr>
      `
    )
    .join("");
  balanceExpenseEmptyState.hidden = rows.length > 0;
  return rows;
}

function updateBalanceSummary() {
  const incomes = getBalanceIncomeRows();
  const inscriptions = getBalanceInscriptionRows();
  const expenses = getFilteredBalanceExpenses();
  const incomeTotals = summarizeBalanceMethodTotals(incomes);
  const inscriptionTotals = summarizeBalanceMethodTotals(inscriptions);
  const expenseTotal = expenses.reduce((sum, record) => sum + Number(record.total || 0), 0);
  const totalCash = incomeTotals.cash + inscriptionTotals.cash;
  const totalTransfer = incomeTotals.transfer + inscriptionTotals.transfer;
  const unclassifiedIncome = incomeTotals.unknown + inscriptionTotals.unknown;
  const cashTotal = totalCash + totalTransfer + unclassifiedIncome - expenseTotal;

  [balanceIncomeCashTotal].filter(Boolean).forEach((element) => {
    element.textContent = formatCurrency(incomeTotals.cash);
  });
  [balanceIncomeTransferTotal].filter(Boolean).forEach((element) => {
    element.textContent = formatCurrency(incomeTotals.transfer);
  });
  [balanceInscriptionCashTotal].filter(Boolean).forEach((element) => {
    element.textContent = formatCurrency(inscriptionTotals.cash);
  });
  [balanceInscriptionTransferTotal].filter(Boolean).forEach((element) => {
    element.textContent = formatCurrency(inscriptionTotals.transfer);
  });
  [balanceCashMethodTotal].filter(Boolean).forEach((element) => {
    element.textContent = formatCurrency(totalCash);
  });
  [balanceTransferMethodTotal].filter(Boolean).forEach((element) => {
    element.textContent = formatCurrency(totalTransfer);
  });
  [balanceSummaryIncome].filter(Boolean).forEach((element) => {
    element.textContent = formatCurrency(incomeTotals.total + inscriptionTotals.total);
  });
  [balanceExpenseTotal, balanceSummaryExpense].filter(Boolean).forEach((element) => {
    element.textContent = formatCurrency(expenseTotal);
  });
  [balanceCashTotal, balanceSummaryCash].filter(Boolean).forEach((element) => {
    element.textContent = formatCurrency(cashTotal);
  });

  if (unclassifiedIncome > 0) {
    console.info("Balance incluye ingresos sin método en Total en caja, fuera del desglose efectivo/transferencia.", {
      totalSinMetodo: unclassifiedIncome,
    });
  }
}

function renderBalanceModule() {
  const activeDate = syncBalanceDailyView();
  syncBalanceExpenseResponsible();
  const incomeRows = renderBalanceIncomeTable();
  const expenseRows = renderBalanceExpensesTable();
  updateBalanceSummary();
  console.log("BALANCE render", {
    activeDate,
    branchFilter: __veneziaGet(balanceBranchFilter, "value") || "",
    totalFinanceRecords: financeRecords.length,
    linkedPaymentFinanceRecords: financeRecords.filter((record) => record.relatedPaymentId).length,
    incomeRowsShown: incomeRows.length,
    expenseRowsShown: expenseRows.length,
  });
}

function editBalanceExpense(id) {
  const record = getBalanceExpenseRecordById(id);
  if (!record) {
    return;
  }

  document.getElementById("balanceExpenseId").value = record.id;
  balanceExpenseDateField.value = record.fecha || "";
  balanceExpenseBranchField.value = record.sucursal || "";
  document.getElementById("balanceExpenseName").value = record.nombreGasto || "";
  document.getElementById("balanceExpenseQuantity").value = String(record.cantidad || "");
  document.getElementById("balanceExpenseUnitCost").value = String(record.costoUnitario || "");
  document.getElementById("balanceExpenseNote").value = record.nota || "";
  balanceExpenseTotalField.value = record.total ? String(Number(record.total).toFixed(2)) : "";
  syncBalanceExpenseResponsible({ selectedValue: record.responsableGasto || "" });
  balanceExpenseSubmitButton.textContent = "Actualizar egreso";
  setActiveModule("balance");
  scrollWindowToTopCompat();
}

async function deleteBalanceExpense(id) {
  const deleteResult = await deleteBalanceExpenseRecord(id);
  if (!deleteResult.synced) {
    alert("No se pudo eliminar el egreso en Supabase. No se modificó el respaldo local.");
    return;
  }

  renderBalanceModule();
  renderFinanceTable();
  updateFinanceSummary();
  renderDashboard();
  if (document.getElementById("balanceExpenseId").value === id) {
    resetBalanceExpenseForm();
  }
}

function updateFinanceCategories() {
  const options = financeTipo.value === "Egreso" ? EXPENSE_CATEGORIES : INCOME_CATEGORIES;
  const previousValue = financeCategoria.value;
  financeCategoria.innerHTML = [`<option value="">Selecciona una opcion</option>`]
    .concat(options.map((option) => `<option value="${escapeHtml(option)}">${escapeHtml(option)}</option>`))
    .join("");

  if (options.includes(previousValue)) {
    financeCategoria.value = previousValue;
  }
}

function getFilteredFinanceRecords() {
  return getFinanceRecordsForScope({
    month: financeMonthFilter.value || selectedMonth,
  }).filter((record) => matchesOperationalSystemBranch(record.sucursal, financeBranchFilter.value));
}

function populateFinanceBranchFilter() {
  populateSelectWithValues(financeBranchFilter, getActiveSystemBranches(), "Todas");
}

function populateFinanceVisibleMonthFilter() {
  if (!financeVisibleMonthFilter || !financeMonthFilter) {
    return;
  }

  const baseMonth = financeMonthFilter.value || selectedMonth || getCurrentMonthValue();
  const baseYear = String(baseMonth || getCurrentMonthValue()).slice(0, 4) || String(new Date().getFullYear());
  const monthLabels = [
    "Enero",
    "Febrero",
    "Marzo",
    "Abril",
    "Mayo",
    "Junio",
    "Julio",
    "Agosto",
    "Septiembre",
    "Octubre",
    "Noviembre",
    "Diciembre",
  ];
  const currentValue = financeMonthFilter.value || `${baseYear}-${String(new Date().getMonth() + 1).padStart(2, "0")}`;

  financeVisibleMonthFilter.innerHTML = monthLabels
    .map(
      (label, index) =>
        `<option value="${baseYear}-${String(index + 1).padStart(2, "0")}">${label}</option>`
    )
    .join("");
  financeVisibleMonthFilter.value = currentValue;
}

function formatCurrency(amount) {
  const numericAmount = Number(amount || 0);

  try {
    return new Intl.NumberFormat("es-MX", {
      style: "currency",
      currency: "MXN",
      maximumFractionDigits: 2,
    }).format(numericAmount);
  } catch (error) {
    console.warn("No se pudo formatear la moneda con Intl.", error);
    const sign = numericAmount < 0 ? "-" : "";
    const absoluteAmount = Math.abs(numericAmount);
    const whole = Math.trunc(absoluteAmount);
    const decimals = String(Math.round((absoluteAmount - whole) * 100)).padStart(2, "0");
    const grouped = String(whole).replace(/\B(?=(\d{3})+(?!\d))/g, ",");
    return `${sign}$${grouped}.${decimals}`;
  }
}

function renderFinanceTable() {
  populateFinanceBranchFilter();
  populateFinanceVisibleMonthFilter();
  const records = getFilteredFinanceRecords().sort((a, b) => b.fecha.localeCompare(a.fecha));

  financeTableBody.innerHTML = records
    .map((record) => {
      const isDerivedRecord =
        record.sourceType === "payment" ||
        record.sourceType === "balance-expense" ||
        record.sourceType === "alta-inscription";
      const actionsMarkup = isDerivedRecord
        ? `<span class="table-muted-note">${
            record.sourceType === "payment"
              ? "Gestiona en Pagos"
              : record.sourceType === "alta-inscription"
                ? "Gestiona en Altas"
                : "Gestiona en Balance"
          }</span>`
        : `
            <div class="actions-cell">
              <button class="table-action action-edit" type="button" data-action="edit-finance" data-id="${record.id}">Editar</button>
              <button class="table-action action-delete" type="button" data-action="delete-finance" data-id="${record.id}">Eliminar</button>
            </div>
          `;
      return `
        <tr>
          <td>${escapeHtml(record.fecha)}</td>
          <td>${escapeHtml(record.sucursal)}</td>
          <td>${escapeHtml(record.tipo)}</td>
          <td>${escapeHtml(record.categoria)}</td>
          <td>${escapeHtml(record.concepto)}</td>
          <td>${formatCurrency(record.monto)}</td>
          <td>${escapeHtml(record.metodoPago)}</td>
          <td>${escapeHtml(record.usuario)}</td>
          <td>${escapeHtml(record.observaciones || "-")}</td>
          <td>${actionsMarkup}</td>
        </tr>
      `
    })
    .join("");

  financeEmptyState.hidden = records.length > 0;
}

function updateFinanceSummary() {
  populateFinanceBranchFilter();
  populateFinanceVisibleMonthFilter();
  const historyMonth = financeMonthFilter.value || selectedMonth || getCurrentMexicoDateValue().slice(0, 7);
  const summary = getExecutiveFinanceSnapshot({
    branch: getSingleActiveBranchForOperationalScope(financeBranchFilter.value),
    historyMonth,
  });
  const buildExecutiveItems = (periodSummary) => [
    { label: "Ingresos", value: formatCurrency(periodSummary.ingresos) },
    { label: "Egresos", value: formatCurrency(periodSummary.egresos) },
    { label: "Utilidad", value: formatCurrency(periodSummary.utilidad) },
  ];

  if (financeMonthIncomeValue) {
    financeMonthIncomeValue.textContent = formatCurrency(summary.windows.day.utilidad);
  }
  if (financeMonthExpenseValue) {
    financeMonthExpenseValue.textContent = formatCurrency(summary.windows.week.utilidad);
  }
  if (financeMonthUtilityValue) {
    financeMonthUtilityValue.textContent = formatCurrency(summary.windows.month.utilidad);
  }
  if (financeMonthIncomeMeta) {
    financeMonthIncomeMeta.textContent = `Fecha ${formatDisplayDate(summary.anchorDate)}`;
  }
  if (financeMonthExpenseMeta) {
    financeMonthExpenseMeta.textContent = `Semana ${summary.windows.week.label}`;
  }
  if (financeMonthUtilityMeta) {
    financeMonthUtilityMeta.textContent = `Mes ${summary.windows.month.label}`;
  }

  renderInfoList(financeIncomeSummary, buildExecutiveItems(summary.windows.day));
  renderInfoList(financeExpenseSummary, buildExecutiveItems(summary.windows.week));
  renderInfoList(financeUtilitySummary, buildExecutiveItems(summary.windows.month));

  financeBranchSummary.innerHTML = summary.byBranch.length
    ? summary.byBranch
        .map(
          (item) => `
            <article class="finance-branch-card">
              <header>
                <p class="eyebrow">Sucursal</p>
                <h4>${escapeHtml(item.branch)}</h4>
              </header>
              <div class="finance-branch-metrics">
                <div><strong>Ing. día</strong><span>${formatCurrency(item.day.ingresos)}</span></div>
                <div><strong>Ing. semana</strong><span>${formatCurrency(item.week.ingresos)}</span></div>
                <div><strong>Ing. mes</strong><span>${formatCurrency(item.month.ingresos)}</span></div>
                <div><strong>Egr. día</strong><span>${formatCurrency(item.day.egresos)}</span></div>
                <div><strong>Egr. semana</strong><span>${formatCurrency(item.week.egresos)}</span></div>
                <div><strong>Egr. mes</strong><span>${formatCurrency(item.month.egresos)}</span></div>
                <div><strong>Utilidad mes</strong><span>${formatCurrency(item.month.utilidad)}</span></div>
                <div><strong>Utilidad acum.</strong><span>${formatCurrency(item.accumulated.utilidad)}</span></div>
              </div>
            </article>
          `
        )
        .join("")
    : `<p class="empty-state">No hay datos suficientes para construir el resumen por sucursal.</p>`;

  renderInfoList(financeHistoricalMeta, [
    { label: `Total acumulado ${summary.monthlyHistory.yearTotals.year}`, value: formatCurrency(summary.monthlyHistory.yearTotals.utilidad) },
    { label: "Prom. ingresos", value: formatCurrency(summary.monthlyHistory.averages.ingresos) },
    { label: "Prom. egresos", value: formatCurrency(summary.monthlyHistory.averages.egresos) },
    { label: "Prom. utilidad", value: formatCurrency(summary.monthlyHistory.averages.utilidad) },
  ]);

  financeHistoricalTableBody.innerHTML = summary.monthlyHistory.rows
    .map(
      (row) => `
        <tr>
          <td>${escapeHtml(row.label)}</td>
          <td>${formatCurrency(row.ingresos)}</td>
          <td>${formatCurrency(row.egresos)}</td>
          <td>${formatCurrency(row.utilidad)}</td>
        </tr>
      `
    )
    .join("");
  financeHistoricalEmptyState.hidden = summary.monthlyHistory.rows.length > 0;
}

function renderInfoList(container, items) {
  container.innerHTML = items
    .map(
      (item) => `
        <div class="info-item">
          <strong>${escapeHtml(item.label)}</strong>
          <span>${escapeHtml(item.value)}</span>
        </div>
      `
    )
    .join("");
}

function getStudentFileBadgeClass(tone) {
  return {
    gold: "student-file-badge-gold",
    green: "student-file-badge-green",
    blue: "student-file-badge-blue",
    red: "student-file-badge-red",
    purple: "student-file-badge-purple",
    greige: "student-file-badge-greige",
  }[tone] || "student-file-badge-greige";
}

function renderStudentFileBadge(value, tone = "greige") {
  return `<span class="student-file-badge ${getStudentFileBadgeClass(tone)}">${escapeHtml(value || "-")}</span>`;
}

function renderStudentFileInfoList(container, items) {
  container.innerHTML = items
    .map((item) => {
      const valueMarkup = item.badge
        ? renderStudentFileBadge(item.value, item.tone)
        : `<span>${escapeHtml(item.value || "-")}</span>`;
      return `
        <div class="info-item ${item.highlight ? "info-item-highlight" : ""}">
          <strong>${escapeHtml(item.label)}</strong>
          ${valueMarkup}
        </div>
      `;
    })
    .join("");
}

function getPaymentTone(value) {
  if (value === "Pagado") return "green";
  if (value === "Parcial") return "gold";
  if (value === "Pendiente") return "red";
  if (value === "No aplica") return "greige";
  return "greige";
}

function getStudentWhatsAppUrl(student) {
  const studentName = __veneziaGet(student, "nombre");
  const message = `Hola, te contacto de Instituto Venezia${studentName ? ` para dar seguimiento a tu expediente, ${studentName}.` : "."}`;
  return getWhatsAppUrlByPhone(__veneziaGet(student, "telefono"), message);
}

async function copyStudentFileValue(value, button) {
  if (!value || value === "-") {
    return;
  }
  try {
    await navigator.clipboard.writeText(value);
    if (button) {
      const originalLabel = button.textContent;
      button.textContent = "Copiado";
      window.setTimeout(() => {
        button.textContent = originalLabel;
      }, 1400);
    }
  } catch (error) {
    console.error("No se pudo copiar al portapapeles", error);
  }
}

function closeStudentFile() {
  activeStudentFileId = "";
  studentFileOverlay.hidden = true;
}

function getLatestAttendanceMetadataRecord(studentId) {
  return attendanceRecords
    .filter((record) => record.studentId === studentId && record.observaciones)
    .sort((a, b) => String(b.fecha || "").localeCompare(String(a.fecha || "")))[0] || null;
}

function renderStudentFile(studentId) {
  const student = getStudentById(studentId);
  if (!student) {
    closeStudentFile();
    return;
  }

  const payment = getLatestPaymentRecordForStudent(studentId);
  const collectionLifecycle = getStudentCollectionLifecycle(student, payment);
  const attendanceHistory = attendanceRecords
    .filter((record) => record.studentId === studentId)
    .sort((a, b) => String(b.fecha || "").localeCompare(String(a.fecha || "")));
  const attendanceMetaRecord = getLatestAttendanceMetadataRecord(studentId);
  const documentationState = getStudentDocumentationState(student);
  const faltas = attendanceHistory.filter((record) => record.estado === "Falta").length;
  const permisos = attendanceHistory.filter((record) => record.estado === "Permiso").length;
  const recuperaciones = attendanceHistory.filter((record) => record.estado === "Recuperación").length;
  const asistencias = attendanceHistory.filter((record) => record.estado === "Asistencia").length;
  const whatsappUrl = getStudentWhatsAppUrl(student);
  const paymentHighlights = [
    payment.certificadoP1,
    payment.certificadoP2,
    payment.mensualidad1,
    payment.mensualidad2,
    payment.mensualidad3,
    payment.mensualidad4,
    getPaymentStatusForCourseField("mensualidad5", student, payment),
    getPaymentStatusForCourseField("mensualidad6", student, payment),
  ];
  const hasPendingPayments = paymentHighlights.some((value) => value === "Pendiente" || value === "Parcial");

  studentFileTitle.textContent = student.nombre || "Ficha de alumna";
  studentFileSummary.innerHTML = `
    <div class="student-file-summary-card student-file-summary-card-primary">
      <span>Alumna</span>
      <strong>${escapeHtml(student.nombre || "-")}</strong>
      <small>${escapeHtml(student.studentCode || "-")}</small>
    </div>
    <div class="student-file-summary-card">
      <span>ID Alumna</span>
      <strong>${escapeHtml(student.studentCode || "-")}</strong>
    </div>
    <div class="student-file-summary-card">
      <span>Curso</span>
      <strong>${escapeHtml(student.curso || "-")}</strong>
    </div>
    <div class="student-file-summary-card">
      <span>Sucursal</span>
      <strong>${escapeHtml(student.sucursal || "-")}</strong>
    </div>
    <div class="student-file-summary-card">
      <span>Horario</span>
      <strong>${escapeHtml(student.horario || "-")}</strong>
    </div>
    <div class="student-file-summary-card">
      <span>Tipo de acceso</span>
      <strong>${escapeHtml(student.accesoElegido || "-")}</strong>
    </div>
  `;
  const whatsappActionMarkup = whatsappUrl
    ? `<a class="secondary-btn student-file-action" href="${whatsappUrl}" target="_blank" rel="noopener noreferrer">Abrir WhatsApp</a>`
    : `<button class="secondary-btn student-file-action" type="button" disabled title="Esta alumna no tiene teléfono registrado.">Abrir WhatsApp</button>`;

  studentFileQuickActions.innerHTML = `
    <button class="secondary-btn student-file-action" type="button" data-student-file-action="copy-user" ${student.portalUser ? "" : "disabled"}>
      Copiar usuario Mi Venezia
    </button>
    <button class="secondary-btn student-file-action" type="button" data-student-file-action="copy-password" ${getStudentFileCopyablePassword(student) ? "" : "disabled"}>
      ${hasReadablePortalPassword(student.portalPassword) ? "Copiar contraseña" : "Copiar contraseña inicial"}
    </button>
    ${
      hasReadablePortalPassword(student.portalPassword) || !getStudentInitialPortalPassword(student)
        ? ""
        : `<button class="secondary-btn student-file-action" type="button" data-student-file-action="reset-password">Restablecer a la inicial</button>`
    }
    ${whatsappActionMarkup}
  `;

  renderStudentFileInfoList(studentFileGeneral, [
    { label: "Fecha de alta", value: getStudentAltaCreatedDate(student) || "-" },
    { label: "Fecha de inicio", value: getStudentCourseStartDateValue(student) || "-" },
    { label: "Nombre completo", value: student.nombre || "-", highlight: true },
    { label: "Teléfono/Whatsapp", value: student.telefono || "-" },
    { label: "Correo electrónico", value: student.correo || "-" },
    { label: "Dirección del alumno o tutor", value: student.direccion || "-" },
    { label: "Fecha de nacimiento", value: student.fechaNacimiento || "-" },
    { label: "Género", value: student.genero || "-" },
    { label: "Tutor", value: student.tutor || "-" },
    { label: "Clave de elector", value: student.claveElector || "-" },
    { label: "Escolaridad", value: student.escolaridad || "-" },
    { label: "Contacto de emergencia", value: student.contactoEmergencia || "-" },
  ]);

  renderStudentFileInfoList(studentFileAcademic, [
    { label: "Sucursal", value: student.sucursal || "-", badge: true, tone: "blue" },
    { label: "Curso inscrito", value: student.curso || "-", badge: true, tone: "purple" },
    { label: "Tipo de acceso", value: student.accesoElegido || "-", badge: true, tone: "gold" },
    { label: "Horario elegido", value: student.horario || "-" },
    { label: "Asesor que inscribió", value: student.asesoraInscribio || student.usuarioAlta || "-" },
  ]);

  renderStudentFileInfoList(studentFileAdministrative, [
    { label: "¿Recibe apoyo gobierno?", value: student.apoyoGobierno || "-", badge: true, tone: student.apoyoGobierno === "Sí" ? "gold" : "greige" },
    { label: "¿Tiene hijos?", value: student.tieneHijos || "-", badge: true, tone: student.tieneHijos === "Sí" ? "purple" : "greige" },
    { label: "¿Trabaja actualmente?", value: student.trabajaActualmente || "-", badge: true, tone: student.trabajaActualmente === "Sí" ? "blue" : "greige" },
    { label: "Documentación", value: documentationState.status || "-", badge: true, tone: documentationState.complete ? "green" : documentationState.status === "Parcial" ? "gold" : "red" },
    { label: "Documentos entregados", value: documentationState.delivered.join(", ") || "-" },
    { label: "Documentos faltantes", value: documentationState.missing.join(", ") || "Sin faltantes" },
    { label: "Notas médicas / alergias", value: student.notasMedicas || "-" },
  ]);

  renderStudentFileInfoList(studentFilePortal, [
    { label: "Usuario Mi Venezia", value: student.portalUser || "-", highlight: true },
    {
      label: "Contraseña Mi Venezia",
      value: hasReadablePortalPassword(student.portalPassword)
        ? student.portalPassword
        : getStudentInitialPortalPassword(student)
          ? `Cifrada · inicial: ${getStudentInitialPortalPassword(student)}`
          : "Cifrada",
      highlight: true,
    },
  ]);

  renderStudentFileInfoList(studentFilePayments, [
    { label: "Mensualidad asignada", value: payment.mensualidadPactada || student.mensualidad || "-", highlight: true },
    { label: "Certificado P1", value: payment.certificadoP1 || "-", badge: true, tone: getPaymentTone(payment.certificadoP1) },
    { label: "Certificado P2", value: payment.certificadoP2 || "-", badge: true, tone: getPaymentTone(payment.certificadoP2) },
    { label: "1ra M", value: payment.mensualidad1 || "-", badge: true, tone: getPaymentTone(payment.mensualidad1) },
    { label: "2da M", value: payment.mensualidad2 || "-", badge: true, tone: getPaymentTone(payment.mensualidad2) },
    { label: "3ra M", value: payment.mensualidad3 || "-", badge: true, tone: getPaymentTone(payment.mensualidad3) },
    { label: "4ta M", value: payment.mensualidad4 || "-", badge: true, tone: getPaymentTone(payment.mensualidad4) },
    { label: "5ta M", value: getPaymentStatusForCourseField("mensualidad5", student, payment) || "-", badge: true, tone: getPaymentTone(getPaymentStatusForCourseField("mensualidad5", student, payment)) },
    { label: "6ta M", value: getPaymentStatusForCourseField("mensualidad6", student, payment) || "-", badge: true, tone: getPaymentTone(getPaymentStatusForCourseField("mensualidad6", student, payment)) },
    { label: "Método de pago", value: payment.metodoPago || "-", badge: true, tone: "blue" },
    { label: "Cantidad pagada", value: payment.cantidadPagada || "-" },
    { label: "Estado financiero", value: hasPendingPayments ? "Con pendientes" : "Al corriente", badge: true, tone: hasPendingPayments ? "red" : "green" },
    { label: "Activa para cobro", value: collectionLifecycle.activeForCollection ? "Sí" : "No", badge: true, tone: collectionLifecycle.activeForCollection ? "green" : "greige" },
    { label: "Última mensualidad", value: collectionLifecycle.lastMonthlyPaymentStatus || "-", badge: true, tone: collectionLifecycle.lastMonthlyPaid ? "green" : "gold" },
    { label: "Continuidad", value: getContinuityStatusLabel(collectionLifecycle.continuityStatus), badge: true, tone: collectionLifecycle.archivedNoContinuation ? "red" : collectionLifecycle.willContinue ? "purple" : collectionLifecycle.pendingFollowup ? "gold" : "blue" },
    { label: "Siguiente curso", value: collectionLifecycle.nextCourse || "-" },
    { label: "Reportes", value: payment.reportes || "-" },
    { label: "Observaciones de pago", value: payment.observaciones || "-" },
  ]);

  renderStudentFileInfoList(studentFileAttendanceSummary, [
    { label: "Asistencias", value: String(asistencias), badge: true, tone: "green" },
    { label: "Permisos", value: String(permisos), badge: true, tone: "gold" },
    { label: "Recuperaciones", value: String(recuperaciones), badge: true, tone: "blue" },
    { label: "Faltas", value: String(faltas), badge: true, tone: "red" },
    { label: "Reglamento firmado", value: getAttendanceNotesValue(attendanceMetaRecord, "Reglamento firmado") || "-", badge: true, tone: getAttendanceNotesValue(attendanceMetaRecord, "Reglamento firmado") === "Sí" ? "green" : "greige" },
    { label: "Reportes", value: getAttendanceNotesValue(attendanceMetaRecord, "Reportes") || "-" },
  ]);

  studentFileAttendanceBody.innerHTML = attendanceHistory
    .slice(0, 12)
    .map(
      (record) => `
        <tr>
          <td>${escapeHtml(record.fecha || "-")}</td>
          <td>${escapeHtml(record.estado || "-")}</td>
          <td>${escapeHtml(getAttendanceNotesValue(record, "Observaciones") || record.observaciones || "-")}</td>
        </tr>
      `
    )
    .join("");
  studentFileAttendanceEmptyState.hidden = attendanceHistory.length > 0;

  studentFileNotes.innerHTML = `
    <article class="student-file-note-card">
      <span>Observaciones generales</span>
      <p>${escapeHtml(student.observaciones || "-")}</p>
    </article>
    <article class="student-file-note-card">
      <span>Observaciones de pago</span>
      <p>${escapeHtml(payment.observaciones || "-")}</p>
    </article>
    <article class="student-file-note-card">
      <span>Observaciones de asistencia</span>
      <p>${escapeHtml(getAttendanceNotesValue(attendanceMetaRecord, "Observaciones") || "-")}</p>
    </article>
  `;

  activeStudentFileId = studentId;
  studentFileOverlay.hidden = false;
}

function openStudentFile(studentId) {
  renderStudentFile(studentId);
}

function normalizeStudentPortalLoginIdentifier(identifier) {
  const normalized = stripDiacritics(String(identifier || ""))
    .replace(/[\u200B-\u200D\uFEFF]/g, "")
    .trim()
    .toLowerCase();

  if (!normalized) {
    return "";
  }

  const compact = normalized.replace(/\s+/g, "");
  const numeric = compact.replace(/\D/g, "");
  return numeric.length >= 7 ? numeric : compact;
}

function normalizeStudentPortalLoginPassword(password) {
  return String(password || "").replace(/[\u200B-\u200D\uFEFF]/g, "").trim();
}

function studentPortalLoginIdentifiersMatch(inputIdentifier, candidateIdentifier) {
  if (!inputIdentifier || !candidateIdentifier) {
    return false;
  }

  if (inputIdentifier === candidateIdentifier) {
    return true;
  }

  const inputDigits = String(inputIdentifier).replace(/\D/g, "");
  const candidateDigits = String(candidateIdentifier).replace(/\D/g, "");
  if (inputDigits.length >= 10 && candidateDigits.length >= 10) {
    return inputDigits.slice(-10) === candidateDigits.slice(-10);
  }

  return false;
}

// ===== Blindaje Etapa 1 (CEO, 04/dic/2026): contraseñas cifradas =====
// Las contraseñas ya no se comparan en el navegador: se le pregunta a la base
// (funciones venezia_verify_*) y solo responde sí/no. Si la base aún no tiene
// esas funciones (antes de correr el SQL de la Etapa 1), se usa la forma
// anterior para no dejar a nadie fuera durante la transición.
function isMissingSupabaseRpcError(error) {
  const text = `${__veneziaGet(error, "code") || ""} ${__veneziaGet(error, "message") || ""}`;
  return /PGRST202|42883|Could not find the function|function .* does not exist/i.test(text);
}

async function callVeneziaSecurityRpc(name, params) {
  const client = __veneziaGet(typeof window !== "undefined" ? window.VeneziaSupabase : null, "client");
  if (!client || typeof client.rpc !== "function") {
    return { unavailable: true };
  }
  try {
    const { data, error } = await client.rpc(name, params);
    if (error) {
      return isMissingSupabaseRpcError(error) ? { unavailable: true } : { error };
    }
    return { data: data || {} };
  } catch (error) {
    return { error };
  }
}

const STORED_PASSWORD_PLACEHOLDER_PATTERN = /^\s*$/;

function hasReadablePortalPassword(value) {
  return !STORED_PASSWORD_PLACEHOLDER_PATTERN.test(String(value || ""));
}

function getStudentPortalLoginCandidates(identifier) {
  const normalizedIdentifier = normalizeStudentPortalLoginIdentifier(identifier);
  if (!normalizedIdentifier) {
    return [];
  }
  return students.filter((student) => {
    if (isStudentDeleted(student)) {
      return false;
    }
    const portalUser = normalizeStudentPortalLoginIdentifier(student.portalUser || "");
    const portalPhone = normalizeStudentPortalLoginIdentifier(student.telefono || "");
    return (
      studentPortalLoginIdentifiersMatch(normalizedIdentifier, portalUser) ||
      studentPortalLoginIdentifiersMatch(normalizedIdentifier, portalPhone)
    );
  });
}

// Contraseña inicial de Mi Venezia: "Venezia" + año de nacimiento.
function getStudentInitialPortalPassword(student) {
  const birthDate = String(__veneziaGet(student, "fechaNacimiento") || "").trim();
  return birthDate && getBirthYear(birthDate) ? buildStudentPortalPassword(birthDate) : "";
}

function getStudentFileCopyablePassword(student) {
  if (!student) {
    return "";
  }
  return hasReadablePortalPassword(student.portalPassword) ? student.portalPassword : getStudentInitialPortalPassword(student);
}

// Dirección/asesora restablece la contraseña de Mi Venezia a la inicial
// (por si la alumna la cambió y la olvidó). La base la guarda cifrada.
async function resetStudentPortalPasswordToInitial(studentId, button) {
  const student = getStudentById(studentId);
  const initialPassword = getStudentInitialPortalPassword(student);
  if (!student || !initialPassword) {
    return;
  }
  const confirmed = window.confirm(
    `¿Restablecer la contraseña de Mi Venezia de ${student.nombre || "esta alumna"} a la inicial (${initialPassword})?\n\nSi la alumna la había cambiado, la anterior dejará de funcionar.`
  );
  if (!confirmed) {
    return;
  }
  if (button) {
    button.disabled = true;
    button.textContent = "Restableciendo…";
  }
  const studentSaveResult = await saveStudentRecord({ ...student, portalPassword: initialPassword });
  const existingAccessRecord = studentAccessRecords.find((record) => record.studentId === student.id);
  if (studentSaveResult.synced && existingAccessRecord) {
    await saveStudentPortalAccessRecord({
      ...existingAccessRecord,
      telefono: normalizePhone(student.telefono),
      password: initialPassword,
      updatedAt: new Date().toISOString(),
    });
  }
  if (button) {
    button.disabled = false;
    button.textContent = studentSaveResult.synced ? "Restablecida ✓" : "No se pudo restablecer";
  }
}

// Devuelve { student } | { locked: true } | { student: null }
async function findStudentPortalLoginSecure(identifier, password, debugContext = null) {
  const candidates = getStudentPortalLoginCandidates(identifier);
  if (debugContext) {
    debugContext.totalStudents = students.length;
    debugContext.reviewedStudents = students.length;
    debugContext.identifierMatches = candidates.length;
  }
  const normalizedPassword = normalizeStudentPortalLoginPassword(password);
  if (!candidates.length || !normalizedPassword) {
    return { student: null };
  }
  const result = await callVeneziaSecurityRpc("venezia_verify_student_login", {
    p_identifier: String(identifier || ""),
    p_student_ids: candidates.map((student) => String(student.id)),
    p_password: normalizedPassword,
  });
  if (result.unavailable) {
    return { student: getStudentPortalLoginMatch(identifier, password, debugContext) };
  }
  if (result.error) {
    throw result.error;
  }
  if (result.data.reason === "locked") {
    return { student: null, locked: true };
  }
  const matchedIds = new Set((result.data.student_ids || []).map(String));
  return { student: candidates.find((student) => matchedIds.has(String(student.id))) || null };
}

function getStudentPortalLoginMatch(identifier, password, debugContext = null) {
  const normalizedIdentifier = normalizeStudentPortalLoginIdentifier(identifier);
  const normalizedPassword = normalizeStudentPortalLoginPassword(password);
  if (debugContext) {
    debugContext.normalizedIdentifier = normalizedIdentifier;
    debugContext.passwordLength = normalizedPassword.length;
    debugContext.totalStudents = students.length;
    debugContext.reviewedStudents = 0;
    debugContext.identifierMatches = 0;
    debugContext.matchFound = false;
    debugContext.matchedStudentId = "";
    debugContext.matchedStudentName = "";
  }
  if (!normalizedIdentifier || !normalizedPassword) {
    return null;
  }

  return students.find((student) => {
    if (isStudentDeleted(student)) {
      return false;
    }
    if (debugContext) {
      debugContext.reviewedStudents += 1;
    }
    const portalUser = normalizeStudentPortalLoginIdentifier(student.portalUser || "");
    const portalPhone = normalizeStudentPortalLoginIdentifier(student.telefono || "");
    const hasMatchingIdentifier =
      studentPortalLoginIdentifiersMatch(normalizedIdentifier, portalUser) ||
      studentPortalLoginIdentifiersMatch(normalizedIdentifier, portalPhone);
    if (hasMatchingIdentifier && debugContext) {
      debugContext.identifierMatches += 1;
    }
    const hasMatchingPassword = normalizeStudentPortalLoginPassword(student.portalPassword || "") === normalizedPassword;
    const isMatch = hasMatchingIdentifier && hasMatchingPassword;
    if (isMatch && debugContext) {
      debugContext.matchFound = true;
      debugContext.matchedStudentId = student.id || "";
      debugContext.matchedStudentName = student.nombre || student.fullName || "";
    }

    return isMatch;
  }) || null;
}

function getStudentPaymentEntries(student) {
  return paymentRecords
    .filter((record) => record.studentId === student.id)
    .map((record) => {
      const statuses = [
        record.certificadoP1,
        record.certificadoP2,
        record.mensualidad1,
        record.mensualidad2,
        record.mensualidad3,
        record.mensualidad4,
        record.mensualidad5,
        record.mensualidad6,
      ].filter((value) => value && value !== "No aplica");
      const hasPending = statuses.some((value) => value === "Pendiente" || value === "Parcial");
      return {
        id: record.id,
        fecha: getBalancePaymentDate(record) || "-",
        concepto: record.mesPago ? `Pago ${record.mesPago}` : "Pago registrado",
        monto: parsePaymentAmount(record.cantidadPagada),
        estatus: hasPending ? "Con pendientes" : statuses.length > 0 ? "Al corriente" : "Sin detalle",
        metodoPago: record.metodoPago || "-",
      };
    })
    .sort((a, b) => String(b.fecha).localeCompare(String(a.fecha)));
}

function countStudentRegisteredPayments(student) {
  const payment = getPaymentRecord(student.id);
  return [
    payment.certificadoP1,
    payment.certificadoP2,
    payment.mensualidad1,
    payment.mensualidad2,
    payment.mensualidad3,
    payment.mensualidad4,
    payment.mensualidad5,
    payment.mensualidad6,
  ].filter((value) => value === "Pagado" || value === "Parcial").length;
}

function getStudentPortalWhatsappUrl(student) {
  const branchLabel = __veneziaGet(student, "sucursal") ? ` de ${student.sucursal}` : "";
  const scheduleType = classifyAltaScheduleType(student);
  const resolvedDirectorContact = resolveDirectorContactByBranchAndSchedule(__veneziaGet(student, "sucursal"), scheduleType);
  const message = `Hola, soy ${__veneziaGet(student, "nombre") || "estudiante"} y necesito apoyo con mi cuenta de Mi Venezia${branchLabel}.`;

  if (resolvedDirectorContact.phone) {
    return buildWhatsAppUrlWithMessage(resolvedDirectorContact.phone, message);
  }

  return buildWhatsAppUrlWithMessage(WEB_DEFAULT_WHATSAPP_NUMBER, message);
}

function getStudentDirectorWhatsappUrl(student) {
  return getStudentPortalWhatsappUrl(student);
}

function isStudentPaymentPendingStatus(value) {
  return value === "Pendiente" || value === "Parcial";
}

function getMiVeneziaPaymentOverview(
  student,
  payment,
  paymentEntries,
  latestPayment = {},
  sessions = getStudentPortalSessionDates(student)
) {
  const references = STUDENT_PAYMENT_REFERENCE_RULES
    .filter((rule) => isPaymentReferenceRuleApplicableForStudent(rule, student))
    .map((rule) => {
      const reference = buildStudentPaymentReferenceEntry(rule, student, sessions);
      return {
        field: rule.field,
        shortLabel: getPaymentReferenceShortLabel(rule) || String(rule.label || "").trim().toUpperCase(),
        date: __veneziaGet(reference, "value") || "-",
        status: normalizePaymentStatusForCourseRule(__veneziaGet(payment, rule.field), rule, student),
      };
    });

  const pendingReferences = references.filter((entry) => isStudentPaymentPendingStatus(entry.status));
  const unresolvedReferences = references.filter((entry) => entry.status !== "Pagado" && entry.status !== "No aplica");
  const upcomingReference = pendingReferences[0] || unresolvedReferences[0] || null;
  const monthlyReferences = references.filter((entry) => entry.field.startsWith("mensualidad"));
  const monthlyCompleted = monthlyReferences.filter((entry) => entry.status === "Pagado" || entry.status === "Parcial").length;
  const numericPendingCount = Number.parseInt(String(__veneziaGet(payment, "pagosPendientes") || "").trim(), 10);
  const pendingCount = Number.isFinite(numericPendingCount) ? numericPendingCount : pendingReferences.length;
  const registeredReferenceCount = references.filter((entry) => entry.status).length;
  const hasRegisteredPayments = paymentEntries.length > 0 || registeredReferenceCount > 0;

  let statusLabel = "Por confirmar";
  let statusTone = "gold";

  if (pendingReferences.length > 0 || pendingCount > 0) {
    const visiblePendingCount = pendingCount || pendingReferences.length;
    statusLabel = visiblePendingCount === 1 ? "1 pendiente" : `${visiblePendingCount} pendientes`;
    statusTone = "red";
  } else if (hasRegisteredPayments) {
    statusLabel = "Al corriente";
    statusTone = "green";
  } else if (upcomingReference) {
    statusLabel = "Programado";
    statusTone = "blue";
  }

  return {
    references,
    pendingReferences,
    upcomingReference,
    statusLabel,
    statusTone,
    mensualidadPactada: __veneziaGet(payment, "mensualidadPactada") || __veneziaGet(student, "mensualidad") || __veneziaGet(student, "colegiatura") || "-",
    metodoPago: __veneziaGet(payment, "metodoPago") || __veneziaGet(latestPayment, "metodoPago") || __veneziaGet(student, "metodoPago") || "-",
    observaciones: __veneziaGet(payment, "observaciones") || __veneziaGet(latestPayment, "observaciones") || "-",
    pendingSummary: String(__veneziaGet(payment, "pagosPendientes") || "").trim() || String(pendingCount || 0),
    monthlyProgress: `${monthlyCompleted} de ${monthlyReferences.length || 0}`,
    certificateOneStatus: String(__veneziaGet(payment, "certificadoP1") || "").trim() || "-",
    certificateTwoStatus: String(__veneziaGet(payment, "certificadoP2") || "").trim() || "-",
    nextPaymentText: upcomingReference
      ? `${upcomingReference.shortLabel} · ${upcomingReference.date}`
      : hasRegisteredPayments
        ? "Sin pendiente visible"
        : "Por confirmar",
  };
}

function getMiVeneziaAttendanceOverview(student, attendanceHistory, attendanceCalendar) {
  const faltas = attendanceHistory.filter((record) => record.estado === "Falta").length;
  const permisos = attendanceHistory.filter((record) => record.estado === "Permiso").length;
  const recuperaciones = attendanceHistory.filter((record) => record.estado === "Recuperación").length;
  const asistencias = attendanceHistory.filter((record) => record.estado === "Asistencia").length;
  const totalClases = attendanceCalendar.length || getStudentExpectedSessionCount(student);
  const clasesRegistradas = attendanceCalendar.filter((entry) => entry.record).length;
  const clasesTomadas = asistencias + recuperaciones;
  const clasesPendientes = Math.max(totalClases - clasesRegistradas, 0);
  const completionRate = totalClases > 0 ? Math.round((clasesTomadas / totalClases) * 100) : 0;
  const today = formatDateForInput(new Date());
  const latestRegistered = attendanceCalendar.filter((entry) => entry.record).slice(-1)[0] || null;
  const nextClass =
    attendanceCalendar.find((entry) => !entry.record && entry.date >= today) ||
    attendanceCalendar.find((entry) => !entry.record) ||
    null;

  let messageTitle = "Tu curso acaba de comenzar";
  let messageCopy = "Tus clases, pagos y documentos aparecerán aquí conforme avances.";
  let toneClass = "is-neutral";

  if (faltas > 0) {
    messageTitle = "Te faltan clases por recuperar";
    messageCopy = `Tienes ${faltas} falta${faltas === 1 ? "" : "s"} registrada${faltas === 1 ? "" : "s"}. Mantente al tanto de tus próximas clases.`;
    toneClass = "is-warm";
  } else if (completionRate >= 80) {
    messageTitle = "¡Vas muy bien!";
    messageCopy = `Has completado ${clasesTomadas} de ${totalClases} clases y mantienes un buen ritmo en tu curso.`;
    toneClass = "is-good";
  } else if (completionRate >= 45) {
    messageTitle = "Vas al corriente";
    messageCopy = `Llevas ${clasesTomadas} clases tomadas y tu avance sigue en buena ruta.`;
    toneClass = "is-good";
  } else if (clasesTomadas > 0 || permisos > 0) {
    messageTitle = "Estás avanzando bien";
    messageCopy = "Mantente al tanto de tu calendario para cuidar tu progreso y evitar pendientes.";
    toneClass = "is-neutral";
  }

  return {
    asistencias,
    faltas,
    permisos,
    recuperaciones,
    totalClases,
    clasesRegistradas,
    clasesTomadas,
    clasesPendientes,
    completionRate,
    latestRegistered,
    nextClass,
    messageTitle,
    messageCopy,
    toneClass,
  };
}

function getMiVeneziaDocumentsOverview(student) {
  const reglamento = getStudentReglamentoStatus(student);
  const contrato = getStudentContratoStatus(student);
  const pendingCount = [!reglamento.confirmado, !contrato.confirmado].filter(Boolean).length;

  let summaryLabel = "Todo confirmado";
  if (pendingCount === 2) {
    summaryLabel = "2 pendientes";
  } else if (pendingCount === 1) {
    summaryLabel = "1 pendiente";
  }

  return {
    reglamento,
    contrato,
    pendingCount,
    summaryLabel,
  };
}

function getMiVeneziaNextAction(student, context) {
  const { documents, payments, attendance } = context;

  if (!documents.reglamento.confirmado) {
    return {
      eyebrow: "Documentos",
      badge: "REG pendiente",
      title: "Tu siguiente paso: confirmar reglamento",
      copy: "Lee y confirma el reglamento interno para mantener tu expediente administrativo al corriente.",
      meta: "Una vez confirmado, quedará visible en tu portal.",
      toneClass: "is-gold",
    };
  }

  if (!documents.contrato.confirmado) {
    return {
      eyebrow: "Documentos",
      badge: "CONT pendiente",
      title: "Tu siguiente paso: confirmar contrato",
      copy: "Revisa y confirma tu contrato de inscripción para completar tu documentación oficial.",
      meta: "Si necesitas apoyo, puedes contactar al equipo desde este portal.",
      toneClass: "is-gold",
    };
  }

  if (payments.pendingReferences.length > 0) {
    const nextPending = payments.pendingReferences[0];
    return {
      eyebrow: "Pagos",
      badge: nextPending.shortLabel,
      title: `Tu siguiente paso: pagar ${nextPending.shortLabel}`,
      copy: `Tu referencia ${nextPending.shortLabel} aparece con estatus pendiente y está programada para ${nextPending.date}.`,
      meta: "Mantener tus pagos al día te ayuda a seguir al corriente en tu proceso.",
      toneClass: "is-rose",
    };
  }

  if (attendance.nextClass) {
    return {
      eyebrow: "Asistencia",
      badge: attendance.nextClass.classLabel,
      title: "Tu siguiente paso: asistir a tu próxima clase",
      copy: `Tu siguiente sesión programada es el ${formatDisplayDate(attendance.nextClass.date) || attendance.nextClass.date}.`,
      meta: `${__veneziaGet(student, "horario") || "-"} · ${__veneziaGet(student, "sucursal") || "-"}`,
      toneClass: "is-blue",
    };
  }

  return {
    eyebrow: "Estado",
    badge: "Al corriente",
    title: "Vas muy bien en Mi Venezia",
    copy: "Tu información principal está ordenada y tu portal muestra un avance saludable en tu proceso académico.",
    meta: "Sigue consultando tu calendario para anticipar clases y fechas de pago.",
    toneClass: "is-green",
  };
}

function renderMiVeneziaActionCard(container, action) {
  if (!container) {
    return;
  }

  container.className = `mi-venezia-action-card ${__veneziaGet(action, "toneClass") || ""}`.trim();
  container.innerHTML = `
    <span class="mi-venezia-action-eyebrow">${escapeHtml(__veneziaGet(action, "eyebrow") || "Acción")}</span>
    <div class="mi-venezia-action-body">
      <span class="mi-venezia-action-badge">${escapeHtml(__veneziaGet(action, "badge") || "-")}</span>
      <strong class="mi-venezia-action-title">${escapeHtml(__veneziaGet(action, "title") || "Sin acción disponible")}</strong>
      <p class="mi-venezia-action-copy">${escapeHtml(__veneziaGet(action, "copy") || "Tu próxima acción aparecerá aquí.")}</p>
      <small class="mi-venezia-action-meta">${escapeHtml(__veneziaGet(action, "meta") || "")}</small>
    </div>
  `;
}

function renderMiVeneziaUpcomingSummary(container, items = []) {
  if (!container) {
    return;
  }

  container.innerHTML = items
    .map(
      (item) => `
        <article class="mi-venezia-upcoming-item">
          <span class="mi-venezia-upcoming-label">${escapeHtml(item.label || "-")}</span>
          <strong class="mi-venezia-upcoming-value">${escapeHtml(item.value || "-")}</strong>
          <small class="mi-venezia-upcoming-meta">${escapeHtml(item.meta || "")}</small>
        </article>
      `
    )
    .join("");
}

function renderMiVeneziaDocumentsSummary(container, documents) {
  if (!container) {
    return;
  }

  const buildCard = (code, title, confirmed) => `
    <article class="mi-venezia-document-mini-card ${confirmed ? "is-confirmed" : "is-pending"}">
      <span class="mi-venezia-document-mini-code">${escapeHtml(code)}</span>
      <strong>${escapeHtml(title)}</strong>
      <small>${confirmed ? "Confirmado" : "Pendiente"}</small>
    </article>
  `;

  container.innerHTML = `
    <article class="mi-venezia-document-mini-card mi-venezia-document-mini-card-wide ${documents.pendingCount === 0 ? "is-confirmed" : "is-pending"}">
      <span class="mi-venezia-document-mini-code">Estado</span>
      <strong>${escapeHtml(documents.summaryLabel)}</strong>
      <small>${documents.pendingCount === 0 ? "Tu expediente digital está en orden." : "Revisa y confirma tus documentos oficiales."}</small>
    </article>
    ${buildCard("REG", "Reglamento", documents.reglamento.confirmado)}
    ${buildCard("CONT", "Contrato", documents.contrato.confirmado)}
  `;
}

function getMiVeneziaSafeText(value, fallback = "Sin información disponible por ahora.") {
  const normalized = String(__veneziaCoalesce(value, "")).trim();
  return normalized || fallback;
}

const COMMON_FEMALE_PORTAL_THEME_NAMES = [
  "maria",
  "guadalupe",
  "laura",
  "ana",
  "sofia",
  "fernanda",
  "karla",
  "diana",
  "paola",
  "alejandra",
  "valeria",
  "ximena",
  "isabel",
  "jessica",
  "monica",
  "adriana",
  "yuritsi",
  "ysela",
  "isela",
];

const COMMON_MALE_PORTAL_THEME_NAMES = [
  "jose",
  "juan",
  "carlos",
  "luis",
  "miguel",
  "ismael",
  "moises",
  "diego",
  "alejandro",
  "fernando",
  "eduardo",
  "daniel",
  "antonio",
  "manuel",
  "javier",
];

const PORTAL_THEME_CLASSNAMES = {
  purple: "theme-purple",
  gold: "theme-gold",
  neutral: "theme-neutral",
};

const PORTAL_THEME_AVATAR_SOURCES = {
  purple: {
    primary: "images/avatar-student-female.png",
    fallback: "",
  },
  gold: {
    primary: "images/avatar-student-male.png",
    fallback: "",
  },
  neutral: {
    primary: "",
    fallback: "",
  },
};

function normalizePortalThemeName(value) {
  return stripDiacritics(value)
    .toLowerCase()
    .replace(/[^a-z\s]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function getFirstNormalizedNameToken(fullName) {
  return normalizePortalThemeName(fullName).split(" ").find(Boolean) || "";
}

function getSuggestedPortalThemeFromName(fullName) {
  const firstName = getFirstNormalizedNameToken(fullName);

  if (COMMON_FEMALE_PORTAL_THEME_NAMES.includes(firstName)) {
    return "purple";
  }

  if (COMMON_MALE_PORTAL_THEME_NAMES.includes(firstName)) {
    return "gold";
  }

  return "neutral";
}

function toStudentPortalNameCase(value) {
  const normalized = String(__veneziaCoalesce(value, "")).trim().replace(/\s+/g, " ");
  if (!normalized) {
    return "";
  }

  return normalized
    .split(" ")
    .map((part) => {
      const token = String(part || "").trim();
      if (!token) {
        return "";
      }
      return token.charAt(0).toUpperCase() + token.slice(1).toLowerCase();
    })
    .filter(Boolean)
    .join(" ");
}

function getStudentPortalAvatarFallback(fullName) {
  const formattedName = toStudentPortalNameCase(fullName);
  if (!formattedName) {
    return "V";
  }

  const initials = formattedName
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part.charAt(0).toUpperCase())
    .join("");

  return initials || "V";
}

function getStudentAvatarDisplay(student) {
  const fullName = typeof student === "string" ? student : __veneziaGet(student, "nombre") || "";
  const themeKey = getSuggestedPortalThemeFromName(fullName);
  const source = PORTAL_THEME_AVATAR_SOURCES[themeKey] || PORTAL_THEME_AVATAR_SOURCES.neutral;

  return {
    themeKey,
    src: source.primary || "",
    fallbackSrc: source.fallback || "",
    fallbackText: getStudentPortalAvatarFallback(fullName),
  };
}

function applyStudentAvatarDisplay(imageElement, fallbackElement, display) {
  if (fallbackElement) {
    fallbackElement.textContent = __veneziaGet(display, "fallbackText") || "V";
  }

  if (!imageElement) {
    return;
  }

  const nextSrc = __veneziaGet(display, "src") || "";
  const nextFallbackSrc = __veneziaGet(display, "fallbackSrc") || "";

  if (!nextSrc) {
    imageElement.hidden = true;
    imageElement.classList.remove("is-ready");
    imageElement.removeAttribute("src");
    imageElement.dataset.currentSrc = "";
    imageElement.dataset.fallbackSrc = "";
    return;
  }

  if (imageElement.dataset.currentSrc === nextSrc) {
    imageElement.dataset.fallbackSrc = nextFallbackSrc;
    return;
  }

  imageElement.hidden = true;
  imageElement.classList.remove("is-ready");
  imageElement.dataset.currentSrc = nextSrc;
  imageElement.dataset.fallbackSrc = nextFallbackSrc;
  imageElement.src = nextSrc;
}

function getPortalThemeBadgeTone(themeKey) {
  return themeKey === "purple" ? "is-purple" : "is-gold";
}

function applyMiVeneziaPortalTheme(fullName) {
  const themeKey = getSuggestedPortalThemeFromName(fullName);
  const themeClassName = PORTAL_THEME_CLASSNAMES[themeKey] || PORTAL_THEME_CLASSNAMES.neutral;

  if (miVeneziaShell) {
    miVeneziaShell.classList.remove("theme-purple", "theme-gold", "theme-neutral");
    miVeneziaShell.classList.add(themeClassName);
    miVeneziaShell.dataset.portalTheme = themeKey;
  }

  if (themeKey) {
    document.body.dataset.studentPortalTheme = themeKey;
  } else {
    delete document.body.dataset.studentPortalTheme;
  }

  if (miVeneziaViewLabel) {
    miVeneziaViewLabel.className = `student-badge ${getPortalThemeBadgeTone(themeKey)}`.trim();
  }

  if (miVeneziaPortalBadge) {
    miVeneziaPortalBadge.className = `student-badge ${getPortalThemeBadgeTone(themeKey)}`.trim();
  }

  return {
    key: themeKey,
    className: themeClassName,
  };
}

function getMiVeneziaViewLabel(view) {
  return {
    dashboard: "Inicio",
    profile: "Perfil",
    payments: "Pagos",
    classes: "Clases",
    attendance: "Asistencias",
    documents: "Documentos",
    notices: "Avisos",
    certification: "Certificación",
    support: "Soporte",
  }[view] || "Inicio";
}

function getMiVeneziaStudentStatusSummary(student, context) {
  const { documents, payments, attendance } = context;

  if (documents.pendingCount > 0) {
    return {
      label: "Documentación pendiente",
      tone: "is-gold",
      detail: documents.pendingCount === 1
        ? "Tienes 1 documento pendiente por confirmar."
        : `Tienes ${documents.pendingCount} documentos pendientes por confirmar.`,
    };
  }

  if (payments.pendingReferences.length > 0 || Number.parseInt(payments.pendingSummary, 10) > 0) {
    return {
      label: "Pago pendiente",
      tone: "is-red",
      detail: `Revisa tu siguiente referencia: ${payments.nextPaymentText}.`,
    };
  }

  if (attendance.clasesTomadas > 0) {
    return {
      label: "En progreso",
      tone: "is-blue",
      detail: `Has completado ${attendance.clasesTomadas} de ${attendance.totalClases} clases.`,
    };
  }

  return {
    label: "Estudiante activo",
    tone: "is-green",
    detail: "Tu portal está listo y seguirá actualizándose conforme avances.",
  };
}

function getMiVeneziaAchievements(context) {
  const { documents, payments, attendance } = context;
  const achievements = [];

  if (attendance.clasesTomadas >= 1) {
    achievements.push({
      title: "Primera clase tomada",
      detail: "Ya comenzaste tu recorrido académico.",
      tone: "is-blue",
    });
  }

  if (payments.statusLabel === "Al corriente") {
    achievements.push({
      title: "Pago al corriente",
      detail: "Tu registro de pagos aparece al día.",
      tone: "is-green",
    });
  }

  if (documents.pendingCount === 0) {
    achievements.push({
      title: "Documentos completos",
      detail: "Tu expediente digital está confirmado.",
      tone: "is-gold",
    });
  }

  if (attendance.asistencias + attendance.recuperaciones >= 4) {
    achievements.push({
      title: "4 asistencias completadas",
      detail: "Tu constancia ya refleja continuidad.",
      tone: "is-purple",
    });
  }

  if (attendance.completionRate >= 50) {
    achievements.push({
      title: "50% de avance",
      detail: "Ya recorriste una parte importante de tu curso.",
      tone: "is-gold",
    });
  }

  return achievements;
}

function getMiVeneziaNoticeItems(student, context) {
  const { documents, payments, attendance } = context;
  const notices = [];

  if (documents.pendingCount > 0) {
    notices.push({
      title: "Documentación pendiente",
      copy: documents.pendingCount === 1
        ? "Confirma tu documento pendiente para mantener tu portal al día."
        : "Confirma tus documentos pendientes para mantener tu portal al día.",
      tone: "is-gold",
    });
  }

  if (payments.pendingReferences.length > 0) {
    notices.push({
      title: "Próximo pago por revisar",
      copy: `Tu siguiente referencia es ${payments.nextPaymentText}.`,
      tone: "is-red",
    });
  }

  if (attendance.nextClass) {
    notices.push({
      title: "Próxima clase programada",
      copy: `${attendance.nextClass.classLabel} · ${formatDisplayDate(attendance.nextClass.date) || attendance.nextClass.date} · ${getMiVeneziaSafeText(__veneziaGet(student, "horario"), "Horario por confirmar")}`,
      tone: "is-blue",
    });
  }

  return notices.slice(0, 3);
}

function renderMiVeneziaStatusCard(container, summary) {
  if (!container) {
    return;
  }

  container.innerHTML = `
    <div class="student-status-card">
      <span class="student-badge ${escapeHtml(__veneziaGet(summary, "tone") || "is-neutral")}">${escapeHtml(__veneziaGet(summary, "label") || "Estudiante activo")}</span>
      <p class="student-card-meta">${escapeHtml(__veneziaGet(summary, "detail") || "Tu portal está listo.")}</p>
    </div>
  `;
}

function renderMiVeneziaAchievements(container, achievements = []) {
  if (!container) {
    return;
  }

  if (achievements.length === 0) {
    container.innerHTML = `
      <article class="student-achievement is-neutral">
        <strong>Tu actividad aparecerá aquí</strong>
        <p>Conforme avances en tu portal, verás logros calculados con tu información actual.</p>
      </article>
    `;
    return;
  }

  container.innerHTML = achievements
    .map(
      (achievement) => `
        <article class="student-achievement ${escapeHtml(achievement.tone || "is-neutral")}">
          <strong>${escapeHtml(achievement.title || "Logro")}</strong>
          <p>${escapeHtml(achievement.detail || "Tu avance se reflejará aquí.")}</p>
        </article>
      `
    )
    .join("");
}

function renderMiVeneziaNotices(container, notices = [], emptyMessage = "No tienes avisos pendientes por ahora.") {
  if (!container) {
    return;
  }

  if (notices.length === 0) {
    container.innerHTML = `<p class="student-empty-copy">${escapeHtml(emptyMessage)}</p>`;
    return;
  }

  container.innerHTML = notices
    .map(
      (notice) => `
        <article class="student-notice ${escapeHtml(notice.tone || "is-neutral")}">
          <strong>${escapeHtml(notice.title || "Aviso")}</strong>
          <p>${escapeHtml(notice.copy || "Estamos preparando esta información.")}</p>
        </article>
      `
    )
    .join("");
}

function getMiVeneziaAttendanceWeekGroups(attendanceCalendar = []) {
  const groups = [];
  const groupsByWeek = new Map();

  attendanceCalendar.forEach((entry, index) => {
    const weekNumber = entry.weekNumber || index + 1;
    if (!groupsByWeek.has(weekNumber)) {
      const group = {
        weekNumber,
        label: `Semana ${weekNumber}`,
        entries: [],
      };
      groupsByWeek.set(weekNumber, group);
      groups.push(group);
    }
    groupsByWeek.get(weekNumber).entries.push(entry);
  });

  return groups;
}

function renderMiVeneziaClasses(container, student, attendanceCalendar = [], attendanceOverview = {}) {
  if (!container) {
    return;
  }

  if (attendanceCalendar.length === 0) {
    container.innerHTML = `<p class="student-empty-copy">Tu calendario se actualizará pronto.</p>`;
    return;
  }

  const nextClassId = __veneziaGet(attendanceOverview.nextClass, "date") || "";

  if (isWeekdayStudent(student)) {
    container.innerHTML = getMiVeneziaAttendanceWeekGroups(attendanceCalendar)
      .map(
        (group) => `
          <section class="student-week-group">
            <header class="student-week-group-header">
              <span class="student-class-label">${escapeHtml(group.label)}</span>
              <strong>${escapeHtml(`${group.entries.length} clase${group.entries.length === 1 ? "" : "s"}`)}</strong>
            </header>
            <div class="student-week-group-list">
              ${group.entries
                .map((entry) => {
                  const isNext = entry.date === nextClassId && entry.resultLabel === "Pendiente";
                  return `
                    <article class="student-class-item ${isNext ? "is-next" : ""}">
                      <div>
                        <span class="student-class-label">${escapeHtml(group.label)}</span>
                        <strong>${escapeHtml(entry.weekdayLabel || entry.classLabel || "Clase")}</strong>
                        <p>${escapeHtml(formatDisplayDate(entry.date) || entry.date || "Por confirmar")} · ${escapeHtml(getMiVeneziaSafeText(__veneziaGet(student, "horario"), "Horario por confirmar"))}</p>
                      </div>
                      <span class="student-badge ${entry.resultLabel === "Pendiente" ? "is-neutral" : "is-blue"}">${escapeHtml(entry.resultLabel || "Pendiente")}</span>
                    </article>
                  `;
                })
                .join("")}
            </div>
          </section>
        `
      )
      .join("");
    return;
  }

  container.innerHTML = attendanceCalendar
    .map((entry) => {
      const isNext = entry.date === nextClassId && entry.resultLabel === "Pendiente";
      return `
        <article class="student-class-item ${isNext ? "is-next" : ""}">
          <div>
            <span class="student-class-label">${escapeHtml(entry.classLabel || "Clase")}</span>
            <strong>${escapeHtml(formatDisplayDate(entry.date) || entry.date || "Por confirmar")}</strong>
            <p>${escapeHtml(getMiVeneziaSafeText(__veneziaGet(student, "curso"), "Curso por confirmar"))} · ${escapeHtml(getMiVeneziaSafeText(__veneziaGet(student, "horario"), "Horario por confirmar"))}</p>
          </div>
          <span class="student-badge ${entry.resultLabel === "Pendiente" ? "is-neutral" : "is-blue"}">${escapeHtml(entry.resultLabel || "Pendiente")}</span>
        </article>
      `;
    })
    .join("");
}

function buildMiVeneziaAttendanceTableRows(student, attendanceCalendar = [], expanded = false) {
  if (isWeekdayStudent(student)) {
    const weekGroups = getMiVeneziaAttendanceWeekGroups(attendanceCalendar);
    const visibleWeekGroups = expanded ? weekGroups : weekGroups.slice(0, 2);

    return {
      rows: visibleWeekGroups
        .map(
          (group) => `
            <tr class="mi-venezia-week-row">
              <td colspan="3">${escapeHtml(group.label)}</td>
            </tr>
            ${group.entries
              .map(
                (entry) => `
                  <tr>
                    <td>${escapeHtml(entry.weekdayLabel || entry.classLabel || "Clase")}</td>
                    <td>${escapeHtml(entry.resultLabel || "Pendiente")}</td>
                    <td>${escapeHtml(formatDisplayDate(entry.date) || entry.date || "-")}</td>
                  </tr>
                `
              )
              .join("")}
          `
        )
        .join(""),
      shouldShowToggle: weekGroups.length > 2,
    };
  }

  const visibleAttendanceEntries = expanded ? attendanceCalendar : attendanceCalendar.slice(0, 4);
  return {
    rows: visibleAttendanceEntries
      .map(
        (entry) => `
          <tr>
            <td>${escapeHtml(entry.classLabel)}</td>
            <td>${escapeHtml(entry.resultLabel)}</td>
            <td>${escapeHtml(entry.date || "-")}</td>
          </tr>
        `
      )
      .join(""),
    shouldShowToggle: attendanceCalendar.length > 4,
  };
}

function setMiVeneziaView(view) {
  const allowedViews = new Set([
    "dashboard",
    "profile",
    "payments",
    "classes",
    "attendance",
    "documents",
    "notices",
    "certification",
    "support",
  ]);

  currentMiVeneziaView = allowedViews.has(view) ? view : "dashboard";
}

function setMiVeneziaLoginSubmitState(isBusy, busyLabel = "Abriendo portal...") {
  if (!miVeneziaLoginSubmitButton) {
    return;
  }

  if (!miVeneziaLoginSubmitButton.dataset.defaultLabel) {
    miVeneziaLoginSubmitButton.dataset.defaultLabel = miVeneziaLoginSubmitButton.textContent || "Ingresar";
  }

  miVeneziaLoginSubmitButton.disabled = isBusy;
  miVeneziaLoginSubmitButton.textContent = isBusy
    ? busyLabel
    : miVeneziaLoginSubmitButton.dataset.defaultLabel || "Ingresar";
}

function isMiVeneziaLoginDebugEnabled() {
  const value = normalizePortalRouteValue(getUrlParameterValue("miVeneziaLoginDebug"));
  return value === "1" || value === "true" || value === "yes";
}

function setMiVeneziaLoginFeedback(message = "", tone = "info") {
  if (!miVeneziaLoginFeedback) {
    return;
  }

  const normalizedMessage = String(message || "").trim();
  miVeneziaLoginFeedback.hidden = !normalizedMessage;
  miVeneziaLoginFeedback.textContent = normalizedMessage;
  miVeneziaLoginFeedback.dataset.tone = tone || "info";
}

function resetMiVeneziaLoginDebug() {
  if (!miVeneziaLoginDebugPanel) {
    return;
  }

  miVeneziaLoginDebugPanel.textContent = "";
  miVeneziaLoginDebugPanel.hidden = !isMiVeneziaLoginDebugEnabled();
}

function appendMiVeneziaLoginDebug(label, detail = "") {
  if (!isMiVeneziaLoginDebugEnabled() || !miVeneziaLoginDebugPanel) {
    return;
  }

  miVeneziaLoginDebugPanel.hidden = false;
  const line = detail ? `${label}: ${detail}` : label;
  miVeneziaLoginDebugPanel.textContent = `${miVeneziaLoginDebugPanel.textContent || ""}${line}\n`;
}

function getMiVeneziaLoginFormValues() {
  const formData = new FormData(miVeneziaLoginForm);
  const login = String(formData.get("telefono") || "").trim();
  const password = normalizeStudentPortalLoginPassword(formData.get("password") || "");
  return { login, password };
}

function scheduleMiVeneziaPortalTask(callback, stepName = "una tarea del portal") {
  const runTask = () => {
    try {
      callback();
    } catch (error) {
      handleMiVeneziaPortalRenderFailure(stepName, error);
    }
  };

  if (typeof window.requestAnimationFrame === "function") {
    window.requestAnimationFrame(runTask);
    return;
  }

  window.setTimeout(runTask, 16);
}

function isMiVeneziaRenderCycleCurrent(renderId, studentId) {
  return renderId === miVeneziaRenderCycleId && String(studentId || "") === String(currentPortalStudentId || "");
}

function resolveMiVeneziaPortalValue(stepName, resolver, fallbackValue) {
  try {
    const value = resolver();
    if (value === undefined || value === null) {
      return typeof fallbackValue === "function" ? fallbackValue() : fallbackValue;
    }
    return value;
  } catch (error) {
    console.error(`[Mi Venezia] Falló ${stepName}.`, error);
    return typeof fallbackValue === "function" ? fallbackValue(error) : fallbackValue;
  }
}

function runMiVeneziaPortalRenderStep(stepName, renderStep, fallbackStep = null) {
  try {
    renderStep();
  } catch (error) {
    console.error(`[Mi Venezia] Falló el bloque ${stepName}.`, error);
    showMiVeneziaRuntimeError(`No se pudo cargar el bloque ${stepName}.`, error);
    if (typeof fallbackStep === "function") {
      try {
        fallbackStep(error);
      } catch (fallbackError) {
        handleMiVeneziaPortalRenderFailure(`respaldo de ${stepName}`, fallbackError);
      }
    }
  }
}

function createMiVeneziaLoadingTableRow(colspan, message) {
  return `
    <tr>
      <td colspan="${colspan}">${escapeHtml(message)}</td>
    </tr>
  `;
}

function buildMiVeneziaFallbackPaymentOverview(student, payment, paymentEntries = []) {
  const latestEntry = paymentEntries[0] || null;

  return {
    references: [],
    pendingReferences: [],
    upcomingReference: null,
    statusLabel: latestEntry ? "Información disponible" : "Por confirmar",
    statusTone: latestEntry ? "blue" : "gold",
    mensualidadPactada: __veneziaGet(payment, "mensualidadPactada") || __veneziaGet(student, "mensualidad") || __veneziaGet(student, "colegiatura") || "-",
    metodoPago: __veneziaGet(payment, "metodoPago") || __veneziaGet(latestEntry, "metodoPago") || "-",
    observaciones: __veneziaGet(payment, "observaciones") || "-",
    pendingSummary: String(__veneziaGet(payment, "pagosPendientes") || "").trim() || "0",
    monthlyProgress: paymentEntries.length > 0 ? `${paymentEntries.length} registro${paymentEntries.length === 1 ? "" : "s"}` : "Sin detalle",
    certificateOneStatus: String(__veneziaGet(payment, "certificadoP1") || "").trim() || "-",
    certificateTwoStatus: String(__veneziaGet(payment, "certificadoP2") || "").trim() || "-",
    nextPaymentText: __veneziaGet(latestEntry, "fecha") ? `Último registro · ${latestEntry.fecha}` : "Por confirmar",
  };
}

function buildMiVeneziaFallbackAttendanceOverview(student, attendanceHistory = [], attendanceCalendar = []) {
  const faltas = attendanceHistory.filter((record) => record.estado === "Falta").length;
  const permisos = attendanceHistory.filter((record) => record.estado === "Permiso").length;
  const recuperaciones = attendanceHistory.filter((record) => record.estado === "Recuperación").length;
  const asistencias = attendanceHistory.filter((record) => record.estado === "Asistencia").length;
  const totalClases = attendanceCalendar.length || getStudentExpectedSessionCount(student);
  const clasesTomadas = asistencias + recuperaciones;
  const completionRate = totalClases > 0 ? Math.round((clasesTomadas / totalClases) * 100) : 0;

  return {
    asistencias,
    faltas,
    permisos,
    recuperaciones,
    totalClases,
    clasesRegistradas: attendanceHistory.length,
    clasesTomadas,
    clasesPendientes: Math.max(totalClases - attendanceHistory.length, 0),
    completionRate,
    latestRegistered: null,
    nextClass: null,
    messageTitle: "Estamos preparando tu progreso",
    messageCopy: "Tu asistencia y calendario aparecerán aquí conforme terminemos de cargar tu información.",
    toneClass: "is-neutral",
  };
}

function buildMiVeneziaFallbackDocumentsOverview(student) {
  const reglamento = resolveMiVeneziaPortalValue(
    "estado de reglamento",
    () => getStudentReglamentoStatus(student),
    { confirmado: false, fechaConfirmacion: "" }
  );
  const contrato = resolveMiVeneziaPortalValue(
    "estado de contrato",
    () => getStudentContratoStatus(student),
    { confirmado: false, fechaConfirmacion: "" }
  );
  const pendingCount = [!reglamento.confirmado, !contrato.confirmado].filter(Boolean).length;

  return {
    reglamento,
    contrato,
    pendingCount,
    summaryLabel: pendingCount === 0 ? "Todo confirmado" : pendingCount === 1 ? "1 pendiente" : `${pendingCount} pendientes`,
  };
}

function renderMiVeneziaDocumentsLoadingState() {
  if (miVeneziaViewReglamentoButton) {
    miVeneziaViewReglamentoButton.href = REGLAMENTO_PDF_PATH;
  }
  if (miVeneziaDownloadReglamentoButton) {
    miVeneziaDownloadReglamentoButton.href = REGLAMENTO_PDF_PATH;
  }
  if (miVeneziaReglamentoStatus) {
    miVeneziaReglamentoStatus.textContent = "Cargando";
    miVeneziaReglamentoStatus.className = "status-pill status-pill-default mi-venezia-reglamento-status";
  }
  renderInfoList(miVeneziaReglamentoMeta, [
    { label: "Documento", value: "Reglamento Interno del Instituto Venezia" },
    { label: "Estado", value: "Cargando..." },
    { label: "Fecha de lectura", value: "Cargando..." },
  ]);
  if (miVeneziaConfirmReadButton) {
    miVeneziaConfirmReadButton.disabled = true;
    miVeneziaConfirmReadButton.textContent = "Preparando...";
  }

  if (miVeneziaViewContratoButton) {
    miVeneziaViewContratoButton.href = CONTRATO_ALUMNO_PDF_PATH;
  }
  if (miVeneziaDownloadContratoButton) {
    miVeneziaDownloadContratoButton.href = CONTRATO_ALUMNO_PDF_PATH;
  }
  if (miVeneziaContratoStatus) {
    miVeneziaContratoStatus.textContent = "Cargando";
    miVeneziaContratoStatus.className = "status-pill status-pill-default mi-venezia-reglamento-status";
  }
  renderInfoList(miVeneziaContratoMeta, [
    { label: "Documento", value: "Contrato de inscripción" },
    { label: "Estado", value: "Cargando..." },
    { label: "Fecha de lectura", value: "Cargando..." },
  ]);
  if (miVeneziaConfirmContratoButton) {
    miVeneziaConfirmContratoButton.disabled = true;
    miVeneziaConfirmContratoButton.textContent = "Preparando...";
  }
}

function renderMiVeneziaPortalBase(student) {
  const studentDisplayName = toStudentPortalNameCase(student.nombre);
  const statusLabel = "Abriendo portal";
  const avatarDisplay = getStudentAvatarDisplay(student);
  const supportWhatsappUrl = resolveMiVeneziaPortalValue(
    "contacto de soporte",
    () => getStudentPortalWhatsappUrl(student),
    buildWhatsAppUrlWithMessage(WEB_DEFAULT_WHATSAPP_NUMBER, "Hola, necesito apoyo con mi cuenta de Mi Venezia.")
  );

  applyMiVeneziaPortalTheme(student.nombre);
  applyStudentAvatarDisplay(miVeneziaAvatarImage, miVeneziaAvatarFallback, avatarDisplay);
  applyStudentAvatarDisplay(miVeneziaSidebarAvatarImage, miVeneziaSidebarAvatarFallback, avatarDisplay);

  miVeneziaHeroName.textContent = `Hola, ${studentDisplayName || getMiVeneziaSafeText(student.nombre, "Estudiante")}`;
  miVeneziaHeroMeta.textContent = "Estamos preparando tu portal académico.";
  renderInfoList(miVeneziaHeroSummary, [
    { label: "Curso", value: getMiVeneziaSafeText(student.curso) },
    { label: "Plantel", value: getMiVeneziaSafeText(student.sucursal) },
    { label: "Nivel / acceso", value: getMiVeneziaSafeText(student.accesoElegido) },
    { label: "Horario", value: getMiVeneziaSafeText(student.horario) },
  ]);

  if (miVeneziaSidebarName) {
    miVeneziaSidebarName.textContent = studentDisplayName || "Estudiante";
  }
  if (miVeneziaSidebarMeta) {
    miVeneziaSidebarMeta.textContent = `${getMiVeneziaSafeText(student.curso)} · ${getMiVeneziaSafeText(student.sucursal)} · ${getMiVeneziaSafeText(student.horario)}`;
  }
  if (miVeneziaSidebarStatus) {
    miVeneziaSidebarStatus.className = "student-badge is-blue";
    miVeneziaSidebarStatus.textContent = statusLabel;
  }

  miVeneziaStatCourse.textContent = getMiVeneziaSafeText(student.curso, "-");
  miVeneziaStatAttendance.textContent = "Cargando...";
  miVeneziaStatPayments.textContent = "Cargando...";
  miVeneziaStatStatus.textContent = statusLabel;
  miVeneziaContactButton.href = supportWhatsappUrl;
  if (miVeneziaWhatsappSupportButton) {
    miVeneziaWhatsappSupportButton.href = supportWhatsappUrl;
  }

  renderMiVeneziaStatusCard(miVeneziaStudentStatus, {
    label: statusLabel,
    tone: "is-blue",
    detail: "Tu portal base ya está abierto. Estamos cargando pagos, asistencias, documentos y calendario.",
  });
  renderMiVeneziaDocumentsLoadingState();
  renderMiVeneziaDocumentsSummary(miVeneziaDocumentsSummary, buildMiVeneziaFallbackDocumentsOverview(student));
  renderMiVeneziaUpcomingSummary(miVeneziaUpcoming, [
    {
      label: "Portal",
      value: "Cargando información principal",
      meta: "Tu información académica aparecerá aquí en cuanto termine la carga inicial.",
    },
  ]);
  renderMiVeneziaActionCard(miVeneziaNextAction, {
    eyebrow: "Portal",
    badge: "Preparando",
    title: "Estamos abriendo tu portal",
    copy: "Primero mostramos tu espacio principal y después terminamos de cargar tus bloques de seguimiento.",
    meta: "Si un bloque secundario tarda, tu portal seguirá disponible.",
    toneClass: "is-blue",
  });

  renderStudentFileInfoList(miVeneziaDashboardPaymentSummary, [
    { label: "Próximo pago", value: "Cargando...", highlight: true },
    { label: "Monto", value: "Cargando..." },
    { label: "Fecha límite", value: "Cargando..." },
    { label: "Estado", value: "Preparando", badge: true, tone: "blue" },
  ]);
  renderStudentFileInfoList(miVeneziaDashboardProgressSummary, [
    { label: "Clase actual", value: "Cargando..." },
    { label: "Total de clases", value: "Cargando..." },
    { label: "Porcentaje", value: "Cargando...", highlight: true },
  ]);
  renderStudentFileInfoList(miVeneziaDashboardAttendanceSummary, [
    { label: "Clases asistidas", value: "Cargando..." },
    { label: "Faltas", value: "Cargando..." },
    { label: "Asistencia", value: "Cargando...", highlight: true },
  ]);

  renderMiVeneziaAchievements(miVeneziaAchievements, []);
  renderMiVeneziaNotices(miVeneziaNoticesPreview, [], "Estamos preparando tus avisos.");
  renderMiVeneziaNotices(miVeneziaNoticesList, [], "Estamos preparando tus avisos.");
  if (miVeneziaClassesList) {
    miVeneziaClassesList.innerHTML = `<p class="student-empty-copy">Estamos preparando tu calendario.</p>`;
  }

  renderInfoList(miVeneziaPerfil, [
    { label: "Nombre", value: getMiVeneziaSafeText(student.nombre) },
    { label: "Curso", value: getMiVeneziaSafeText(student.curso) },
    { label: "Plantel", value: getMiVeneziaSafeText(student.sucursal) },
    { label: "Horario", value: getMiVeneziaSafeText(student.horario) },
    { label: "Nivel / acceso", value: getMiVeneziaSafeText(student.accesoElegido, "Sin información disponible por ahora.") },
    { label: "Estado", value: statusLabel },
    { label: "Inicio", value: getMiVeneziaSafeText(formatDisplayDate(getStudentStartDateValue(student)), "Sin información disponible por ahora.") },
    { label: "Usuario Mi Venezia", value: getMiVeneziaSafeText(student.portalUser) },
  ]);

  renderStudentFileInfoList(miVeneziaPagos, [
    { label: "Resumen actual", value: "Preparando", badge: true, tone: "blue" },
    { label: "Próximo pago", value: "Cargando...", highlight: true },
    { label: "Monto de referencia", value: "Cargando..." },
    { label: "Método de pago", value: "Cargando...", badge: true, tone: "blue" },
    { label: "Estado", value: "Preparando", badge: true, tone: "blue" },
    { label: "Pagos pendientes", value: "Cargando..." },
    { label: "Mensualidades", value: "Cargando..." },
    { label: "C1", value: "Cargando...", badge: true, tone: "greige" },
    { label: "C2", value: "Cargando...", badge: true, tone: "greige" },
    { label: "Observaciones", value: "Estamos preparando esta información." },
  ]);

  renderInfoList(miVeneziaPaymentSchedule, [
    { label: "Calendario", value: "Estamos preparando tu calendario de pagos." },
  ]);

  renderStudentFileInfoList(miVeneziaResumenAsistencias, [
    { label: "Asistencias", value: "Cargando..." },
    { label: "Faltas", value: "Cargando..." },
    { label: "Porcentaje", value: "Cargando...", highlight: true },
    { label: "Permisos", value: "Cargando..." },
    { label: "Último registro", value: "Estamos preparando esta información." },
  ]);

  miVeneziaAsistenciasBody.innerHTML = createMiVeneziaLoadingTableRow(3, "Estamos preparando tu historial de asistencias.");
  miVeneziaAsistenciasEmptyState.hidden = true;
  if (miVeneziaAttendanceToggle) {
    miVeneziaAttendanceToggle.hidden = true;
  }

  miVeneziaPagosBody.innerHTML = createMiVeneziaLoadingTableRow(4, "Estamos preparando tu historial de pagos.");
  miVeneziaPagosEmptyState.hidden = true;

  miVeneziaProgressStatus.className = "mi-venezia-progress-status student-progress is-neutral";
  miVeneziaProgressStatus.innerHTML = `
    <div class="mi-venezia-progress-meter" aria-hidden="true">
      <span class="mi-venezia-progress-meter-fill" style="width: 0%;"></span>
    </div>
    <strong>Tu portal se está actualizando</strong>
    <p>Primero abrimos tu espacio principal y después terminamos de cargar el resto de tu información.</p>
  `;
}

function buildMiVeneziaDashboardContext(student) {
  const payment = resolveMiVeneziaPortalValue("registro de pago", () => getPaymentRecord(student.id), null);
  const latestPayment = resolveMiVeneziaPortalValue("último pago", () => getLatestPaymentRecordForStudent(student.id), {});
  const paymentEntries = resolveMiVeneziaPortalValue("historial de pagos", () => getStudentPaymentEntries(student), []);
  const attendanceHistory = resolveMiVeneziaPortalValue(
    "historial de asistencias",
    () =>
      attendanceRecords
        .filter((record) => record.studentId === student.id)
        .sort((a, b) => a.fecha.localeCompare(b.fecha)),
    []
  );
  const attendanceCalendar = resolveMiVeneziaPortalValue(
    "calendario de asistencias",
    () => getStudentAttendanceCalendar(student),
    []
  );
  const paymentOverview = resolveMiVeneziaPortalValue(
    "resumen de pagos",
    () => getMiVeneziaPaymentOverview(student, payment, paymentEntries, latestPayment),
    () => buildMiVeneziaFallbackPaymentOverview(student, payment, paymentEntries)
  );
  const attendanceOverview = resolveMiVeneziaPortalValue(
    "resumen de asistencias",
    () => getMiVeneziaAttendanceOverview(student, attendanceHistory, attendanceCalendar),
    () => buildMiVeneziaFallbackAttendanceOverview(student, attendanceHistory, attendanceCalendar)
  );
  const documentsOverview = resolveMiVeneziaPortalValue(
    "resumen de documentos",
    () => getMiVeneziaDocumentsOverview(student),
    () => buildMiVeneziaFallbackDocumentsOverview(student)
  );
  const statusSummary = resolveMiVeneziaPortalValue(
    "estado del portal",
    () =>
      getMiVeneziaStudentStatusSummary(student, {
        documents: documentsOverview,
        payments: paymentOverview,
        attendance: attendanceOverview,
      }),
    {
      label: "Portal disponible",
      tone: "is-blue",
      detail: "Abrimos tu portal y seguiremos actualizando la información que falte.",
    }
  );
  const achievements = resolveMiVeneziaPortalValue(
    "logros",
    () =>
      getMiVeneziaAchievements({
        documents: documentsOverview,
        payments: paymentOverview,
        attendance: attendanceOverview,
      }),
    []
  );
  const notices = resolveMiVeneziaPortalValue(
    "avisos",
    () =>
      getMiVeneziaNoticeItems(student, {
        documents: documentsOverview,
        payments: paymentOverview,
        attendance: attendanceOverview,
      }),
    []
  );
  const nextAction = resolveMiVeneziaPortalValue(
    "siguiente acción",
    () =>
      getMiVeneziaNextAction(student, {
        documents: documentsOverview,
        payments: paymentOverview,
        attendance: attendanceOverview,
      }),
    {
      eyebrow: "Portal",
      badge: "Listo",
      title: "Tu portal ya está abierto",
      copy: "Seguiremos actualizando tus bloques de seguimiento conforme lleguen los datos.",
      meta: "",
      toneClass: "is-blue",
    }
  );
  const supportWhatsappUrl = resolveMiVeneziaPortalValue(
    "WhatsApp de soporte",
    () => getStudentPortalWhatsappUrl(student),
    buildWhatsAppUrlWithMessage(WEB_DEFAULT_WHATSAPP_NUMBER, "Hola, necesito apoyo con mi cuenta de Mi Venezia.")
  );
  const scheduleEntries = resolveMiVeneziaPortalValue(
    "calendario de pagos",
    () => getStudentPaymentScheduleEntries(student),
    []
  );

  return {
    payment,
    latestPayment,
    paymentEntries,
    attendanceHistory,
    attendanceCalendar,
    paymentOverview,
    attendanceOverview,
    documentsOverview,
    statusSummary,
    achievements,
    notices,
    nextAction,
    supportWhatsappUrl,
    scheduleEntries,
  };
}

function buildMiVeneziaFallbackDashboardContext(student, error = null) {
  const payment = resolveMiVeneziaPortalValue("registro de pago de respaldo", () => getPaymentRecord(student.id), {});
  const latestPayment = resolveMiVeneziaPortalValue("último pago de respaldo", () => getLatestPaymentRecordForStudent(student.id), {});
  const paymentEntries = resolveMiVeneziaPortalValue("pagos de respaldo", () => getStudentPaymentEntries(student), []);
  const attendanceHistory = resolveMiVeneziaPortalValue(
    "asistencias de respaldo",
    () =>
      attendanceRecords
        .filter((record) => record.studentId === student.id)
        .sort((a, b) => String(a.fecha || "").localeCompare(String(b.fecha || ""))),
    []
  );
  const attendanceCalendar = resolveMiVeneziaPortalValue("calendario de respaldo", () => getStudentAttendanceCalendar(student), []);
  const paymentOverview = buildMiVeneziaFallbackPaymentOverview(student, payment, paymentEntries);
  const attendanceOverview = buildMiVeneziaFallbackAttendanceOverview(student, attendanceHistory, attendanceCalendar);
  const documentsOverview = buildMiVeneziaFallbackDocumentsOverview(student);

  return {
    payment,
    latestPayment,
    paymentEntries,
    attendanceHistory,
    attendanceCalendar,
    paymentOverview,
    attendanceOverview,
    documentsOverview,
    statusSummary: {
      label: "Portal disponible",
      tone: "is-blue",
      detail: "Tu portal abrió con información básica porque un bloque no cargó completo.",
    },
    achievements: [],
    notices: [
      {
        title: "Información en modo compatible",
        copy: "Algunos bloques pueden tardar o mostrarse resumidos en este navegador.",
        tone: "is-gold",
      },
    ],
    nextAction: {
      eyebrow: "Portal",
      badge: "Compatible",
      title: "Tu portal sigue abierto",
      copy: "Mostramos información base para evitar una pantalla blanca mientras revisas tu cuenta.",
      meta: isMiVeneziaDebugEnabled() ? getMiVeneziaErrorMessage(error) : "",
      toneClass: "is-blue",
    },
    supportWhatsappUrl: buildWhatsAppUrlWithMessage(WEB_DEFAULT_WHATSAPP_NUMBER, "Hola, necesito apoyo con mi cuenta de Mi Venezia."),
    scheduleEntries: [],
  };
}

function buildMiVeneziaSafeDashboardContext(student) {
  try {
    return buildMiVeneziaDashboardContext(student);
  } catch (error) {
    handleMiVeneziaPortalRenderFailure("la información principal de Mi Venezia", error);
    return buildMiVeneziaFallbackDashboardContext(student, error);
  }
}

function renderMiVeneziaPrimaryContent(student, context) {
  const { paymentOverview, attendanceOverview, statusSummary, paymentEntries, attendanceCalendar, scheduleEntries, supportWhatsappUrl } = context;
  const monthlyAmount = parsePaymentAmount(paymentOverview.mensualidadPactada);
  const monthlyAmountLabel = monthlyAmount > 0
    ? formatCurrency(monthlyAmount)
    : getMiVeneziaSafeText(paymentOverview.mensualidadPactada);
  const attendancePercent = attendanceOverview.totalClases > 0
    ? `${attendanceOverview.completionRate}%`
    : "Sin información disponible por ahora.";
  const studentDisplayName = toStudentPortalNameCase(student.nombre);
  const profileSummary = [
    { label: "Nombre", value: getMiVeneziaSafeText(student.nombre) },
    { label: "Curso", value: getMiVeneziaSafeText(student.curso) },
    { label: "Plantel", value: getMiVeneziaSafeText(student.sucursal) },
    { label: "Horario", value: getMiVeneziaSafeText(student.horario) },
    { label: "Nivel / acceso", value: getMiVeneziaSafeText(student.accesoElegido, "Sin información disponible por ahora.") },
    { label: "Estado", value: statusSummary.label },
    { label: "Inicio", value: getMiVeneziaSafeText(formatDisplayDate(getStudentStartDateValue(student)), "Sin información disponible por ahora.") },
    { label: "Usuario Mi Venezia", value: getMiVeneziaSafeText(student.portalUser) },
  ];

  runMiVeneziaPortalRenderStep("cabecera principal", () => {
    miVeneziaHeroMeta.textContent = "Tu portal académico personalizado";
    if (miVeneziaSidebarName) {
      miVeneziaSidebarName.textContent = studentDisplayName || "Estudiante";
    }
    if (miVeneziaSidebarMeta) {
      miVeneziaSidebarMeta.textContent = `${getMiVeneziaSafeText(student.curso)} · ${getMiVeneziaSafeText(student.sucursal)} · ${getMiVeneziaSafeText(student.horario)}`;
    }
    if (miVeneziaSidebarStatus) {
      miVeneziaSidebarStatus.className = `student-badge ${statusSummary.tone}`.trim();
      miVeneziaSidebarStatus.textContent = statusSummary.label;
    }
    miVeneziaStatCourse.textContent = getMiVeneziaSafeText(student.curso, "-");
    miVeneziaStatAttendance.textContent = `${attendanceOverview.completionRate}%`;
    miVeneziaStatPayments.textContent = paymentOverview.nextPaymentText;
    miVeneziaStatStatus.textContent = statusSummary.label;
    miVeneziaContactButton.href = supportWhatsappUrl;
    if (miVeneziaWhatsappSupportButton) {
      miVeneziaWhatsappSupportButton.href = supportWhatsappUrl;
    }
    renderMiVeneziaStatusCard(miVeneziaStudentStatus, statusSummary);
  }, () => {
    if (miVeneziaHeroMeta) {
      miVeneziaHeroMeta.textContent = "Tu portal está abierto en modo compatible.";
    }
    if (miVeneziaSidebarStatus) {
      miVeneziaSidebarStatus.className = "student-badge is-blue";
      miVeneziaSidebarStatus.textContent = "Portal disponible";
    }
    renderMiVeneziaStatusCard(miVeneziaStudentStatus, {
      label: "Portal disponible",
      tone: "is-blue",
      detail: "Mostramos tu acceso básico mientras se recupera la información completa.",
    });
  });

  runMiVeneziaPortalRenderStep("resúmenes del dashboard", () => {
    renderStudentFileInfoList(miVeneziaDashboardPaymentSummary, [
      { label: "Próximo pago", value: paymentOverview.nextPaymentText, highlight: true },
      { label: "Monto", value: monthlyAmountLabel },
      { label: "Fecha límite", value: __veneziaGet(paymentOverview.upcomingReference, "date") || "Estamos preparando esta información." },
      { label: "Estado", value: paymentOverview.statusLabel, badge: true, tone: paymentOverview.statusTone },
    ]);
    renderStudentFileInfoList(miVeneziaDashboardProgressSummary, [
      { label: "Clase actual", value: __veneziaGet(attendanceOverview.latestRegistered, "classLabel") || __veneziaGet(attendanceOverview.nextClass, "classLabel") || "Sin información disponible por ahora." },
      { label: "Total de clases", value: String(attendanceOverview.totalClases || 0) },
      { label: "Porcentaje", value: `${attendanceOverview.completionRate}%`, highlight: true },
    ]);
    renderStudentFileInfoList(miVeneziaDashboardAttendanceSummary, [
      { label: "Clases asistidas", value: String(attendanceOverview.asistencias + attendanceOverview.recuperaciones), badge: true, tone: "green" },
      { label: "Faltas", value: String(attendanceOverview.faltas), badge: true, tone: "red" },
      { label: "Asistencia", value: attendancePercent, highlight: true },
    ]);
  }, () => {
    renderMiVeneziaInfoFallback(miVeneziaDashboardPaymentSummary, "Pagos", "No se pudo cargar este resumen completo.");
    renderMiVeneziaInfoFallback(miVeneziaDashboardProgressSummary, "Avance", "No se pudo cargar este resumen completo.");
    renderMiVeneziaInfoFallback(miVeneziaDashboardAttendanceSummary, "Asistencia", "No se pudo cargar este resumen completo.");
  });

  runMiVeneziaPortalRenderStep("perfil y pagos base", () => {
    renderInfoList(miVeneziaPerfil, profileSummary);
    renderStudentFileInfoList(miVeneziaPagos, [
      { label: "Resumen actual", value: paymentOverview.statusLabel, badge: true, tone: paymentOverview.statusTone },
      { label: "Próximo pago", value: paymentOverview.nextPaymentText, highlight: true },
      { label: "Monto de referencia", value: monthlyAmountLabel },
      { label: "Método de pago", value: getMiVeneziaSafeText(paymentOverview.metodoPago), badge: true, tone: "blue" },
      { label: "Estado", value: paymentOverview.statusLabel, badge: true, tone: paymentOverview.statusTone },
      { label: "Pagos pendientes", value: paymentOverview.pendingSummary },
      { label: "Mensualidades", value: paymentOverview.monthlyProgress },
      { label: "C1", value: paymentOverview.certificateOneStatus, badge: true, tone: getPaymentTone(paymentOverview.certificateOneStatus) },
      { label: "C2", value: paymentOverview.certificateTwoStatus, badge: true, tone: getPaymentTone(paymentOverview.certificateTwoStatus) },
      { label: "Observaciones", value: getMiVeneziaSafeText(paymentOverview.observaciones, "Sin información disponible por ahora.") },
    ]);
    renderInfoList(
      miVeneziaPaymentSchedule,
      scheduleEntries.length > 0
        ? scheduleEntries
        : [{ label: "Calendario", value: "Tu calendario se actualizará pronto." }]
    );
  }, () => {
    renderInfoList(miVeneziaPerfil, profileSummary);
    renderMiVeneziaInfoFallback(miVeneziaPagos, "Pagos", "Tu portal abrió, pero este bloque no pudo cargarse completo.");
    renderMiVeneziaInfoFallback(miVeneziaPaymentSchedule, "Calendario", "Tu calendario de pagos se actualizará pronto.");
  });

  runMiVeneziaPortalRenderStep("asistencia base", () => {
    renderStudentFileInfoList(miVeneziaResumenAsistencias, [
      { label: "Asistencias", value: String(attendanceOverview.asistencias + attendanceOverview.recuperaciones), badge: true, tone: "green" },
      { label: "Faltas", value: String(attendanceOverview.faltas), badge: true, tone: "red" },
      { label: "Porcentaje", value: attendancePercent, highlight: true },
      { label: "Permisos", value: String(attendanceOverview.permisos), badge: true, tone: "gold" },
      {
        label: "Último registro",
        value: attendanceOverview.latestRegistered
          ? `${attendanceOverview.latestRegistered.classLabel} · ${attendanceOverview.latestRegistered.resultLabel}`
          : "Sin información disponible por ahora.",
      },
    ]);

    const attendanceTableState = buildMiVeneziaAttendanceTableRows(
      student,
      attendanceCalendar,
      miVeneziaAttendanceExpanded
    );
    miVeneziaAsistenciasBody.innerHTML = attendanceTableState.rows || createMiVeneziaLoadingTableRow(3, "Tu calendario se actualizará pronto.");
    miVeneziaAsistenciasEmptyState.hidden = true;
    if (miVeneziaAttendanceToggle) {
      miVeneziaAttendanceToggle.hidden = !attendanceTableState.shouldShowToggle;
      miVeneziaAttendanceToggle.textContent = miVeneziaAttendanceExpanded ? "Ver menos" : "Ver más";
    }
  }, () => {
    renderMiVeneziaInfoFallback(miVeneziaResumenAsistencias, "Asistencias", "Tu historial no pudo cargarse completo en este navegador.");
    renderMiVeneziaTableFallback(miVeneziaAsistenciasBody, 3, "Tu calendario se actualizará pronto.");
    if (miVeneziaAsistenciasEmptyState) {
      miVeneziaAsistenciasEmptyState.hidden = true;
    }
    if (miVeneziaAttendanceToggle) {
      miVeneziaAttendanceToggle.hidden = true;
    }
  });

  runMiVeneziaPortalRenderStep("tabla de pagos", () => {
    miVeneziaPagosBody.innerHTML = paymentEntries.length > 0
      ? paymentEntries
        .map(
          (entry) => `
            <tr>
              <td>${escapeHtml(entry.fecha || "-")}</td>
              <td>${escapeHtml(entry.concepto || "-")}</td>
              <td>${entry.monto > 0 ? formatCurrency(entry.monto) : "Sin información disponible por ahora."}</td>
              <td>${escapeHtml(entry.estatus || "-")}</td>
            </tr>
          `
        )
        .join("")
      : createMiVeneziaLoadingTableRow(4, "Aún no tenemos pagos visibles para mostrar aquí.");
    miVeneziaPagosEmptyState.hidden = true;
  }, () => {
    renderMiVeneziaTableFallback(miVeneziaPagosBody, 4, "No se pudo cargar tu historial de pagos en este navegador.");
    if (miVeneziaPagosEmptyState) {
      miVeneziaPagosEmptyState.hidden = true;
    }
  });

  runMiVeneziaPortalRenderStep("barra de progreso", () => {
    miVeneziaProgressStatus.className = `mi-venezia-progress-status ${attendanceOverview.toneClass}`.trim();
    miVeneziaProgressStatus.innerHTML = `
      <div class="mi-venezia-progress-meter" aria-hidden="true">
        <span class="mi-venezia-progress-meter-fill" style="width: ${Math.max(0, Math.min(attendanceOverview.completionRate, 100))}%;"></span>
      </div>
      <strong>${escapeHtml(attendanceOverview.messageTitle)}</strong>
      <p>${escapeHtml(attendanceOverview.messageCopy || "Vas avanzando en tu formación. Cada clase suma a tu futuro profesional.")}</p>
    `;
  }, () => {
    renderMiVeneziaBlockFallback(
      miVeneziaProgressStatus,
      "Tu portal está abierto",
      "No se pudo calcular el progreso completo, pero puedes seguir revisando el resto de secciones."
    );
  });
}

function renderMiVeneziaSecondaryContent(student, context) {
  const { documentsOverview, attendanceOverview, notices, achievements, nextAction, attendanceCalendar } = context;
  const nextClassMetaParts = [
    __veneziaGet(attendanceOverview.nextClass, "classLabel") || "",
    student.curso || "",
    student.horario || "",
    student.maestra || student.maestro || student.docente || "",
  ].filter(Boolean);

  runMiVeneziaPortalRenderStep("documentos", () => {
    renderMiVeneziaDocuments(student);
    renderMiVeneziaDocumentsSummary(miVeneziaDocumentsSummary, documentsOverview);
  }, () => {
    renderMiVeneziaDocumentsLoadingState();
    renderMiVeneziaDocumentsSummary(miVeneziaDocumentsSummary, buildMiVeneziaFallbackDocumentsOverview(student));
  });

  runMiVeneziaPortalRenderStep("próxima actividad", () => {
    renderMiVeneziaUpcomingSummary(miVeneziaUpcoming, [
      {
        label: "Próxima clase",
        value: attendanceOverview.nextClass
          ? `${formatDisplayDate(attendanceOverview.nextClass.date) || attendanceOverview.nextClass.date} · ${getMiVeneziaSafeText(student.horario, "Horario por confirmar")}`
          : "Tu calendario se actualizará pronto.",
        meta: attendanceOverview.nextClass
          ? nextClassMetaParts.join(" · ")
          : "Tu calendario se actualizará pronto.",
      },
    ]);
    renderMiVeneziaActionCard(miVeneziaNextAction, nextAction);
  }, () => {
    renderMiVeneziaUpcomingSummary(miVeneziaUpcoming, [
      {
        label: "Portal",
        value: "Tu próxima actividad se actualizará pronto.",
        meta: "El portal sigue disponible.",
      },
    ]);
    renderMiVeneziaActionCard(miVeneziaNextAction, {
      eyebrow: "Portal",
      badge: "Disponible",
      title: "Tu portal sigue abierto",
      copy: "No se pudo calcular la siguiente acción en este navegador.",
      meta: "",
      toneClass: "is-blue",
    });
  });

  runMiVeneziaPortalRenderStep("avisos y logros", () => {
    renderMiVeneziaAchievements(miVeneziaAchievements, achievements);
    renderMiVeneziaNotices(miVeneziaNoticesPreview, notices, "No tienes avisos pendientes por ahora.");
    renderMiVeneziaNotices(miVeneziaNoticesList, notices, "No tienes avisos pendientes por ahora.");
  }, () => {
    renderMiVeneziaAchievements(miVeneziaAchievements, []);
    renderMiVeneziaNotices(miVeneziaNoticesPreview, [], "No se pudieron cargar tus avisos. Intenta de nuevo más tarde.");
    renderMiVeneziaNotices(miVeneziaNoticesList, [], "No se pudieron cargar tus avisos. Intenta de nuevo más tarde.");
  });

  runMiVeneziaPortalRenderStep("calendario visual", () => {
    renderMiVeneziaClasses(miVeneziaClassesList, student, attendanceCalendar, attendanceOverview);
  }, () => {
    if (miVeneziaClassesList) {
      miVeneziaClassesList.innerHTML = `<p class="student-empty-copy">Tu calendario no se pudo cargar completo. Vuelve a intentarlo en unos momentos.</p>`;
    }
  });
}

function resetMiVeneziaScrollPosition() {
  scheduleMiVeneziaPortalTask(() => {
    if (mainContentShell && typeof mainContentShell.scrollTo === "function") {
      mainContentShell.scrollTo(0, 0);
    }
    if (miVeneziaStudentMain && typeof miVeneziaStudentMain.scrollTo === "function") {
      miVeneziaStudentMain.scrollTo(0, 0);
    }
    if (miVeneziaDashboard) {
      miVeneziaDashboard.scrollTop = 0;
    }
    document.documentElement.scrollTop = 0;
    document.body.scrollTop = 0;
    try {
      scrollWindowToTopCompat();
    } catch (error) {
      window.scrollTo(0, 0);
    }
  });
}

function renderMiVeneziaViewState() {
  miVeneziaViewButtons.forEach((button) => {
    const isActive = button.dataset.studentView === currentMiVeneziaView;
    button.classList.toggle("is-active", isActive);
    button.setAttribute("aria-pressed", isActive ? "true" : "false");
  });

  miVeneziaViewPages.forEach((page) => {
    const isActive = page.dataset.studentPage === currentMiVeneziaView;
    page.classList.toggle("is-active", isActive);
    page.hidden = !isActive;
    page.setAttribute("aria-hidden", isActive ? "false" : "true");
    page.style.display = isActive ? "grid" : "none";
  });

  if (miVeneziaViewLabel) {
    miVeneziaViewLabel.textContent = getMiVeneziaViewLabel(currentMiVeneziaView);
  }

  resetMiVeneziaScrollPosition();
}

function openMiVeneziaView(view) {
  setMiVeneziaView(view);
  renderMiVeneziaViewState();
}

function renderMiVeneziaReglamento(student) {
  const { confirmado, fechaConfirmacion } = getStudentReglamentoStatus(student);

  if (miVeneziaViewReglamentoButton) {
    miVeneziaViewReglamentoButton.href = REGLAMENTO_PDF_PATH;
  }

  if (miVeneziaDownloadReglamentoButton) {
    miVeneziaDownloadReglamentoButton.href = REGLAMENTO_PDF_PATH;
  }

  if (miVeneziaReglamentoStatus) {
    miVeneziaReglamentoStatus.textContent = confirmado ? "Lectura confirmada" : "Lectura pendiente";
    miVeneziaReglamentoStatus.className = confirmado
      ? "status-pill mi-venezia-reglamento-status is-confirmed"
      : "status-pill status-pill-default mi-venezia-reglamento-status";
  }

  renderInfoList(miVeneziaReglamentoMeta, [
    { label: "Documento", value: "Reglamento Interno del Instituto Venezia" },
    { label: "Estado", value: confirmado ? "Reglamento leído" : "Pendiente de confirmación" },
    {
      label: "Fecha de lectura",
      value: fechaConfirmacion ? formatDisplayDateTime(fechaConfirmacion) : "Aún sin confirmar",
    },
  ]);

  if (miVeneziaConfirmReadButton) {
    miVeneziaConfirmReadButton.disabled = confirmado;
    miVeneziaConfirmReadButton.textContent = confirmado ? "Reglamento leído" : "Confirmo lectura";
  }
}

function renderMiVeneziaContrato(student) {
  const { confirmado, fechaConfirmacion } = getStudentContratoStatus(student);

  if (miVeneziaViewContratoButton) {
    miVeneziaViewContratoButton.href = CONTRATO_ALUMNO_PDF_PATH;
  }

  if (miVeneziaDownloadContratoButton) {
    miVeneziaDownloadContratoButton.href = CONTRATO_ALUMNO_PDF_PATH;
  }

  if (miVeneziaContratoStatus) {
    miVeneziaContratoStatus.textContent = confirmado ? "Lectura confirmada" : "Lectura pendiente";
    miVeneziaContratoStatus.className = confirmado
      ? "status-pill mi-venezia-reglamento-status is-confirmed"
      : "status-pill status-pill-default mi-venezia-reglamento-status";
  }

  renderInfoList(miVeneziaContratoMeta, [
    { label: "Documento", value: "Contrato de inscripción" },
    { label: "Estado", value: confirmado ? "Contrato leído" : "Pendiente de confirmación" },
    {
      label: "Fecha de lectura",
      value: fechaConfirmacion ? formatDisplayDateTime(fechaConfirmacion) : "Aún sin confirmar",
    },
  ]);

  if (miVeneziaConfirmContratoButton) {
    miVeneziaConfirmContratoButton.disabled = confirmado;
    miVeneziaConfirmContratoButton.textContent = confirmado ? "Contrato leído" : "Confirmo lectura";
  }
}

function renderMiVeneziaDocuments(student) {
  renderMiVeneziaReglamento(student);
  renderMiVeneziaContrato(student);
}

async function handleMiVeneziaReglamentoConfirmation() {
  const student = getStudentById(currentPortalStudentId);
  if (!student) {
    return;
  }

  const { confirmado } = getStudentReglamentoStatus(student);
  if (confirmado) {
    renderMiVeneziaReglamento(student);
    return;
  }

  if (miVeneziaConfirmReadButton) {
    miVeneziaConfirmReadButton.disabled = true;
    miVeneziaConfirmReadButton.textContent = "Guardando...";
  }

  const updatedStudent = {
    ...student,
    lecturaReglamento: true,
    fechaLecturaReglamento: new Date().toISOString(),
  };
  const saveResult = await saveStudentRecord(updatedStudent);

  renderMiVeneziaDashboard();

  if (!saveResult.synced) {
    alert("No se pudo confirmar la lectura del reglamento en el registro central.");
    return;
  }

  alert("La lectura del reglamento quedó confirmada.");
}

async function handleMiVeneziaContratoConfirmation() {
  const student = getStudentById(currentPortalStudentId);
  if (!student) {
    return;
  }

  const { confirmado } = getStudentContratoStatus(student);
  if (confirmado) {
    renderMiVeneziaContrato(student);
    return;
  }

  if (miVeneziaConfirmContratoButton) {
    miVeneziaConfirmContratoButton.disabled = true;
    miVeneziaConfirmContratoButton.textContent = "Guardando...";
  }

  const updatedStudent = {
    ...student,
    lecturaContrato: true,
    fechaLecturaContrato: new Date().toISOString(),
  };
  const saveResult = await saveStudentRecord(updatedStudent);

  renderMiVeneziaDashboard();

  if (!saveResult.synced) {
    alert("No se pudo confirmar la lectura del contrato en el registro central.");
    return;
  }

  alert("La lectura del contrato quedó confirmada.");
}

function renderWebScholarshipSection() {
  webScholarshipCard.innerHTML = `
    <div class="web-ref-scholarship">
      <div class="web-ref-scholarship-copy">
        <p class="eyebrow">✦ Beca Venezia</p>
        <h3>Beca Venezia 2026</h3>
        <p>Una oportunidad para aprender belleza profesional con inversión reducida y acompañamiento cercano.</p>
      </div>
      <div class="web-scholarship-price-grid" aria-label="Costos de Beca Venezia">
        <article class="web-scholarship-price-card web-ref-price-card web-ref-normal-price-card">
          <span>INSCRIPCIÓN NORMAL</span>
          <strong>$2,300</strong>
        </article>
        <article class="web-scholarship-price-card web-ref-price-card web-ref-beca-price-card">
          <span>BECA VENEZIA</span>
          <strong>$999</strong>
        </article>
        <article class="web-scholarship-price-card web-ref-price-card">
          <span>Mensualidad</span>
          <strong><s>$1,900</s> $1,700</strong>
        </article>
        <article class="web-scholarship-price-card web-ref-price-card">
          <span>PARA LAS PRIMERAS 7 PERSONAS</span>
          <strong>80% de material para prácticas</strong>
        </article>
        <article class="web-scholarship-price-card web-ref-price-card">
          <strong>3 CUPOS DISPONIBLES<br />con material</strong>
        </article>
      </div>
      <div class="web-scholarship-price-card web-scholarship-price-card-urgent web-ref-scholarship-urgent">
        <div>
          <span>Cupos limitados</span>
          <strong>Inscripciones abiertas</strong>
        </div>
        <span class="web-ref-cap" aria-hidden="true">🎓</span>
      </div>
    </div>
  `;

  renderWebWhatsappLinks();
}

function renderMiVeneziaDashboard() {
  const student = getStudentById(currentPortalStudentId);
  if (!student || isStudentDeleted(student)) {
    miVeneziaRenderCycleId += 1;
    applyMiVeneziaPortalTheme("");
    const emptyAvatarDisplay = getStudentAvatarDisplay("");
    applyStudentAvatarDisplay(miVeneziaAvatarImage, miVeneziaAvatarFallback, emptyAvatarDisplay);
    applyStudentAvatarDisplay(miVeneziaSidebarAvatarImage, miVeneziaSidebarAvatarFallback, emptyAvatarDisplay);
    dataService.sessions.clearStudent();
    currentPortalStudentId = "";
    miVeneziaAttendanceExpanded = false;
    currentMiVeneziaView = "dashboard";
    miVeneziaLoginPanel.hidden = false;
    miVeneziaDashboard.hidden = true;
    miVeneziaDashboard.setAttribute("aria-busy", "false");
    setMiVeneziaLoginSubmitState(false);
    return;
  }

  const renderId = miVeneziaRenderCycleId + 1;
  miVeneziaRenderCycleId = renderId;
  dataService.sessions.setStudent(student.id);
  miVeneziaLoginPanel.hidden = true;
  miVeneziaDashboard.hidden = false;
  miVeneziaDashboard.setAttribute("aria-busy", "true");
  setMiVeneziaLoginSubmitState(false);
  clearMiVeneziaRuntimeError();
  renderMiVeneziaViewState();
  resetMiVeneziaScrollPosition();

  runMiVeneziaPortalRenderStep("base del portal", () => {
    renderMiVeneziaPortalBase(student);
  }, () => {
    showMiVeneziaRuntimeError("Mi Venezia abrió en modo compatible.", null);
    renderMiVeneziaStatusCard(miVeneziaStudentStatus, {
      label: "Portal disponible",
      tone: "is-blue",
      detail: "Tu sesión está abierta. Algunos bloques se cargarán con información básica.",
    });
  });

  scheduleMiVeneziaPortalTask(() => {
    if (!isMiVeneziaRenderCycleCurrent(renderId, student.id)) {
      return;
    }

    const context = buildMiVeneziaSafeDashboardContext(student);

    scheduleMiVeneziaPortalTask(() => {
      if (!isMiVeneziaRenderCycleCurrent(renderId, student.id)) {
        return;
      }

      runMiVeneziaPortalRenderStep("contenido principal", () => {
        renderMiVeneziaPrimaryContent(student, context);
      }, () => {
        renderMiVeneziaInfoFallback(miVeneziaDashboardPaymentSummary, "Pagos", "Información principal en modo compatible.");
        renderMiVeneziaInfoFallback(miVeneziaDashboardProgressSummary, "Avance", "Información principal en modo compatible.");
        renderMiVeneziaInfoFallback(miVeneziaDashboardAttendanceSummary, "Asistencia", "Información principal en modo compatible.");
      });
      miVeneziaDashboard.setAttribute("aria-busy", "false");

      scheduleMiVeneziaPortalTask(() => {
        if (!isMiVeneziaRenderCycleCurrent(renderId, student.id)) {
          return;
        }

        runMiVeneziaPortalRenderStep("contenido secundario", () => {
          renderMiVeneziaSecondaryContent(student, context);
        }, () => {
          renderMiVeneziaDocumentsSummary(miVeneziaDocumentsSummary, buildMiVeneziaFallbackDocumentsOverview(student));
          renderMiVeneziaNotices(miVeneziaNoticesPreview, [], "No se pudieron cargar tus avisos. Intenta de nuevo más tarde.");
          renderMiVeneziaNotices(miVeneziaNoticesList, [], "No se pudieron cargar tus avisos. Intenta de nuevo más tarde.");
        });
      }, "contenido secundario de Mi Venezia");
    }, "contenido principal de Mi Venezia");
  }, "datos de Mi Venezia");
}

function logoutMiVenezia() {
  miVeneziaRenderCycleId += 1;
  currentPortalStudentId = "";
  miVeneziaAttendanceExpanded = false;
  currentMiVeneziaView = "dashboard";
  miVeneziaLoginForm.reset();
  miVeneziaLoginPanel.hidden = false;
  miVeneziaDashboard.hidden = true;
  miVeneziaDashboard.setAttribute("aria-busy", "false");
  setMiVeneziaLoginSubmitState(false);
  clearMiVeneziaRuntimeError();
  setMiVeneziaLoginFeedback("");
  dataService.sessions.clearStudent();
  resetPortalPasswordForm(miVeneziaPasswordForm, miVeneziaPasswordFeedback);
  revealMiVeneziaLoginPanel();
  focusMiVeneziaLoginField();
}

async function handleMiVeneziaPasswordChange(event) {
  event.preventDefault();

  if (!currentPortalStudentId) {
    return;
  }

  const formData = new FormData(miVeneziaPasswordForm);
  const currentPassword = String(formData.get("currentPassword") || "");
  const newPassword = String(formData.get("newPassword") || "");
  const confirmPassword = String(formData.get("confirmPassword") || "");
  const validationError = getPasswordChangeValidationError({
    currentPassword,
    newPassword,
    confirmPassword,
  });

  if (validationError) {
    setPortalPasswordFeedback(miVeneziaPasswordFeedback, validationError, "error");
    return;
  }

  const originalButtonLabel = miVeneziaPasswordSubmitButton.textContent;
  miVeneziaPasswordSubmitButton.disabled = true;
  miVeneziaPasswordSubmitButton.textContent = "Guardando...";
  setPortalPasswordFeedback(miVeneziaPasswordFeedback);

  try {
    // Etapa 1: la base verifica la contraseña actual y guarda la nueva cifrada.
    const secureChange = await callVeneziaSecurityRpc("venezia_change_student_password", {
      p_student_id: String(currentPortalStudentId),
      p_current: normalizeStudentPortalLoginPassword(currentPassword),
      p_new: normalizeStudentPortalLoginPassword(newPassword),
    });
    if (secureChange.unavailable) {
      await validateSupabasePassword({
        table: "students",
        id: currentPortalStudentId,
        passwordField: "password",
        currentPassword,
        entityLabel: "el estudiante",
      });
    } else if (secureChange.error) {
      throw new Error("No se pudo validar tu contraseña actual. Revisa tu internet e intenta de nuevo.");
    } else if (!secureChange.data.ok) {
      throw new Error(
        secureChange.data.reason === "locked"
          ? "Demasiados intentos. Espera 15 minutos y vuelve a intentar."
          : "La contraseña actual no es correcta."
      );
    }

    students = await dataService.entities.students.getAllPrimary(() => []);
    studentAccessRecords = await dataService.entities.studentPortalAccess.getAllPrimary(() => []);

    const latestStudent = getStudentById(currentPortalStudentId);
    if (!latestStudent) {
      throw new Error("No se encontró tu registro actual de Mi Venezia.");
    }

    const studentSnapshot = cloneSerializable(students);
    const studentAccessSnapshot = cloneSerializable(studentAccessRecords);
    const studentSaveResult = await saveStudentRecord({
      ...latestStudent,
      portalPassword: newPassword,
    });

    if (!studentSaveResult.synced) {
      students = restoreCollectionFromSnapshot(dataService.keys.students, studentSnapshot);
      throw new Error("No se pudo guardar la nueva contraseña en el registro principal de estudiantes.");
    }

    let accessWarning = "";
    const existingAccessRecord = studentAccessRecords.find((record) => record.studentId === latestStudent.id);
    const accessRecordPayload = {
      id: __veneziaGet(existingAccessRecord, "id") || createMiVeneziaCompatibleId(),
      studentId: latestStudent.id,
      telefono: normalizePhone(latestStudent.telefono),
      password: newPassword,
      notes: __veneziaGet(existingAccessRecord, "notes") || "",
      createdAt: __veneziaGet(existingAccessRecord, "createdAt") || new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    const accessSaveResult = await saveStudentPortalAccessRecord(accessRecordPayload);

    if (!accessSaveResult.synced) {
      studentAccessRecords = restoreCollectionFromSnapshot(
        dataService.keys.studentPortalAccess,
        studentAccessSnapshot
      );
      accessWarning =
        " La contraseña principal sí quedó actualizada; el espejo interno de acceso no se pudo refrescar.";
    }

    renderMiVeneziaDashboard();
    resetPortalPasswordForm(miVeneziaPasswordForm, miVeneziaPasswordFeedback);
    setPortalPasswordFeedback(
      miVeneziaPasswordFeedback,
      `Tu contraseña quedó actualizada.${accessWarning}`,
      accessWarning ? "warning" : "success"
    );
  } catch (error) {
    setPortalPasswordFeedback(
      miVeneziaPasswordFeedback,
      __veneziaGet(error, "message") || "No se pudo actualizar la contraseña.",
      "error"
    );
  } finally {
    miVeneziaPasswordSubmitButton.disabled = false;
    miVeneziaPasswordSubmitButton.textContent = originalButtonLabel;
  }
}

function getTeacherProfileByInternalUser(user = getCurrentInternalUser()) {
  if (!user) {
    return null;
  }

  const linkedStaff = getLinkedTeacherStaffRecordForUser(user);

  if (linkedStaff) {
    return getTeacherProfileById(linkedStaff.id);
  }

  const linkedConfig = getLinkedTeacherConfigForUser(user);

  return linkedConfig ? getTeacherProfileById(linkedConfig.id) : null;
}

function getTeacherPortalCurrentRange() {
  const today = new Date();
  const year = today.getFullYear();
  const month = today.getMonth() + 1;
  const day = today.getDate();
  const lastDay = new Date(year, month, 0).getDate();

  return {
    from: `${year}-${String(month).padStart(2, "0")}-${day <= 15 ? "01" : "16"}`,
    to: `${year}-${String(month).padStart(2, "0")}-${String(day <= 15 ? 15 : lastDay).padStart(2, "0")}`,
    label: day <= 15 ? "Quincena actual · 1 al 15" : `Quincena actual · 16 al ${lastDay}`,
  };
}

function getTeacherPortalEntries(profile) {
  if (!profile) {
    return [];
  }

  return getConsolidatedTeacherAttendanceEntries()
    .filter((entry) => entry.teacherId === profile.id)
    .sort((left, right) => String(right.fecha || "").localeCompare(String(left.fecha || "")));
}

// Portal de Maestros (30/oct/2026, petición del CEO): "días trabajados" ya no
// muestra nómina ni montos, solo las fechas en que la maestra asistió,
// agrupadas por quincena nada más como organización visual. Reutiliza la
// misma partición 1-15 / 16-fin de mes que ya se usaba para calcular pagos,
// pero sin calcular ningún dinero.
function getQuincenaRangeForDate(fecha) {
  const parsed = String(fecha || "").match(/^(\d{4})-(\d{2})-(\d{2})$/);
  if (!parsed) {
    return null;
  }
  const year = Number(parsed[1]);
  const month = Number(parsed[2]);
  const day = Number(parsed[3]);
  const lastDay = new Date(year, month, 0).getDate();
  const isFirstHalf = day <= 15;

  return {
    key: `${year}-${String(month).padStart(2, "0")}-${isFirstHalf ? "01" : "16"}`,
    from: `${year}-${String(month).padStart(2, "0")}-${isFirstHalf ? "01" : "16"}`,
    to: `${year}-${String(month).padStart(2, "0")}-${String(isFirstHalf ? 15 : lastDay).padStart(2, "0")}`,
    label: `${isFirstHalf ? "1 al 15" : `16 al ${lastDay}`} de ${new Date(`${year}-${String(month).padStart(2, "0")}-01T12:00:00`).toLocaleDateString("es-MX", { month: "long" })}`,
  };
}

function getTeacherPortalQuincenaGroups(profile) {
  const workedEntries = getTeacherPortalEntries(profile).filter((entry) => entry.estatus === "Asistió");
  const groups = new Map();

  workedEntries.forEach((entry) => {
    const range = getQuincenaRangeForDate(entry.fecha);
    if (!range) {
      return;
    }
    if (!groups.has(range.key)) {
      groups.set(range.key, { label: range.label, dias: [] });
    }
    groups.get(range.key).dias.push(entry.fecha);
  });

  return Array.from(groups.entries())
    .sort((left, right) => right[0].localeCompare(left[0]))
    .map(([, group]) => ({
      label: group.label,
      dias: group.dias.sort((left, right) => right.localeCompare(left)),
    }));
}

function getTeacherDirectorWhatsappUrl(profile) {
  const teacherName = String(__veneziaGet(profile, "nombreCompleto") || "la maestra").trim();
  const branchLabel = __veneziaGet(profile, "sucursal") ? ` de ${profile.sucursal}` : "";
  const message = `Hola Dirección, soy ${teacherName}${branchLabel} y tengo una duda sobre mi portal de maestras.`;
  const resolvedDirectorContact = resolveDirectorContactByBranchAndSchedule(__veneziaGet(profile, "sucursal"), "unknown");

  if (resolvedDirectorContact.phone) {
    return buildWhatsAppUrlWithMessage(resolvedDirectorContact.phone, message);
  }

  return buildWhatsAppUrlWithMessage(WEB_DEFAULT_WHATSAPP_NUMBER, message);
}

// Misión del instituto y Mis Actividades son contenido fijo, igual para
// cualquier maestra/o -- se pintan una sola vez, no dependen del perfil.
function renderTeacherPortalStaticContent() {
  const content = window.VeneziaDocenteContent;
  if (!content) {
    return;
  }

  if (teacherPortalMisionLema) {
    teacherPortalMisionLema.textContent = content.INSTITUTO_LEMA;
  }
  if (teacherPortalMisionTexto) {
    teacherPortalMisionTexto.textContent = content.INSTITUTO_MISION;
  }

  if (teacherPortalActividadesSummary) {
    const totalActividades = content.ACTIVIDADES.length;
    teacherPortalActividadesSummary.textContent = `${totalActividades} ${
      totalActividades === 1 ? "actividad" : "actividades"
    } que todo docente cumple en cada clase.`;
  }

  // Se pinta una sola vez: si la ventana está abierta, el refresco de 15 s
  // no reemplaza la lista ni mueve la posición de lectura.
  if (teacherPortalActividadesList && !teacherPortalActividadesList.dataset.rendered) {
    teacherPortalActividadesList.dataset.rendered = "1";
    teacherPortalActividadesList.innerHTML = content.ACTIVIDADES.map(
      (actividad) => `
        <li class="teacher-portal-actividad-item">
          <span class="teacher-portal-actividad-numero">${escapeHtml(String(actividad.numero))}</span>
          <span class="teacher-portal-actividad-texto">
            <strong>${escapeHtml(actividad.titulo)}</strong>
            <span>${escapeHtml(actividad.detalle)}</span>
          </span>
        </li>
      `
    ).join("");
  }

  renderTeacherPortalAvisos();
}

// Avisos de Dirección: tabla propia en Supabase ("director_avisos"), con
// localStorage como caché/respaldo igual que el resto del modelo híbrido
// (autorizado por el CEO, 30/oct/2026). Dirección los escribe desde el
// panel "Avisos para maestras" en el módulo Maestras; aquí solo se leen
// para mostrarlos en el Portal de Maestros.
function getDirectorAvisos() {
  return Array.isArray(directorAvisos) ? directorAvisos : [];
}

function renderTeacherPortalAvisos() {
  if (!teacherPortalAvisosList || !teacherPortalAvisosEmptyState) {
    return;
  }

  const avisos = getDirectorAvisos().sort((left, right) => String(right.fecha || "").localeCompare(String(left.fecha || "")));

  teacherPortalAvisosList.innerHTML = avisos
    .map(
      (aviso) => `
        <article class="teacher-portal-aviso-item">
          <h4>${escapeHtml(aviso.titulo || "Aviso")}</h4>
          <p>${escapeHtml(aviso.mensaje || "")}</p>
          ${aviso.fecha ? `<time>${escapeHtml(aviso.fecha)}</time>` : ""}
        </article>
      `
    )
    .join("");
  teacherPortalAvisosEmptyState.hidden = avisos.length > 0;
}

function renderTeacherPortalQuincenas(profile) {
  if (!teacherPortalQuincenasList || !teacherPortalJornadasEmptyState) {
    return;
  }

  const groups = profile ? getTeacherPortalQuincenaGroups(profile) : [];

  teacherPortalQuincenasList.innerHTML = groups
    .map(
      (group) => `
        <article class="teacher-portal-quincena-card">
          <h4>${escapeHtml(group.label)}</h4>
          <div class="teacher-portal-quincena-dias">
            ${group.dias.map((fecha) => `<span class="teacher-portal-quincena-dia">${escapeHtml(fecha)}</span>`).join("")}
          </div>
        </article>
      `
    )
    .join("");
  teacherPortalJornadasEmptyState.hidden = groups.length > 0;
}

// "Mis grupos" se construye por coincidencia de curso: cada maestra ya tiene
// una especialidad/curso asignado (getTeacherOperationalSpecialty) y cada
// alumna ya tiene su curso (student.curso) desde Altas -- no se necesita un
// campo nuevo de "maestra asignada" para relacionarlos (decisión del CEO,
// 30/oct/2026). Un "grupo" agrupa alumnas del mismo curso que además
// comparten día de clases y horario, que es lo que realmente las junta en
// un mismo salón.
function getTeacherPortalGrupos(profile) {
  const specialty = profile ? getTeacherOperationalSpecialty(profile) : "";
  if (!specialty || specialty === "COORD de maestras") {
    return [];
  }

  const alumnasActivas = students.filter((student) => {
    const curso = __veneziaGet(student, "curso") || "";
    // Alumnas "Eliminada" no forman grupo: sin este filtro se colaban en
    // Barbería y Uñas y armaban grupos que no existen (CEO, 11/nov/2026).
    return (
      curso === specialty &&
      !isStudentDeleted(student) &&
      !isStudentDropped(student) &&
      !isStudentCourseCompletedForAttendance(student)
    );
  });

  const groups = new Map();
  alumnasActivas.forEach((student) => {
    const diaClases = __veneziaGet(student, "diaClases") || "Día por confirmar";
    const horario = __veneziaGet(student, "horario") || "Horario por confirmar";
    const key = `${diaClases}::${horario}`;
    if (!groups.has(key)) {
      groups.set(key, { label: `${diaClases} · ${horario}`, diaClases, horario, alumnas: [] });
    }

    const attendanceHistory = attendanceRecords
      .filter((record) => record.studentId === student.id)
      .sort((a, b) => a.fecha.localeCompare(b.fecha));
    const attendanceCalendar = getStudentAttendanceCalendar(student);
    const overview = getMiVeneziaAttendanceOverview(student, attendanceHistory, attendanceCalendar);
    const claseActual =
      __veneziaGet(overview.latestRegistered, "classLabel") ||
      __veneziaGet(overview.nextClass, "classLabel") ||
      "Sin información disponible por ahora.";

    groups.get(key).alumnas.push({
      nombre: student.nombre || "-",
      claseActual,
      totalClases: overview.totalClases,
      clasesTomadas: overview.clasesTomadas,
    });
  });

  return Array.from(groups.values())
    .map((group) => ({
      ...group,
      alumnas: group.alumnas.sort((a, b) => a.nombre.localeCompare(b.nombre, "es")),
    }))
    .sort(compareTeacherPortalGrupos);
}

// Orden de "Mis grupos" (CEO, 11/nov/2026): por día de la semana empezando en
// martes (Martes y Miércoles → Jueves → Viernes → Sábado → Domingo) y, dentro
// del mismo día, del horario más temprano al más tarde. Antes salía en orden
// alfabético (Domingo, Sábado, Viernes…), que se veía al revés.
const TEACHER_PORTAL_DAY_ORDER = [
  ["lunes", 0],
  ["martes", 1],
  ["miercoles", 2],
  ["entre semana", 2.5],
  ["jueves", 3],
  ["viernes", 4],
  ["sabado", 5],
  ["fin de semana", 5.5],
  ["domingo", 6],
];

function getTeacherPortalDayRank(diaClases) {
  const normalized = normalizeInternalLookupValue(diaClases);
  const match = TEACHER_PORTAL_DAY_ORDER.find(([day]) => normalized.startsWith(day));
  return match ? match[1] : 99;
}

// "9am a 11am", "12pm a 2pm", "9:00 am - 12:00 pm" -> minutos desde las 0:00.
function getTeacherPortalHorarioStartMinutes(horario) {
  const match = String(horario || "").match(/(\d{1,2})(?::(\d{2}))?\s*(am|pm|a\.\s*m\.|p\.\s*m\.)?/i);
  if (!match) {
    return 9999;
  }
  let hours = Number(match[1]) % 12;
  const minutes = Number(match[2] || 0);
  const meridiem = String(match[3] || "").toLowerCase().replace(/[^ap]/g, "");
  if (meridiem === "p") {
    hours += 12;
  } else if (!meridiem && hours >= 1 && hours <= 7) {
    // Sin am/pm, 1-7 se toma como tarde (no hay clases de madrugada).
    hours += 12;
  }
  return hours * 60 + minutes;
}

function compareTeacherPortalGrupos(a, b) {
  const dayDifference = getTeacherPortalDayRank(a.diaClases) - getTeacherPortalDayRank(b.diaClases);
  if (dayDifference !== 0) {
    return dayDifference;
  }
  const timeDifference = getTeacherPortalHorarioStartMinutes(a.horario) - getTeacherPortalHorarioStartMinutes(b.horario);
  if (timeDifference !== 0) {
    return timeDifference;
  }
  return a.label.localeCompare(b.label, "es");
}

function renderTeacherPortalGruposLauncher(profile) {
  if (!teacherPortalGruposSummary || !teacherPortalOpenGruposButton) {
    return;
  }

  const specialty = profile ? getTeacherOperationalSpecialty(profile) : "";

  if (!profile || !specialty) {
    teacherPortalGruposSummary.textContent = "Se activa en cuanto tengas un perfil docente con especialidad enlazado.";
    teacherPortalOpenGruposButton.disabled = true;
    return;
  }

  if (specialty === "COORD de maestras") {
    teacherPortalGruposSummary.textContent = "Como coordinadora no tienes un curso asignado directamente.";
    teacherPortalOpenGruposButton.disabled = true;
    return;
  }

  const grupos = getTeacherPortalGrupos(profile);
  const totalAlumnas = grupos.reduce((sum, group) => sum + group.alumnas.length, 0);

  if (grupos.length === 0) {
    teacherPortalGruposSummary.textContent = `Por ahora no hay alumnas activas registradas en ${toTeacherFacingLabel(specialty)}.`;
    teacherPortalOpenGruposButton.disabled = true;
    return;
  }

  teacherPortalGruposSummary.textContent = `${grupos.length} grupo${grupos.length === 1 ? "" : "s"} activo${
    grupos.length === 1 ? "" : "s"
  } · ${totalAlumnas} alumna${totalAlumnas === 1 ? "" : "s"} en ${toTeacherFacingLabel(specialty)}`;
  teacherPortalOpenGruposButton.disabled = false;
}

function renderTeacherPortalGruposView(profile) {
  if (!teacherPortalGruposList || !teacherPortalGruposEmptyState) {
    return;
  }

  const grupos = profile ? getTeacherPortalGrupos(profile) : [];

  teacherPortalGruposList.innerHTML = grupos
    .map(
      (group) => `
        <article class="teacher-portal-grupo-card">
          <h4>${escapeHtml(group.label)}</h4>
          <p class="teacher-portal-grupo-count">${group.alumnas.length} alumna${group.alumnas.length === 1 ? "" : "s"}</p>
          <ul class="teacher-portal-grupo-alumnas">
            ${group.alumnas
              .map(
                (alumna) => `
                  <li>
                    <span class="teacher-portal-grupo-alumna-nombre">${escapeHtml(alumna.nombre)}</span>
                    <span class="teacher-portal-grupo-alumna-clase">${escapeHtml(alumna.claseActual)}</span>
                  </li>
                `
              )
              .join("")}
          </ul>
        </article>
      `
    )
    .join("");

  teacherPortalGruposEmptyState.hidden = grupos.length > 0;
}

// "Ver mi temario" y "Ver mis grupos" se abren como ventana encima del
// portal (pantalla completa en celular, centrada en computadora) con
// "Volver a mi portal" fijo arriba. El portal se queda debajo sin ocultarse,
// así el refresco automático (renderAll -> renderTeacherPortalDashboard,
// cada 15 s) ya no la tapa ni la cierra (CEO, 11/nov/2026).
let teacherPortalModalReturnFocus = null;

function isTeacherPortalModalOpen(view) {
  return Boolean(view && !view.hidden);
}

function getTeacherPortalModalViews() {
  return [teacherPortalTemarioView, teacherPortalGruposView, teacherPortalActividadesView].filter(Boolean);
}

function isAnyTeacherPortalModalOpen() {
  return getTeacherPortalModalViews().some((view) => isTeacherPortalModalOpen(view));
}

function openTeacherPortalModal(view, opener) {
  if (!view) {
    return;
  }
  getTeacherPortalModalViews().forEach((otherView) => {
    if (otherView && otherView !== view) {
      otherView.hidden = true;
    }
  });
  teacherPortalModalReturnFocus = opener || document.activeElement || null;
  view.hidden = false;
  document.body.classList.add("teacher-portal-modal-open");
  const dialog = view.querySelector(".teacher-portal-modal-dialog");
  if (dialog) {
    dialog.scrollTop = 0;
  }
  const closeButton = view.querySelector(".teacher-portal-modal-close");
  if (closeButton) {
    try {
      closeButton.focus({ preventScroll: true });
    } catch (error) {
      closeButton.focus();
    }
  }
}

function closeTeacherPortalModals({ restoreFocus = false } = {}) {
  const wasOpen = isAnyTeacherPortalModalOpen();
  getTeacherPortalModalViews().forEach((view) => {
    view.hidden = true;
  });
  document.body.classList.remove("teacher-portal-modal-open");
  const returnFocus = teacherPortalModalReturnFocus;
  teacherPortalModalReturnFocus = null;
  if (wasOpen && restoreFocus && returnFocus && typeof returnFocus.focus === "function") {
    try {
      returnFocus.focus({ preventScroll: true });
    } catch (error) {
      returnFocus.focus();
    }
  }
}

function openTeacherPortalGrupos() {
  const profile = getTeacherProfileByInternalUser(getCurrentInternalUser());
  renderTeacherPortalGruposView(profile);
  openTeacherPortalModal(teacherPortalGruposView, teacherPortalOpenGruposButton);
}

function closeTeacherPortalGrupos() {
  closeTeacherPortalModals({ restoreFocus: true });
}

// "Mis actividades" ya no se muestra como lista abierta en el portal: se abre
// con su botón en la misma ventana que el temario y los grupos (CEO, 11/nov/2026).
function openTeacherPortalActividades() {
  renderTeacherPortalStaticContent();
  openTeacherPortalModal(teacherPortalActividadesView, teacherPortalOpenActividadesButton);
}

function closeTeacherPortalActividades() {
  closeTeacherPortalModals({ restoreFocus: true });
}

function renderTeacherPortalTemarioLauncher(profile) {
  if (!teacherPortalTemarioSummary || !teacherPortalOpenTemarioButton) {
    return;
  }

  const content = window.VeneziaDocenteContent;
  const specialty = profile ? getTeacherOperationalSpecialty(profile) : "";
  const temario = content && specialty ? content.TEMARIOS[specialty] : null;

  if (!profile || !specialty) {
    teacherPortalTemarioSummary.textContent = "Se activa en cuanto tengas un perfil docente con especialidad enlazado.";
    teacherPortalOpenTemarioButton.disabled = true;
    return;
  }

  if (!temario) {
    teacherPortalTemarioSummary.textContent = `El temario de ${toTeacherFacingLabel(specialty)} todavía no está cargado por Dirección.`;
    teacherPortalOpenTemarioButton.disabled = true;
    return;
  }

  teacherPortalTemarioSummary.textContent = `${temario.curso} · ${temario.duracion} · ${temario.totalClases} clases`;
  teacherPortalOpenTemarioButton.disabled = false;
}

function renderTeacherPortalTemarioView(profile) {
  const content = window.VeneziaDocenteContent;
  const specialty = profile ? getTeacherOperationalSpecialty(profile) : "";
  const temario = content && specialty ? content.TEMARIOS[specialty] : null;

  if (!teacherPortalTemarioClases) {
    return;
  }

  if (!temario) {
    teacherPortalTemarioTitle.textContent = "Temario";
    teacherPortalTemarioMeta.textContent = "";
    teacherPortalTemarioDescripcion.textContent = "";
    teacherPortalTemarioClases.innerHTML =
      '<p class="teacher-portal-temario-pendiente">Este temario todavía no está disponible.</p>';
    teacherPortalTemarioObjetivoPanel.hidden = true;
    return;
  }

  teacherPortalTemarioTitle.textContent = temario.curso;
  teacherPortalTemarioMeta.textContent = `${temario.duracion} · ${temario.totalClases} clases · Formación teórico-práctica`;
  teacherPortalTemarioDescripcion.textContent = temario.descripcion;

  teacherPortalTemarioClases.innerHTML = temario.clases
    .map(
      (clase) => `
        <article class="teacher-portal-clase-card">
          <div class="teacher-portal-clase-header">
            <span class="teacher-portal-clase-numero">${escapeHtml(String(clase.numero).padStart(2, "0"))}</span>
            <h4 class="teacher-portal-clase-titulo">Clase ${escapeHtml(String(clase.numero))} · ${escapeHtml(clase.titulo)}</h4>
          </div>
          ${clase.secciones
            .map(
              (seccion) => `
                <div class="teacher-portal-clase-seccion">
                  ${seccion.nombre ? `<p class="teacher-portal-clase-seccion-nombre">${escapeHtml(seccion.nombre)}</p>` : ""}
                  <ul>${seccion.items.map((item) => `<li>${escapeHtml(item)}</li>`).join("")}</ul>
                </div>
              `
            )
            .join("")}
        </article>
      `
    )
    .join("");

  if (temario.objetivoFinal) {
    teacherPortalTemarioObjetivo.textContent = temario.objetivoFinal;
    teacherPortalTemarioObjetivoPanel.hidden = false;
  } else {
    teacherPortalTemarioObjetivoPanel.hidden = true;
  }

  renderTeacherPortalTemarioWatermark(profile);
}

// Marca de agua disuasiva sobre el temario: texto institucional genérico
// repetido en diagonal sobre todo el contenido (sin el nombre de la
// maestra). No puede impedir una captura de pantalla (eso lo controla el
// sistema operativo del dispositivo, no la página), pero deja claro que el
// contenido es propiedad del Instituto y no debe compartirse.
function renderTeacherPortalTemarioWatermark() {
  if (!teacherPortalTemarioWatermark) {
    return;
  }
  const stamp = "Instituto Venezia";

  // Patrón repetido vía SVG en vez de una cuadrícula de N tiles fijos: un
  // temario puede medir varios miles de píxeles de alto (24 clases con
  // varias secciones cada una) y una cuadrícula de tamaño fijo se queda
  // corta y deja sin marca de agua la parte de abajo. Un background-image
  // con "repeat" cubre cualquier alto automáticamente.
  const tileWidth = 340;
  const tileHeight = 170;
  const svg =
    `<svg xmlns="http://www.w3.org/2000/svg" width="${tileWidth}" height="${tileHeight}">` +
    `<text x="${tileWidth / 2}" y="${tileHeight / 2}" transform="rotate(-28 ${tileWidth / 2} ${tileHeight / 2})" ` +
    `text-anchor="middle" dominant-baseline="middle" font-family="Manrope, Arial, sans-serif" ` +
    `font-size="15" font-weight="700" fill="#2b2418">${escapeHtml(stamp)}</text></svg>`;
  const dataUrl = `data:image/svg+xml,${encodeURIComponent(svg)}`;

  teacherPortalTemarioWatermark.innerHTML = "";
  teacherPortalTemarioWatermark.style.backgroundImage = `url("${dataUrl}")`;
  teacherPortalTemarioWatermark.style.backgroundRepeat = "repeat";
  teacherPortalTemarioWatermark.style.backgroundSize = `${tileWidth}px ${tileHeight}px`;
}

function openTeacherPortalTemario() {
  const profile = getTeacherProfileByInternalUser(getCurrentInternalUser());
  renderTeacherPortalTemarioView(profile);
  openTeacherPortalModal(teacherPortalTemarioView, teacherPortalOpenTemarioButton);
}

function closeTeacherPortalTemario() {
  closeTeacherPortalModals({ restoreFocus: true });
}

function capitalizeFirstLetter(value) {
  const text = String(value || "").trim();
  return text ? text.charAt(0).toLocaleUpperCase("es-MX") + text.slice(1) : "";
}

// "ALAN CARREON PEREZ" -> "Docente Alan Carreon Perez". Las partículas
// (de, del, la, las, los, y) quedan en minúscula.
function formatTeacherPortalHeroName(fullName) {
  const particles = new Set(["de", "del", "la", "las", "los", "y"]);
  const name = String(fullName || "")
    .trim()
    .toLocaleLowerCase("es-MX")
    .split(/\s+/)
    .filter(Boolean)
    .map((word, index) => (index > 0 && particles.has(word) ? word : capitalizeFirstLetter(word)))
    .join(" ");
  return name ? `Docente ${name}` : "Mi Portal Docente";
}

function renderTeacherPortalDashboard() {
  const user = getCurrentInternalUser();
  const linkedStaff = getLinkedTeacherStaffRecordForUser(user);
  const linkedConfig = getLinkedTeacherConfigForUser(user);
  const profile = getTeacherProfileByInternalUser(user);

  console.info("[Portal Maestras] Render", {
    username: __veneziaGet(user, "username") || "",
    role: __veneziaGet(user, "role") || "",
    currentAccessMode,
    teacherMode: isTeacherInternalUser(user),
    linkedStaffId: __veneziaGet(linkedStaff, "id") || "",
    linkedConfigId: __veneziaGet(linkedConfig, "id") || "",
    profileFound: Boolean(profile),
  });

  if (!user || currentAccessMode !== "teacher") {
    teacherPortalDashboard.hidden = true;
    closeTeacherPortalModals();
    return;
  }

  renderTeacherPortalStaticContent();
  renderTeacherPortalTemarioLauncher(profile);
  renderTeacherPortalGruposLauncher(profile);

  if (!profile) {
    teacherPortalHeroName.textContent = formatTeacherPortalHeroName(user.fullName);
    teacherPortalHeroMeta.textContent = "Tu usuario está activo, pero aún no tiene un perfil docente enlazado en Personal/Docentes.";
    renderInfoList(teacherPortalHeroSummary, [
      { label: "Usuario", value: user.username || "-" },
      { label: "Sucursal", value: user.branch || "-" },
      { label: "Rol", value: toTeacherFacingLabel(user.role) || "-" },
    ]);
    teacherPortalDashboard.hidden = false;
    return;
  }

  // Encabezado limpio (CEO, 11/nov/2026): "Docente + nombre", "Plantel …" y
  // solo Sucursal y Puesto. Se quitaron especialidad, cobertura, periodo,
  // el botón de WhatsApp, los contadores de nómina, "Mi información docente"
  // y "Mis días trabajados" (la nómina se revisa en su propio módulo).
  teacherPortalHeroName.textContent = formatTeacherPortalHeroName(profile.nombreCompleto || user.fullName);
  teacherPortalHeroMeta.textContent = profile.sucursal ? `Plantel ${profile.sucursal}` : "";
  renderInfoList(teacherPortalHeroSummary, [
    { label: "Sucursal", value: profile.sucursal || "-" },
    { label: "Puesto", value: capitalizeFirstLetter(toTeacherFacingLabel(profile.puesto)) || "-" },
  ]);

  teacherPortalDashboard.hidden = false;

  // Si "Mis grupos" está abierta, el refresco solo actualiza su lista;
  // la ventana sigue abierta y en la misma posición de scroll.
  if (isTeacherPortalModalOpen(teacherPortalGruposView)) {
    renderTeacherPortalGruposView(profile);
  }
}

function editFinanceRecord(id) {
  const record = financeRecords.find((item) => item.id === id);
  if (!record) {
    return;
  }

  if (isAltaInscriptionFinanceRecord(record)) {
    alert("Este movimiento proviene de Altas. Modíficalo desde su módulo de origen.");
    return;
  }

  document.getElementById("financeId").value = record.id;
  document.getElementById("financeFecha").value = record.fecha;
  document.getElementById("financeSucursal").value = record.sucursal;
  document.getElementById("financeTipo").value = record.tipo;
  updateFinanceCategories();
  document.getElementById("financeCategoria").value = record.categoria;
  document.getElementById("financeConcepto").value = record.concepto;
  document.getElementById("financeMonto").value = record.monto;
  document.getElementById("financeMetodoPago").value = record.metodoPago;
  document.getElementById("financeObservaciones").value = record.observaciones;
  document.getElementById("financeUsuario").value = record.usuario;
  financeSubmitButton.textContent = "Actualizar movimiento";
  setActiveModule("finanzas");
  scrollWindowToTopCompat();
}

function deleteFinanceRecord(id) {
  const record = financeRecords.find((item) => item.id === id);
  if (record && isAltaInscriptionFinanceRecord(record)) {
    alert("Este movimiento proviene de Altas. Modíficalo desde su módulo de origen.");
    return;
  }

  if (String(id || "").startsWith("payment:") || String(id || "").startsWith("balance-expense:")) {
    alert("Este movimiento proviene de Pagos o Balance. Modíficalo desde su módulo de origen.");
    return;
  }

  dataService.entities.financialMovements.deleteOne(id, { alertOnFailure: false }).then((deleteResult) => {
    financeRecords = deleteResult.records;
    if (!deleteResult.synced) {
      alert("No se pudo eliminar el movimiento en Supabase.");
    }
    renderFinanceTable();
    updateFinanceSummary();
    renderBalanceModule();
    renderDashboard();
  });
  if (document.getElementById("financeId").value === id) {
    resetFinanceForm();
  }
}

function escapeHtml(value) {
  const escapeMap = {
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;",
  };
  return String(value == null ? "" : value).replace(/[&<>"']/g, (character) => escapeMap[character]);
}

function editProspect(id) {
  const prospect = prospects.find((item) => item.id === id);
  if (!prospect) {
    return;
  }

  document.getElementById("prospectId").value = prospect.id;
  document.getElementById("nombre").value = prospect.nombre;
  document.getElementById("telefono").value = prospect.telefono;
  document.getElementById("fechaContacto").value = getProspectDate(prospect);
  document.getElementById("sucursal").value = prospect.sucursal;
  document.getElementById("curso").value = prospect.curso;
  document.getElementById("origen").value = normalizeLeadOrigin(prospect.origen);
  document.getElementById("medio").value = normalizeLeadChannel(prospect.medio, prospect.origen);
  document.getElementById("informacion").value = prospect.informacion;
  document.getElementById("estado").value = normalizeProspectState(prospect.estado, { preserveOperationalState: false });
  const proximoSeguimientoFieldToEdit = document.getElementById("proximoSeguimiento");
  if (proximoSeguimientoFieldToEdit) {
    proximoSeguimientoFieldToEdit.value = prospect.proximoSeguimiento || "";
  }
  document.getElementById("asesoraAsignada").value = prospect.asesoraAsignada || "";
  document.getElementById("temperatura").value = normalizeTemperatureValue(prospect.temperatura);
  document.getElementById("notas").value = prospect.notas;
  // "Plata" ya no se ofrece (CEO, 11/nov/2026), pero un prospecto viejo que
  // lo tenga lo conserva al editarse para no borrarle el dato.
  renderAltaSelectOptions(document.getElementById("accesoInteres"), ALTA_ACCESO_OPTIONS, {
    value: prospect.accesoInteres || "",
    allowLegacy: true,
  });
  syncProspectFollowupField();
  submitButton.textContent = "Actualizar prospecto";
  setActiveModule("crm-prospectos");
  scrollWindowToTopCompat();
}

async function deleteProspect(id) {
  const deleteResult = await dataService.entities.prospects.deleteOne(id);
  prospects = deleteResult.records;
  renderAll();
  if (document.getElementById("prospectId").value === id) {
    resetForm();
  }
}

async function deleteStudentRecord(id) {
  const student = getStudentById(id);
  if (!student) {
    return;
  }

  const startDate = getStudentCourseStartDateValue(student);
  const confirmed = window.confirm(
    `Vas a eliminar a ${student.nombre || "esta alumna"} del módulo Altas.\n\n` +
      "Esta acción puede afectar expediente, pagos, asistencias, acceso Mi Venezia y datos relacionados.\n" +
      "Para preservar consistencia, la alumna se marcará como eliminada y dejará de aparecer en módulos activos, " +
      "pero el historial relacionado no se borrará físicamente.\n\n¿Deseas continuar?"
  );
  if (!confirmed) {
    return;
  }

  const saveResult = await saveStudentRecord({
    ...student,
    fechaInscripcion: startDate,
    fechaInicio: startDate,
    estado: "Eliminada",
    deletedAt: new Date().toISOString(),
    deletedBy: __veneziaGet(getCurrentInternalUser(), "id") || "",
  });

  if (!saveResult.synced) {
    alert("No se pudo marcar la alumna como eliminada en el registro central.");
    return;
  }

  const inscriptionInvalidationResult = await invalidateAltaInscriptionRecordsForStudent(
    id,
    "Alta eliminada desde Altas"
  );

  syncStudentAccessRecords();
  if (document.getElementById("altaStudentId").value === id) {
    resetAltaForm();
  }
  if (currentPortalStudentId === id) {
    dataService.sessions.clearStudent();
    currentPortalStudentId = "";
  }
  renderAll();
  if (!inscriptionInvalidationResult.synced) {
    alert("La alumna quedó eliminada, pero no se pudieron invalidar sus registros de inscripción en Balance.");
    return;
  }
  alert("La alumna quedó marcada como eliminada y se ocultó de los módulos activos.");
}

function getVisibleAttendanceRecordsForStudent(studentId) {
  const student = getStudentById(studentId);
  if (!student) {
    return [];
  }

  const visibleDates = new Set(getStudentAttendanceSessionDates(student).map((session) => session.date));
  return attendanceRecords.filter((record) => record.studentId === studentId && visibleDates.has(record.fecha));
}

async function deleteAttendanceForStudent(studentId) {
  const student = getStudentById(studentId);
  if (!student) {
    return;
  }

  const recordsToDelete = getVisibleAttendanceRecordsForStudent(studentId);
  if (recordsToDelete.length === 0) {
    alert("No hay asistencias visibles para eliminar en el periodo seleccionado.");
    return;
  }

  const confirmed = window.confirm(
    `Se eliminarán ${recordsToDelete.length} registro(s) de asistencia de ${student.nombre || "esta alumna"} ` +
      "del calendario individual visible de la alumna.\n\n¿Deseas continuar?"
  );
  if (!confirmed) {
    return;
  }

  let synced = true;
  for (const record of recordsToDelete) {
    const deleteResult = await dataService.entities.attendance.deleteOne(record.id, { alertOnFailure: false });
    attendanceRecords = deleteResult.synced
      ? await dataService.entities.attendance.getAllPrimary(() => [])
      : deleteResult.records;
    if (!deleteResult.synced) {
      synced = false;
      break;
    }
  }

  renderAttendanceTable();
  updateAttendanceSummary();
  if (selectedAttendanceStudentId === studentId) {
    renderAttendanceHistory(studentId);
  }
  if (activeStudentFileId === studentId) {
    renderStudentFile(studentId);
  }

  if (!synced) {
    alert("No se pudo eliminar toda la asistencia en Supabase.");
  }
}

async function deletePaymentForStudent(studentId) {
  const student = getStudentById(studentId);
  if (!student) {
    return;
  }

  const payment = getPaymentRecord(studentId);
  if (!payment.id) {
    alert("No hay un registro de pago guardado para el periodo seleccionado.");
    return;
  }

  const confirmed = window.confirm(
    `Se eliminará el registro de pago de ${student.nombre || "esta alumna"} para el periodo ${selectedPaymentsMonth}.\n\n¿Deseas continuar?`
  );
  if (!confirmed) {
    return;
  }

  const deleteResult = await dataService.entities.payments.deleteOne(payment.id, { alertOnFailure: false });
  paymentRecords = deleteResult.synced
    ? await dataService.entities.payments.getAllPrimary(() => [])
    : deleteResult.records;

  let financeDeleteSynced = true;
  if (deleteResult.synced) {
    const financeDeleteResult = await deleteLinkedPaymentFinanceRecords(payment.id);
    financeDeleteSynced = financeDeleteResult.synced;
  }

  renderPaymentsTable();
  renderBalanceModule();
  renderFinanceTable();
  updateFinanceSummary();
  updatePaymentsSummary();
  renderDashboard();
  if (activeStudentFileId === studentId) {
    renderStudentFile(studentId);
  }

  if (!deleteResult.synced) {
    alert("No se pudo eliminar el pago en Supabase.");
  } else if (!financeDeleteSynced) {
    alert("El pago se eliminó, pero no se pudo limpiar su ingreso financiero relacionado.");
  }
}

function openWhatsApp(id) {
  const prospect = prospects.find((item) => item.id === id);
  if (!prospect) {
    return;
  }

  const url = getProspectWhatsAppUrl(prospect);
  if (!url) {
    return;
  }

  window.open(url, "_blank", "noopener");
}

async function updateProspectQuickState(id, updates, successMessage = "") {
  const prospect = prospects.find((item) => item.id === id);
  if (!prospect) {
    return;
  }

  const updatedProspect = { ...prospect, ...updates };
  const saveResult = await saveProspectRecord(updatedProspect);
  renderAll();

  if (!saveResult.synced) {
    alert("No se pudo sincronizar el cambio en Supabase. Se conservó sólo en el respaldo local.");
    return;
  }

  if (successMessage) {
    alert(successMessage);
  }
}

function viewProspectHistory(id) {
  const prospect = prospects.find((item) => item.id === id);
  if (!prospect) {
    return;
  }

  alert(getProspectHistorySummary(prospect));
}

function loadProspectIntoAlta(id) {
  const prospect = prospects.find((item) => item.id === id);
  if (!prospect) {
    return;
  }

  document.getElementById("altaStudentId").value = "";
  document.getElementById("altaProspectId").value = prospect.id;
  document.getElementById("altaNombre").value = prospect.nombre;
  document.getElementById("altaTelefono").value = prospect.telefono;
  document.getElementById("altaSucursal").value = prospect.sucursal;
  // El curso del prospecto es texto libre en el CRM: se traduce al curso del
  // catálogo para que quede ya seleccionado (si no se reconoce queda en blanco
  // y la asesora lo elige). Día y horario siempre se eligen en Altas.
  const prospectAltaCurso = resolveAltaCursoFromText(prospect.curso);
  updateAltaCursoOptions(prospectAltaCurso);
  document.getElementById("altaClaveElector").value = "";
  updateAltaAccesoOptions(prospect.accesoInteres || "");
  updateAltaDiaClasesOptions("");
  updateAltaHorarioOptions("");
  document.getElementById("altaDocumentos").value = "";
  renderAltaDocumentChecklist();
  document.getElementById("altaAsesoraInscribio").value = normalizeAdvisorName(prospect.asesoraAsignada);
  altaForm.querySelector('button[type="submit"]').textContent = "Confirmar alta";
  syncAltaAutoFields();
  clearAltaValidation();
  closeAltaConfirmation();
  renderAltaSummary(
    getAltaSummaryData({
      studentCode: document.getElementById("altaStudentCode").value,
      fechaInscripcion: document.getElementById("altaFechaInscripcion").value,
      nombre: prospect.nombre,
      curso: prospectAltaCurso,
      sucursal: prospect.sucursal,
      accesoElegido: document.getElementById("altaAccesoElegido").value,
      horario: document.getElementById("altaHorario").value,
      fechaInicio: document.getElementById("altaFechaInscripcion").value,
      metodoPago: document.getElementById("altaMetodoPago").value,
      cantidadPago: document.getElementById("altaCantidadPago").value,
      portalUser: document.getElementById("altaPortalUser").value,
      portalPassword: document.getElementById("altaPassword").value,
    })
  );
  setActiveModule("altas");
  scrollWindowToTopCompat();
}

function setActiveModule(module) {
  const previousModule = activeModule;
  const currentUser = getCurrentInternalUser();
  if (currentAccessMode !== "student" && shouldForceTeacherPortalAccess(currentUser) && currentAccessMode !== "teacher") {
    console.info("[Portal Maestras] Forzando modo teacher al activar módulo", {
      username: __veneziaGet(currentUser, "username") || "",
      role: __veneziaGet(currentUser, "role") || "",
      requestedModule: module,
      previousMode: currentAccessMode,
    });
    currentAccessMode = "teacher";
  }

  const allowedModule =
    currentAccessMode === "student"
      ? "mi-venezia"
      : currentAccessMode === "teacher"
        ? "portal-maestras"
      : currentAccessMode === "access-selector"
        ? "access-selector"
      : currentAccessMode === "internal"
        ? hasInternalAccess(module)
          ? module
          : getDefaultModuleForCurrentContext()
        : "web-venezia";

  activeModule = allowedModule;
  if (allowedModule === "crm-prospectos" && previousModule !== "crm-prospectos") {
    crmProspectsTableExpanded = false;
    renderTable();
  }
  if (allowedModule === "asistencias" && previousModule !== "asistencias") {
    attendanceTableExpanded = false;
    renderAttendanceTable();
  }
  if (allowedModule === "pagos" && previousModule !== "pagos") {
    paymentsTableExpanded = false;
    renderPaymentsTable();
    void refreshSharedSupabaseState({ force: true, render: false }).then(() => {
      if (activeModule !== "pagos") {
        return;
      }
      renderPaymentsTable();
      updatePaymentsSummary();
      renderBalanceModule();
      renderFinanceTable();
      updateFinanceSummary();
    });
  }

  Object.entries(moduleSections).forEach(([key, section]) => {
    section.classList.toggle("active", key === allowedModule);
  });

  navItems.forEach((navItem) => {
    navItem.classList.toggle("active", navItem.dataset.module === allowedModule);
  });

  const badgeMap = {
    dashboard: "Dashboard",
    "crm-prospectos": "CRM Prospectos",
    altas: "Altas",
    asistencias: "Asistencias",
    maestras: "Docentes",
    pagos: "Pagos",
    balance: "Balance",
    finanzas: "Finanzas",
    "usuarios-accesos": "Usuarios y accesos",
    personal: "Personal",
    "mi-venezia": "Mi Venezia",
    "portal-maestras": "Portal Docente",
    "access-selector": "Selección de acceso",
    "web-venezia": "Web Venezia",
  };

  moduleBadge.textContent = badgeMap[allowedModule] || "Venezia One";
  document.body.classList.toggle(
    "student-portal-active",
    currentAccessMode === "student" && allowedModule === "mi-venezia"
  );
  document.body.classList.toggle(
    "teacher-portal-active",
    currentAccessMode === "teacher" && allowedModule === "portal-maestras"
  );

  if (currentAccessMode === "teacher" || allowedModule === "portal-maestras") {
    console.info("[Portal Maestras] Activando sección", {
      requestedModule: module,
      allowedModule,
      currentAccessMode,
      sectionActive: __veneziaGet(moduleSections["portal-maestras"], "classList").contains("active") || false,
    });
  }

  markVeneziaVisibleUiReady(`setActiveModule:${allowedModule}`);
}

function renderAll() {
  applyBranchRestrictionsToUI();
  renderAccessSelector();
  populateStaffLinkedUsers();
  renderDashboard();
  renderTable();
  renderPendingAltas();
  renderAltaHistory();
  populateAttendanceFilters();
  renderTeachersModule();
  if (getAllowedBranch()) {
    attendanceSucursalFilter.value = getAllowedBranch();
  }
  renderAttendanceTable();
  updateAttendanceSummary();
  renderPaymentsTable();
  updatePaymentsSummary();
  renderBalanceModule();
  renderFinanceTable();
  updateFinanceSummary();
  renderInternalUsersTable();
  renderStaffTable();
  renderDirectorAvisosAdminTable();
  syncStudentAccessRecords();
  if (activeStudentFileId) {
    renderStudentFile(activeStudentFileId);
  }
  renderMiVeneziaDashboard();
  renderTeacherPortalDashboard();
  renderWebCourses();
  renderWebWhatsappLinks();
  renderWebScholarshipSection();
  if (selectedAttendanceStudentId) {
    renderAttendanceHistory(selectedAttendanceStudentId);
  }
}

form.addEventListener("submit", async (event) => {
  event.preventDefault();
  const formData = getFormData();
  if (!formData) {
    return;
  }
  const saveResult = await saveProspectRecord(formData);
  if (!saveResult.synced) {
    renderAll();
    alert("No se pudo guardar la prospecta en Supabase. Se conservó sólo en el respaldo local.");
    return;
  }
  renderAll();
  resetForm();
});

// ---------- Altas: ventana "Cambiar de grupo" (CEO, 14/nov/2026) ----------
const GROUP_CHANGE_DAY_OPTIONS = ["Martes y Miércoles", "Jueves", "Viernes", "Sábado", "Domingo", "Entre semana"];
const WEEKDAY_NAMES_ES = ["Domingo", "Lunes", "Martes", "Miércoles", "Jueves", "Viernes", "Sábado"];
let groupChangeStudentId = "";

function formatGroupChangeDate(dateValue) {
  const match = String(dateValue || "").match(/^(\d{4})-(\d{2})-(\d{2})$/);
  return match ? `${match[3]}/${match[2]}/${match[1]}` : String(dateValue || "-");
}

function getWeekdayNameForDate(dateValue) {
  const date = new Date(`${dateValue}T12:00:00`);
  return Number.isNaN(date.getTime()) ? "" : WEEKDAY_NAMES_ES[date.getDay()];
}

function getAllAltaScheduleOptions() {
  return [...new Set(ALTA_COURSE_CATALOG.flatMap((course) => course.schedule.flatMap((day) => day.horarios)))];
}

function getGroupChangeNewDayOptions(student) {
  const entry = getAltaCourseEntry(__veneziaGet(student, "curso"));
  return entry ? entry.schedule.map((day) => day.dia) : GROUP_CHANGE_DAY_OPTIONS;
}

function getGroupChangeScheduleOptions(student, day) {
  const entry = getAltaCourseEntry(__veneziaGet(student, "curso"));
  const dayEntry = entry ? entry.schedule.find((item) => item.dia === day) : null;
  return dayEntry ? dayEntry.horarios : getAllAltaScheduleOptions();
}

function fillGroupChangeSelect(select, values, value) {
  if (!select) {
    return;
  }
  const options = [...new Set([...(values || []), value].filter(Boolean))];
  select.innerHTML = ['<option value="">Selecciona una opcion</option>']
    .concat(options.map((option) => `<option value="${escapeHtml(option)}">${escapeHtml(option)}</option>`))
    .join("");
  select.value = value && options.includes(value) ? value : "";
}

function countVisibleAttendances(calendar) {
  return calendar.filter((session) => session.record).length;
}

// Asistencias guardadas cuya fecha ya no coincide con ninguna clase del
// calendario (por ejemplo, alguien cambió el día directo en Altas).
function getStudentOrphanAttendanceRecords(student) {
  const calendarDates = new Set(getStudentAttendanceCalendar(student).map((session) => session.date));
  return attendanceRecords.filter((record) => record.studentId === student.id && record.fecha && !calendarDates.has(record.fecha));
}

function getMostCommonWeekday(records) {
  const counts = new Map();
  records.forEach((record) => {
    const name = getWeekdayNameForDate(record.fecha);
    if (name) {
      counts.set(name, (counts.get(name) || 0) + 1);
    }
  });
  return [...counts.entries()].sort((left, right) => right[1] - left[1])[0]?.[0] || "";
}

function getDefaultGroupChangeFromClass(student) {
  const today = getCurrentMexicoDateValue();
  const pastSessions = getStudentAttendanceReferenceSessions(student).filter((session) => session.date && session.date < today).length;
  return Math.max(2, pastSessions + 1);
}

function getGroupChangeCandidate() {
  const student = students.find((item) => item.id === groupChangeStudentId);
  const errors = [];
  if (!student) {
    return { errors: ["No se encontró a la alumna."] };
  }
  const value = (id) => String((document.getElementById(id) || {}).value || "").trim();
  const change = {
    fromClass: Number(value("groupChangeFromClass")),
    startDate: value("groupChangeStartDate"),
    previousDay: value("groupChangePrevDay"),
    previousSchedule: value("groupChangePrevSchedule"),
    day: value("groupChangeNewDay"),
    schedule: value("groupChangeNewSchedule"),
  };
  const existingChanges = getStudentGroupChanges(student);
  const totalClasses = getStudentExpectedSessionCount(student);
  const lastExisting = existingChanges[existingChanges.length - 1];

  if (!change.previousDay || !change.previousSchedule) errors.push("Elige el día y horario del grupo anterior.");
  if (!change.day || !change.schedule) errors.push("Elige el día y horario del nuevo grupo.");
  if (change.previousDay === change.day && change.previousSchedule === change.schedule) errors.push("El nuevo grupo es igual al anterior.");
  if (!Number.isInteger(change.fromClass) || change.fromClass < 2 || change.fromClass > totalClasses) {
    errors.push(`La clase desde la que cambia debe ser entre 2 y ${totalClasses}.`);
  } else if (lastExisting && change.fromClass <= lastExisting.fromClass) {
    errors.push(`Ya tiene un cambio desde la clase ${lastExisting.fromClass}; el nuevo debe ser después.`);
  }
  if (!/^\d{4}-\d{2}-\d{2}$/.test(change.startDate)) {
    errors.push("Elige la fecha de su primera clase en el nuevo grupo.");
  } else if (change.day && alignDateToSelectedClassDay(change.startDate, change.day) !== change.startDate) {
    errors.push(`La fecha ${formatGroupChangeDate(change.startDate)} no cae en ${change.day}.`);
  }

  const candidate = {
    ...student,
    diaClases: change.day || student.diaClases,
    horario: change.schedule || student.horario,
    cambiosGrupo: serializeStudentGroupChanges([...existingChanges, change]),
  };
  const candidateCalendar = errors.length ? [] : getStudentAttendanceCalendar(candidate);
  if (!errors.length) {
    const previousClass = candidateCalendar[change.fromClass - 2];
    if (previousClass && previousClass.date >= change.startDate) {
      errors.push(
        `La fecha del nuevo grupo debe ser después de su clase ${change.fromClass - 1} (${formatGroupChangeDate(previousClass.date)}).`
      );
    }
  }
  return { student, change, candidate, candidateCalendar, errors };
}

function renderGroupChangePreview() {
  const preview = document.getElementById("groupChangePreview");
  const feedback = document.getElementById("groupChangeFeedback");
  if (!preview) {
    return;
  }
  const { student, change, candidateCalendar, errors } = getGroupChangeCandidate();
  if (feedback) {
    feedback.textContent = "";
    feedback.className = "alta-group-change-feedback";
  }
  if (!student) {
    preview.innerHTML = "";
    return;
  }
  if (errors.length) {
    preview.innerHTML = `<ul class="alta-group-change-errors">${errors.map((error) => `<li>${escapeHtml(error)}</li>`).join("")}</ul>`;
    return;
  }
  const currentVisible = countVisibleAttendances(getStudentAttendanceCalendar(student));
  const nextVisible = countVisibleAttendances(candidateCalendar);
  const firstRow = Math.max(0, change.fromClass - 4);
  const rows = candidateCalendar.slice(firstRow, change.fromClass + 2);
  preview.innerHTML = `
    <p class="alta-group-change-summary">Así quedarían sus clases. Asistencias que se ven: <strong>${currentVisible}</strong> hoy → <strong>${nextVisible}</strong> con el cambio.</p>
    <table class="alta-group-change-table">
      <tbody>
        ${rows
          .map((session, index) => {
            const isNew = firstRow + index + 1 >= change.fromClass;
            return `<tr class="${isNew ? "is-new" : "is-old"}">
              <td>${escapeHtml(session.classLabel)}</td>
              <td>${escapeHtml(getWeekdayNameForDate(session.date))} ${escapeHtml(formatGroupChangeDate(session.date))}</td>
              <td>${escapeHtml(session.record ? session.record.estado || session.resultLabel : "Pendiente")}</td>
              <td>${isNew ? escapeHtml(`${change.day} · ${change.schedule}`) : escapeHtml(`${change.previousDay} · ${change.previousSchedule}`)}</td>
            </tr>`;
          })
          .join("")}
      </tbody>
    </table>`;
}

function renderAltaGroupChangeBox(student) {
  const box = document.getElementById("altaGroupChangeBox");
  if (!box) {
    return;
  }
  closeGroupChangePanel();
  groupChangeStudentId = student ? student.id : "";
  box.hidden = !student;
  if (!student) {
    return;
  }
  const current = document.getElementById("altaGroupChangeCurrent");
  if (current) {
    current.textContent = `Grupo actual: ${student.diaClases || "sin día"} · ${student.horario || "sin horario"}`;
  }
  const history = document.getElementById("altaGroupChangeHistory");
  const changes = getStudentGroupChanges(student);
  if (history) {
    history.hidden = changes.length === 0;
    history.innerHTML = changes
      .map(
        (change) =>
          `<li>Desde la clase ${change.fromClass} (${escapeHtml(formatGroupChangeDate(change.startDate))}): ${escapeHtml(
            `${change.previousDay} ${change.previousSchedule}`
          )} → ${escapeHtml(`${change.day} ${change.schedule}`)}</li>`
      )
      .join("");
  }
  const warning = document.getElementById("altaGroupChangeWarning");
  const orphans = getStudentOrphanAttendanceRecords(student);
  if (warning) {
    warning.hidden = orphans.length === 0;
    warning.textContent = orphans.length
      ? `Ojo: tiene ${orphans.length} asistencia(s) en ${getMostCommonWeekday(orphans).toLowerCase() || "otro día"} que no cuadran con su día actual. Si ya se le cambió el día antes, regístralo con "Cambiar de grupo" eligiendo ese día como grupo anterior.`
      : "";
  }
}

function openGroupChangePanel() {
  const student = students.find((item) => item.id === groupChangeStudentId);
  const panel = document.getElementById("altaGroupChangePanel");
  if (!student || !panel) {
    return;
  }
  const changes = getStudentGroupChanges(student);
  const orphans = getStudentOrphanAttendanceRecords(student);
  const orphanWeekday = changes.length ? "" : getMostCommonWeekday(orphans);
  const previousDay = orphanWeekday || student.diaClases || "";
  fillGroupChangeSelect(document.getElementById("groupChangePrevDay"), GROUP_CHANGE_DAY_OPTIONS, previousDay);
  // Con asistencias en otro día no sabemos su horario anterior: se deja para elegirlo.
  fillGroupChangeSelect(document.getElementById("groupChangePrevSchedule"), getAllAltaScheduleOptions(), orphanWeekday ? "" : student.horario || "");
  const newDay = orphanWeekday ? student.diaClases || "" : "";
  fillGroupChangeSelect(document.getElementById("groupChangeNewDay"), getGroupChangeNewDayOptions(student), newDay);
  fillGroupChangeSelect(
    document.getElementById("groupChangeNewSchedule"),
    getGroupChangeScheduleOptions(student, newDay),
    orphanWeekday ? student.horario || "" : ""
  );
  // Si sus asistencias quedaron en otro día (cambio hecho directo en Altas),
  // el nuevo grupo empieza después de su última asistencia registrada.
  document.getElementById("groupChangeFromClass").value = String(
    orphanWeekday ? Math.max(2, orphans.length + 1) : getDefaultGroupChangeFromClass(student)
  );
  document.getElementById("groupChangeStartDate").value = newDay ? alignDateToSelectedClassDay(getCurrentMexicoDateValue(), newDay) : "";
  panel.hidden = false;
  renderGroupChangePreview();
}

function closeGroupChangePanel() {
  const panel = document.getElementById("altaGroupChangePanel");
  if (panel) {
    panel.hidden = true;
  }
}

function handleGroupChangeNewDay() {
  const student = students.find((item) => item.id === groupChangeStudentId);
  const day = String((document.getElementById("groupChangeNewDay") || {}).value || "");
  fillGroupChangeSelect(document.getElementById("groupChangeNewSchedule"), getGroupChangeScheduleOptions(student, day), "");
  document.getElementById("groupChangeStartDate").value = day ? alignDateToSelectedClassDay(getCurrentMexicoDateValue(), day) : "";
  renderGroupChangePreview();
}

async function saveGroupChange() {
  const feedback = document.getElementById("groupChangeFeedback");
  const saveButton = document.getElementById("groupChangeSaveButton");
  const { student, candidate, errors } = getGroupChangeCandidate();
  if (errors.length || !candidate) {
    renderGroupChangePreview();
    return;
  }
  if (saveButton) saveButton.disabled = true;
  if (feedback) feedback.textContent = "Guardando cambio de grupo...";
  const result = await saveStudentRecord(candidate);
  if (saveButton) saveButton.disabled = false;
  if (!result.synced) {
    if (feedback) {
      feedback.textContent = "No se pudo guardar el cambio de grupo. No se aplicó nada; intenta de nuevo.";
      feedback.className = "alta-group-change-feedback is-error";
    }
    return;
  }
  await refreshSharedSupabaseState({ force: true, render: false });
  renderAll();
  loadStudentIntoAlta(student.id);
  const refreshedFeedback = document.getElementById("altaGroupChangeCurrent");
  if (refreshedFeedback) {
    refreshedFeedback.textContent += " · Cambio de grupo guardado ✓";
  }
}

// Cambiar el día directo en Altas a una alumna que ya tiene asistencias
// desacomoda todo su calendario (le pasó a Brayan Arturo). Se pide usar
// "Cambiar de grupo". Corregir el horario dentro del mismo día sí se permite.
function getBlockedAltaDayChangeMessage(altaData) {
  const existing = students.find((student) => student.id === altaData.id);
  if (!existing || !String(document.getElementById("altaStudentId").value || "").trim()) {
    return "";
  }
  const sameDay = normalizeLooseText(existing.diaClases) === normalizeLooseText(altaData.diaClases);
  const hasAttendance = attendanceRecords.some((record) => record.studentId === existing.id);
  if (sameDay || !hasAttendance) {
    return "";
  }
  return 'Esta alumna ya tiene clases registradas. Para cambiarla de día usa el botón "Cambiar de grupo" (más abajo), así conserva sus asistencias y sus fechas de pago.';
}

async function finalizeAltaSubmission(altaData) {
  const isEditingExistingStudent = Boolean(document.getElementById("altaStudentId").value);
  const previousStudentRecord = students.find((student) => student.id === altaData.id) || null;
  console.log("ALTA -> students payload", {
    id: altaData.id,
    full_name: altaData.nombre || "",
    phone: altaData.telefono || "",
    branch: altaData.sucursal || "",
    course: altaData.curso || "",
    schedule: altaData.horario || "",
    start_date: altaData.fechaInicio || null,
    access_selected: altaData.accesoElegido || "",
    password: altaData.portalPassword || "",
    status: altaData.estado || "Activa",
    source_prospect_id: altaData.prospectId || null,
    notes: altaData.observaciones || "",
    created_at: altaData.createdAt || null,
  });
  const studentSaveResult = await saveStudentRecord(altaData);
  console.log("ALTA -> students result", studentSaveResult);
  if (!studentSaveResult.synced) {
    renderAll();
    alert("No se pudo guardar la alta en el registro central. No se aplicó el cambio.");
    return;
  }

  const inscriptionFinanceSyncResult = await syncAltaInscriptionFinanceDelta(
    previousStudentRecord,
    studentSaveResult.record || altaData
  );

  prospects = prospects.map((prospect) =>
    prospect.id === altaData.prospectId
      ? {
          ...prospect,
          estado: "Alta completada",
          fechaInscripcion: altaData.fechaInscripcion || prospect.fechaInscripcion || formatDateForInput(new Date()),
        }
      : prospect
  );

  const updatedProspect = prospects.find((prospect) => prospect.id === altaData.prospectId);
  if (updatedProspect) {
    console.log("ALTA -> prospect status update", {
      prospectId: updatedProspect.id,
      estado: updatedProspect.estado,
    });
    const prospectSaveResult = await saveProspectRecord(updatedProspect);
    if (!prospectSaveResult.synced) {
      renderAll();
      alert("La alta se guardó, pero no se pudo actualizar la prospecta en Supabase. Se conservó sólo en el respaldo local.");
      return;
    }
  }
  await refreshSharedSupabaseState({ force: true, render: false });
  syncStudentAccessRecords();
  renderAll();
  resetAltaForm();
  if (!inscriptionFinanceSyncResult.synced) {
    alert(
      `${
        isEditingExistingStudent ? "La alta se actualizó" : "La alta se guardó"
      }, pero no se pudo sincronizar el movimiento incremental de inscripción en Balance.`
    );
    return;
  }
  alert(isEditingExistingStudent ? "Alta actualizada correctamente." : "Alta guardada correctamente.");
}

altaForm.addEventListener("submit", async (event) => {
  event.preventDefault();
  await refreshSharedSupabaseState({ force: true, render: false });
  const altaData = getAltaFormData();
  const validationErrors = getAltaValidationErrors(altaData);
  const blockedDayChangeMessage = getBlockedAltaDayChangeMessage(altaData);
  if (blockedDayChangeMessage) {
    showAltaValidation(blockedDayChangeMessage);
    closeAltaConfirmation();
    return;
  }

  renderAltaSummary(getAltaSummaryData(altaData));

  if (validationErrors.length > 0) {
    showAltaValidation(`Completa los campos obligatorios antes de continuar: ${validationErrors.join(", ")}.`);
    closeAltaConfirmation();
    return;
  }

  clearAltaValidation();
  openAltaConfirmation(altaData);
});

if (document.getElementById("altaGroupChangeOpenButton")) {
  document.getElementById("altaGroupChangeOpenButton").addEventListener("click", openGroupChangePanel);
  document.getElementById("groupChangeCancelButton").addEventListener("click", closeGroupChangePanel);
  document.getElementById("groupChangeSaveButton").addEventListener("click", () => {
    void saveGroupChange();
  });
  document.getElementById("groupChangeNewDay").addEventListener("change", handleGroupChangeNewDay);
  ["groupChangePrevDay", "groupChangePrevSchedule", "groupChangeNewSchedule", "groupChangeFromClass", "groupChangeStartDate"].forEach((id) => {
    document.getElementById(id).addEventListener("input", renderGroupChangePreview);
    document.getElementById(id).addEventListener("change", renderGroupChangePreview);
  });
}

internalLoginForm.addEventListener("submit", async (event) => {
  event.preventDefault();
  internalLoginError.hidden = true;
  // Supabase-based module:
  // refresh internal users before login validation.
  internalUsers = await dataService.entities.internalUsers.getAllPrimary();
  await normalizeInternalUsers();
  const formData = new FormData(internalLoginForm);
  const username = String(formData.get("login") || "").trim();
  const password = String(formData.get("password") || "");
  if (!internalLoginError.dataset.defaultText) {
    internalLoginError.dataset.defaultText = internalLoginError.textContent;
  }
  internalLoginError.textContent = internalLoginError.dataset.defaultText;
  const isLoginCandidate = (item) => item.username === username && item.status === "Activo" && item.role !== "Alumna";
  let user = null;
  const serverCheck = await callVeneziaSecurityRpc("venezia_verify_staff_login", {
    p_username: username,
    p_password: password,
  });
  if (serverCheck.unavailable) {
    user = internalUsers.find((item) => isLoginCandidate(item) && item.password === password) || null;
  } else if (serverCheck.data && serverCheck.data.ok) {
    user = internalUsers.find((item) => String(item.id) === String(serverCheck.data.user_id) && isLoginCandidate(item)) || null;
  } else if (serverCheck.data && serverCheck.data.reason === "locked") {
    internalLoginError.textContent = "Demasiados intentos con este usuario. Espera 15 minutos y vuelve a intentar.";
  } else if (serverCheck.error) {
    console.error("[Login] No se pudo validar con la base de datos.", serverCheck.error);
    internalLoginError.textContent = "No se pudo validar el acceso. Revisa tu internet e intenta de nuevo.";
  }

  if (!user) {
    internalLoginError.hidden = false;
    return;
  }

  console.debug("[Permisos] Login encontrado", {
    id: user.id,
    username: user.username,
    role: user.role,
    permissionsBeforeSession: user.permissions || [],
  });

  const teacherMode = isTeacherInternalUser(user);
  console.info("[Portal Maestras] Login encontrado", {
    username: user.username,
    role: user.role,
    teacherMode,
    linkedStaffId: __veneziaGet(getLinkedTeacherStaffRecordForUser(user), "id") || "",
    linkedConfigId: __veneziaGet(getLinkedTeacherConfigForUser(user), "id") || "",
  });

  activeModule = "web-venezia";
  currentInternalUserId = user.id;
  currentAccessMode = shouldShowAccessSelector(user)
    ? "access-selector"
    : teacherMode
      ? "teacher"
      : "internal";
  publicAccessPanelOpen = false;
  dataService.sessions.setInternal(user.id);
  updateSessionUI();
  renderAll();
  console.debug("[Permisos] Login aplicado", {
    id: user.id,
    username: user.username,
    permissionsAfterSession: __veneziaGet(getCurrentInternalUser(), "permissions") || [],
  });
  const targetModule = getDefaultModuleForCurrentContext();
  console.info("[Portal Maestras] Redirección post-login", {
    username: user.username,
    role: user.role,
    teacherMode,
    targetModule,
  });
  setActiveModule(targetModule);
  internalLoginForm.reset();
});

internalUserForm.addEventListener("submit", async (event) => {
  event.preventDefault();
  if (__veneziaGet(getCurrentInternalUser(), "role") !== "Director General") {
    alert("Sólo Director General puede gestionar usuarios.");
    return;
  }

  const userData = getInternalUserFormData();
  const existingUser = internalUsers.find((user) => user.id === userData.id);
  if (
    !isAllBranchesScope(userData.branch) &&
    !isSystemBranchAllowedForSave(userData.branch, __veneziaGet(existingUser, "branch"))
  ) {
    alert("Selecciona una sucursal activa para el usuario.");
    return;
  }
  const existingIndex = internalUsers.findIndex((user) => user.id === userData.id);

  if (existingIndex >= 0) {
    internalUsers[existingIndex] = userData;
  } else {
    internalUsers.unshift(userData);
  }

  await saveInternalUsers();
  if (currentInternalUserId === userData.id) {
    const currentUser = getCurrentInternalUser();
    if (!currentUser || currentUser.status !== "Activo") {
      logoutInternalSession();
      return;
    }
    updateSessionUI();
  }
  renderAll();
  setActiveModule(getDefaultModuleForCurrentContext());
  resetInternalUserForm();
});

staffForm.addEventListener("submit", async (event) => {
  event.preventDefault();
  const staffData = getStaffFormData();
  const existingStaffRecord = staffRecords.find((record) => record.id === staffData.id);
  if (!isSystemBranchAllowedForSave(staffData.sucursal, __veneziaGet(existingStaffRecord, "sucursal"))) {
    alert("Selecciona una sucursal activa para el personal.");
    return;
  }
  const internalAccessResult = await syncStaffInternalAccess(staffData);
  staffData.linkedUserId = internalAccessResult.record.id;
  const saveResult = await saveStaffRecord(staffData);
  if (!saveResult.synced) {
    renderStaffTable();
    alert("No se pudo guardar el personal en Supabase. Se conservó sólo en el respaldo local.");
    return;
  }

  if (!internalAccessResult.synced) {
    renderAll();
    resetStaffForm();
    alert("El personal se guardó, pero la cuenta interna sólo quedó en el respaldo local.");
    return;
  }

  renderAll();
  resetStaffForm();
});

if (directorAvisoForm) {
  directorAvisoForm.addEventListener("submit", handleDirectorAvisoSubmit);
}
if (directorAvisosTableBody) {
  directorAvisosTableBody.addEventListener("click", handleDirectorAvisoDeleteClick);
}

teacherForm.addEventListener("submit", async (event) => {
  event.preventDefault();
  const teacherData = getTeacherFormData();
  const selectedStaff = staffRecords.find((record) => record.id === teacherStaffId.value) || null;
  const isEditingExistingTeacher = Boolean(selectedStaff && getTeacherConfigForStaffRecord(selectedStaff));

  if (!teacherData || !teacherData.staffId || !teacherData.especialidad) {
    alert("Selecciona a una persona desde Personal y define la especialidad docente.");
    return;
  }

  await saveTeacherRecord(teacherData);
  renderAll();
  resetTeacherForm();
  alert(isEditingExistingTeacher ? "Configuración docente actualizada correctamente." : "Configuración docente guardada correctamente.");
});

teacherAttendanceForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const attendanceData = getTeacherAttendanceFormData();
  const existingTeacherAttendance = teacherAttendanceRecords.find((record) => record.id === attendanceData.id);
  const isUpdatingExistingRecord = teacherAttendanceRecords.some(
    (record) =>
      record.id === attendanceData.id ||
      (record.teacherId === attendanceData.teacherId && record.fecha === attendanceData.fecha)
  );

  if (!attendanceData.teacherId || !attendanceData.fecha || !attendanceData.turno || !attendanceData.estatus) {
    alert("Completa fecha, maestra, turno y estatus para guardar la asistencia laboral.");
    return;
  }

  if (!isSystemBranchAllowedForSave(attendanceData.sucursal, __veneziaGet(existingTeacherAttendance, "sucursal"))) {
    alert("Selecciona una sucursal activa para registrar asistencia de maestras.");
    return;
  }

  saveTeacherAttendanceRecord(attendanceData);
  renderTeachersModule();
  resetTeacherAttendanceForm();
  alert(
    isUpdatingExistingRecord
      ? "La asistencia laboral se actualizó sobre la fecha existente."
      : "La asistencia laboral se guardó correctamente."
  );
});

if (teacherPaymentForm) {
  teacherPaymentForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const paymentData = getTeacherPaymentFormData();
    if (!paymentData) {
      return;
    }

    const isUpdatingExistingPayment = teacherPaymentRecords.some((record) => record.id === paymentData.id);

    if (
      !paymentData.teacherId ||
      !paymentData.sucursal ||
      !paymentData.especialidadOperativa ||
      !paymentData.turno ||
      !paymentData.fechaPago ||
      !paymentData.periodMonth ||
      !paymentData.fortnight ||
      !Number.isFinite(paymentData.montoPagado) ||
      paymentData.montoPagado <= 0 ||
      !paymentData.metodoPago
    ) {
      alert("Completa maestra, sucursal, especialidad operativa, turno, fecha, periodo, quincena, monto y método de pago para registrar el pago real.");
      return;
    }

    saveTeacherPaymentRecord(paymentData);
    renderTeachersModule();
    resetTeacherPaymentForm();
    alert(isUpdatingExistingPayment ? "El pago real se actualizó correctamente." : "El pago real se guardó correctamente.");
  });
}

function bindMiVeneziaOpenButton(button, source) {
  if (!button) {
    return;
  }

  const openPortal = (event) => {
    if (event) {
      event.preventDefault();
      event.stopPropagation();
    }
    openMiVeneziaPortal(source);
  };

  button.addEventListener("click", openPortal);
  button.addEventListener(
    "touchend",
    (event) => {
      openPortal(event);
    },
    { passive: false }
  );
}

bindMiVeneziaOpenButton(openStudentPortalButton, "access-panel");
bindMiVeneziaOpenButton(publicStudentAccessButton, "public-header");
bindMiVeneziaOpenButton(footerStudentAccessButton, "public-footer");

function getMiVeneziaLoginSubmitTrigger(target) {
  if (!target || !miVeneziaLoginForm || typeof target.closest !== "function") {
    return null;
  }

  const button = target.closest('button[type="submit"]');
  return button && miVeneziaLoginForm.contains(button) ? button : null;
}

function getMiVeneziaLoginEventLabel(event, source) {
  const type = event && event.type ? event.type : "";
  if (type === "click") {
    return "evento click recibido";
  }
  if (type === "touchend") {
    return "evento touchend recibido";
  }
  if (type === "submit") {
    return "submit recibido";
  }
  return "evento recibido";
}

function applyMiVeneziaLoginImmediateFeedback(trigger = null) {
  if (trigger && !trigger.dataset.defaultLabel) {
    trigger.dataset.defaultLabel = trigger.textContent || "Ingresar";
  }
  setMiVeneziaLoginSubmitState(true, "Validando...");
  setMiVeneziaLoginFeedback("Validando acceso...", "info");
}

async function handleMiVeneziaLoginAttempt(event, source = "submit") {
  if (event) {
    event.preventDefault();
    event.stopPropagation();
  }

  const trigger = getMiVeneziaLoginSubmitTrigger(__veneziaGet(event, "target")) || miVeneziaLoginSubmitButton;
  const now = Date.now();
  if (now - miVeneziaLastLoginAttemptAt < 650) {
    appendMiVeneziaLoginDebug("envío ignorado", `evento duplicado (${source})`);
    return;
  }
  miVeneziaLastLoginAttemptAt = now;

  if (miVeneziaLoginAttemptInProgress) {
    appendMiVeneziaLoginDebug("envío ignorado", "ya hay una validación en curso");
    return;
  }

  applyMiVeneziaLoginImmediateFeedback(trigger);
  miVeneziaLoginAttemptInProgress = true;
  setMiVeneziaLoginSubmitState(true, "Validando...");
  setMiVeneziaLoginFeedback("Validando acceso...", "info");
  clearMiVeneziaRuntimeError();
  resetMiVeneziaLoginDebug();
  appendMiVeneziaLoginDebug(getMiVeneziaLoginEventLabel(event, source), source);
  appendMiVeneziaLoginDebug("handler iniciado", "handleMiVeneziaLoginAttempt");
  appendMiVeneziaLoginDebug("botón encontrado", trigger ? "sí" : "no");
  appendMiVeneziaLoginDebug("feedback aplicado", "Validando acceso...");

  let accessWasValidated = false;

  try {
    const { login, password } = getMiVeneziaLoginFormValues();
    const loginDebug = {};
    appendMiVeneziaLoginDebug("usuario capturado", login || "(vacío)");
    appendMiVeneziaLoginDebug("usuario normalizado", normalizeStudentPortalLoginIdentifier(login) || "(vacío)");
    appendMiVeneziaLoginDebug("contraseña capturada", `longitud ${password.length}`);

    if (!login || !password) {
      setMiVeneziaLoginFeedback("Ingresa tu usuario y contraseña de Mi Venezia.", "error");
      appendMiVeneziaLoginDebug("validación detenida", "faltan credenciales");
      return;
    }

    const secureLogin = await findStudentPortalLoginSecure(login, password, loginDebug);
    const student = secureLogin.student;
    if (secureLogin.locked) {
      setMiVeneziaLoginFeedback("Demasiados intentos. Espera 15 minutos y vuelve a intentar.", "error");
      return;
    }
    appendMiVeneziaLoginDebug("alumnos totales", String(loginDebug.totalStudents || 0));
    appendMiVeneziaLoginDebug("alumnos revisados", String(loginDebug.reviewedStudents || 0));
    appendMiVeneziaLoginDebug("coincidencias de usuario", String(loginDebug.identifierMatches || 0));
    appendMiVeneziaLoginDebug("match encontrado", student ? "sí" : "no");

    if (!student) {
      setMiVeneziaLoginFeedback("Usuario o contraseña incorrectos.", "error");
      return;
    }

    accessWasValidated = true;
    appendMiVeneziaLoginDebug("alumno encontrado", `${student.id || "-"} | ${student.nombre || student.fullName || "-"}`);
    setMiVeneziaLoginFeedback("Acceso validado. Abriendo portal...", "success");

    currentPortalStudentId = student.id;
    miVeneziaAttendanceExpanded = false;
    currentMiVeneziaView = "dashboard";
    currentAccessMode = "student";
    dataService.sessions.setStudent(student.id);
    resetPortalPasswordForm(miVeneziaPasswordForm, miVeneziaPasswordFeedback);
    appendMiVeneziaLoginDebug("renderMiVeneziaDashboard llamado");
    renderMiVeneziaDashboard();
    appendMiVeneziaLoginDebug(
      "dashboard terminó de abrir",
      miVeneziaDashboard && !miVeneziaDashboard.hidden ? "sí" : "no"
    );
    miVeneziaLoginForm.reset();
  } catch (error) {
    console.error("[Mi Venezia] No se pudo abrir el portal del alumno.", error);
    dataService.sessions.clearStudent();
    currentPortalStudentId = "";
    miVeneziaAttendanceExpanded = false;
    currentMiVeneziaView = "dashboard";
    miVeneziaLoginPanel.hidden = false;
    miVeneziaDashboard.hidden = true;
    miVeneziaDashboard.setAttribute("aria-busy", "false");
    setMiVeneziaLoginFeedback(
      accessWasValidated
        ? "Tu acceso fue validado, pero hubo un problema abriendo el portal."
        : "No se pudo validar tu acceso. Intenta de nuevo.",
      "error"
    );
    appendMiVeneziaLoginDebug("error", error && error.message ? error.message : String(error));
    showMiVeneziaRuntimeError("No se pudo abrir Mi Venezia en este navegador.", error);
  } finally {
    miVeneziaLoginAttemptInProgress = false;
    setMiVeneziaLoginSubmitState(false);
  }
}

miVeneziaLoginForm.addEventListener("submit", (event) => {
  handleMiVeneziaLoginAttempt(event, "form submit");
});

function handleMiVeneziaLoginCaptureEvent(event) {
  if (!getMiVeneziaLoginSubmitTrigger(__veneziaGet(event, "target"))) {
    return;
  }

  handleMiVeneziaLoginAttempt(event, `document capture ${event.type || "event"}`);
}

document.addEventListener("click", handleMiVeneziaLoginCaptureEvent, true);
document.addEventListener(
  "touchend",
  handleMiVeneziaLoginCaptureEvent,
  { capture: true, passive: false }
);

if (miVeneziaLoginSubmitButton) {
  miVeneziaLoginSubmitButton.addEventListener("click", (event) => {
    handleMiVeneziaLoginAttempt(event, "button click");
  });
  miVeneziaLoginSubmitButton.addEventListener(
    "touchend",
    (event) => {
      handleMiVeneziaLoginAttempt(event, "button touchend");
    },
    { passive: false }
  );
}

function handleMiVeneziaViewNavigation(event) {
  if (!miVeneziaRoot) {
    return;
  }

  const trigger = event.target.closest("[data-student-view], [data-student-view-jump]");
  if (!trigger || !miVeneziaRoot.contains(trigger)) {
    return;
  }

  const view = trigger.dataset.studentView || trigger.dataset.studentViewJump || "";
  if (!view) {
    return;
  }

  event.preventDefault();
  event.stopPropagation();
  openMiVeneziaView(view);
  if (typeof trigger.blur === "function") {
    trigger.blur();
  }
}

if (miVeneziaRoot && !miVeneziaRoot.dataset.viewDelegationBound) {
  miVeneziaRoot.addEventListener("click", handleMiVeneziaViewNavigation);
  miVeneziaRoot.dataset.viewDelegationBound = "true";
}

miVeneziaConfirmReadButton.addEventListener("click", () => {
  handleMiVeneziaReglamentoConfirmation();
});

miVeneziaConfirmContratoButton.addEventListener("click", () => {
  handleMiVeneziaContratoConfirmation();
});

if (miVeneziaAttendanceToggle) {
  miVeneziaAttendanceToggle.addEventListener("click", () => {
    miVeneziaAttendanceExpanded = !miVeneziaAttendanceExpanded;
    renderMiVeneziaDashboard();
  });
}

miVeneziaPasswordForm.addEventListener("submit", handleMiVeneziaPasswordChange);

async function handleWebLeadSubmit(event) {
  console.log("WEB ENVIAR SOLICITUD CLICKED");
  event.preventDefault();
  syncWebSchoolFields();
  updateWebAppointmentFields();
  const leadData = getWebLeadFormData();
  const { successAlert, errorAlert, submitButton } = getWebLeadUiElements();
  console.log("WEB lead payload", leadData);
  if (successAlert) {
    successAlert.hidden = true;
  }
  if (errorAlert) {
    errorAlert.hidden = true;
  }
  if (submitButton) {
    submitButton.disabled = true;
  }
  if (!isActiveSystemBranch(leadData.sucursal)) {
    setWebLeadFeedback({
      success: false,
      message: "Selecciona una sucursal activa para enviar tu solicitud.",
    });
    if (submitButton) {
      submitButton.disabled = false;
    }
    return;
  }
  const saveResult = await saveProspectRecord(leadData, { keepLocalOnFailure: false });
  if (!saveResult.synced) {
    renderAll();
    console.error("WEB lead error", saveResult.error);
    setWebLeadFeedback({
      success: false,
      message: "No se pudo guardar tu solicitud en Supabase. Escríbenos por WhatsApp o intenta nuevamente.",
    });
    const refreshedUi = getWebLeadUiElements();
    if (refreshedUi.submitButton) {
      refreshedUi.submitButton.disabled = false;
    }
    return;
  }

  console.log("WEB lead success", saveResult.response || saveResult.record);
  renderAll();
  webLeadForm.reset();
  syncWebSchoolFields();
  updateWebAppointmentFields();
  setWebLeadFeedback({
    success: true,
    message: "Tu información fue enviada correctamente. Una asesora te contactará para compartirte opciones y apoyos disponibles.",
  });
  const whatsappRedirectUrl = getWebLeadWhatsAppRedirectUrl({
    fullName: leadData.nombre || "",
    courseInterest: leadData.curso || "",
    branchInterest: leadData.sucursal || "",
  });
  console.log("WEB whatsapp redirect", whatsappRedirectUrl);
  window.open(whatsappRedirectUrl, "_blank", "noopener");
  const refreshedUi = getWebLeadUiElements();
  if (refreshedUi.submitButton) {
    refreshedUi.submitButton.disabled = false;
  }
}

if (webLeadForm) {
  webLeadForm.addEventListener("submit", handleWebLeadSubmit);
  webLeadForm.addEventListener("change", (event) => {
    if (event.target && event.target.name === "conocioBeca") {
      syncWebSchoolFields();
    }
  });
  syncWebSchoolFields();
}

if (webLeadSubmitButton) {
  webLeadSubmitButton.addEventListener("click", () => {
    if (webLeadSubmitButton.form !== webLeadForm && webLeadForm) {
      webLeadForm.requestSubmit();
    }
  });
}

if (webGeneralInfoButton && webLeadForm) {
  webGeneralInfoButton.addEventListener("click", () => {
    const generalSourceOption = webLeadForm.querySelector('[name="conocioBeca"]');
    if (generalSourceOption) {
      generalSourceOption.value = "otro";
    }
    syncWebSchoolFields();
    const nameField = document.getElementById("webNombre");
    if (nameField && typeof nameField.focus === "function") {
      nameField.focus();
    }
  });
}

[publicInternalAccessButton, footerInternalAccessButton]
  .filter(Boolean)
  .forEach((button) => {
    button.addEventListener("click", async () => {
      if (await restoreInternalAccessFromSavedSession()) {
        return;
      }
      openPublicAccessPanel();
    });
  });

if (closeLoginPanelButton) {
  closeLoginPanelButton.addEventListener("click", () => {
    closePublicAccessPanel();
  });
}

financeForm.addEventListener("submit", async (event) => {
  console.log("FINANZA GUARDAR CLICKED");
  event.preventDefault();
  const financeData = getFinanceFormData();
  if (!financeData) {
    return;
  }
  const saveResult = await saveFinanceRecord(financeData);
  if (!saveResult.synced) {
    renderFinanceTable();
    updateFinanceSummary();
    renderBalanceModule();
    renderDashboard();
    alert("No se pudo guardar el movimiento en Supabase. Se conservó sólo en el respaldo local.");
    return;
  }

  renderFinanceTable();
  updateFinanceSummary();
  renderBalanceModule();
  renderDashboard();
  resetFinanceForm();
});

balanceExpenseForm.addEventListener("submit", async (event) => {
  event.preventDefault();
  const expenseData = getBalanceExpenseFormData();
  if (!expenseData) {
    return;
  }
  const validationErrors = getBalanceExpenseValidationErrors(expenseData);

  if (validationErrors.length > 0) {
    alert(`Completa los campos obligatorios del egreso: ${validationErrors.join(", ")}.`);
    return;
  }

  const saveResult = await saveBalanceExpenseRecord(expenseData);
  if (!saveResult.synced) {
    renderBalanceModule();
    renderFinanceTable();
    updateFinanceSummary();
    renderDashboard();
    alert("No se pudo guardar el egreso en Supabase. Revisa tu conexión e intenta de nuevo.");
    return;
  }

  renderBalanceModule();
  renderFinanceTable();
  updateFinanceSummary();
  renderDashboard();
  resetBalanceExpenseForm();
});

clearButton.addEventListener("click", resetForm);
internalUserClearButton.addEventListener("click", resetInternalUserForm);
staffClearButton.addEventListener("click", resetStaffForm);
teacherClearButton.addEventListener("click", resetTeacherForm);
teacherAttendanceClearButton.addEventListener("click", resetTeacherAttendanceForm);
if (teacherPaymentClearButton) {
  teacherPaymentClearButton.addEventListener("click", resetTeacherPaymentForm);
}
clearAltaButton.addEventListener("click", resetAltaForm);
financeClearButton.addEventListener("click", resetFinanceForm);
balanceExpenseClearButton.addEventListener("click", resetBalanceExpenseForm);
miVeneziaLogoutButton.addEventListener("click", logoutMiVenezia);
teacherPortalLogoutButton.addEventListener("click", logoutInternalSession);
if (teacherPortalOpenTemarioButton) {
  teacherPortalOpenTemarioButton.addEventListener("click", openTeacherPortalTemario);
}
if (teacherPortalCloseTemarioButton) {
  teacherPortalCloseTemarioButton.addEventListener("click", closeTeacherPortalTemario);
}
if (teacherPortalOpenGruposButton) {
  teacherPortalOpenGruposButton.addEventListener("click", openTeacherPortalGrupos);
}
if (teacherPortalCloseGruposButton) {
  teacherPortalCloseGruposButton.addEventListener("click", closeTeacherPortalGrupos);
}
if (teacherPortalOpenActividadesButton) {
  teacherPortalOpenActividadesButton.addEventListener("click", openTeacherPortalActividades);
}
if (teacherPortalCloseActividadesButton) {
  teacherPortalCloseActividadesButton.addEventListener("click", closeTeacherPortalActividades);
}
document.addEventListener("keydown", (event) => {
  if (event.key !== "Escape" && event.key !== "Esc") {
    return;
  }
  if (isAnyTeacherPortalModalOpen()) {
    event.preventDefault();
    closeTeacherPortalModals({ restoreFocus: true });
  }
});
if (teacherPortalTemarioProtected) {
  // Disuasivos de copia/descarga del temario (petición del CEO, 30/oct/2026).
  // No bloquean una captura de pantalla real -- eso lo controla el sistema
  // operativo del dispositivo, no la página -- pero sí dificultan copiar,
  // seleccionar, imprimir o guardar el contenido desde el navegador.
  teacherPortalTemarioProtected.addEventListener("contextmenu", (event) => event.preventDefault());
  teacherPortalTemarioProtected.addEventListener("selectstart", (event) => event.preventDefault());
  teacherPortalTemarioProtected.addEventListener("copy", (event) => event.preventDefault());
  teacherPortalTemarioProtected.addEventListener("dragstart", (event) => event.preventDefault());
  teacherPortalTemarioProtected.addEventListener("keydown", (event) => {
    const key = String(event.key || "").toLowerCase();
    const blockedWithCtrl = ["p", "s", "c", "u"];
    if ((event.ctrlKey || event.metaKey) && blockedWithCtrl.includes(key)) {
      event.preventDefault();
    }
  });
}
internalLogoutButton.addEventListener("click", logoutInternalSession);
internalLoginForm.addEventListener("input", () => {
  internalLoginError.hidden = true;
});

altaConfirmCancelButton.addEventListener("click", closeAltaConfirmation);
altaConfirmProceedButton.addEventListener("click", async () => {
  if (!pendingAltaConfirmation) {
    return;
  }

  altaConfirmProceedButton.disabled = true;
  try {
    await finalizeAltaSubmission(pendingAltaConfirmation);
  } finally {
    altaConfirmProceedButton.disabled = false;
  }
});

if (altaDocumentosField) {
  altaDocumentosField.addEventListener("change", () => {
    syncAltaChecklistFromDocumentationStatus();
    syncAltaDocumentStatusFromChecklist();
    clearAltaValidation();
    closeAltaConfirmation();
    renderAltaSummary(getAltaSummaryData(getAltaFormData()));
  });
}

if (altaDocumentChecklist) {
  altaDocumentChecklist.addEventListener("change", (event) => {
    if (!event.target.matches('input[name="documentosEntregados"]')) {
      return;
    }
    syncAltaDocumentStatusFromChecklist();
    clearAltaValidation();
    closeAltaConfirmation();
    renderAltaSummary(getAltaSummaryData(getAltaFormData()));
  });
}

altaForm.addEventListener("input", (event) => {
  handleAltaScheduleFieldChange(event.target);
  syncAltaAutoFields();
  clearAltaValidation();
  closeAltaConfirmation();
  renderAltaSummary(getAltaSummaryData(getAltaFormData()));
});

// Algunos navegadores (Safari y WebViews anteriores) no disparan "input" en un
// <select>, solo "change". Se repite aquí lo mismo únicamente para curso y
// día; es seguro ejecutarlo dos veces porque solo conserva valores válidos.
altaForm.addEventListener("change", (event) => {
  const fieldId = event.target && event.target.id;
  if (fieldId !== "altaCurso" && fieldId !== "altaDiaClases") {
    return;
  }
  handleAltaScheduleFieldChange(event.target);
  renderAltaSummary(getAltaSummaryData(getAltaFormData()));
});

["balanceExpenseQuantity", "balanceExpenseUnitCost"].forEach((id) => {
  document.getElementById(id).addEventListener("input", syncBalanceExpenseTotal);
});

["staffNombre", "staffTelefono", "staffSucursal", "staffFechaNacimiento"].forEach((id) => {
  document.getElementById(id).addEventListener("input", syncStaffAccessFields);
  document.getElementById(id).addEventListener("change", syncStaffAccessFields);
});

teacherStaffId.addEventListener("change", syncTeacherConfigFields);

["teacherAttendanceDate", "teacherAttendanceTeacherId"].forEach((id) => {
  document.getElementById(id).addEventListener("change", syncTeacherAttendanceFields);
});

teacherAttendanceBranch.addEventListener("change", () => {
  populateTeacherSelects();
  syncTeacherAttendanceFields();
});

if (teacherPaymentBranch) {
  teacherPaymentBranch.addEventListener("change", () => {
    populateTeacherPaymentSelects();
    syncTeacherPaymentFields();
    applyTeacherPaymentAutoAmount();
  });
}

if (teacherPaymentTeacherId && teacherPaymentSpecialty) {
  teacherPaymentTeacherId.addEventListener("change", () => {
    const selectedTeacher = getTeacherProfileById(teacherPaymentTeacherId.value);
    teacherPaymentSpecialty.value = getTeacherOperationalSpecialty(selectedTeacher) || "";
    syncTeacherPaymentFields();
    applyTeacherPaymentAutoAmount({ force: true });
  });
}

["teacherPaymentMonth", "teacherPaymentFortnight"].forEach((id) => {
  const element = document.getElementById(id);
  if (element) {
    element.addEventListener("change", syncTeacherPaymentFields);
  }
});

["teacherPaymentSpecialty", "teacherPaymentShift"].forEach((id) => {
  const element = document.getElementById(id);
  if (element) {
    element.addEventListener("change", () => {
      applyTeacherPaymentAutoAmount({ force: true });
      syncTeacherPaymentFields();
    });
  }
});

teacherSummaryBranchFilter.addEventListener("change", renderTeachersModule);
teacherSummaryTeacherFilter.addEventListener("change", renderTeachersModule);
teacherSummaryMonthFilter.addEventListener("change", () => {
  syncTeacherSummaryDateRangeFromMonth({ force: true });
  renderTeachersModule();
});
teacherSummaryFortnightFilter.addEventListener("change", renderTeachersModule);
if (teacherSummaryDateFromFilter) {
  teacherSummaryDateFromFilter.addEventListener("change", renderTeachersModule);
}
if (teacherSummaryDateToFilter) {
  teacherSummaryDateToFilter.addEventListener("change", renderTeachersModule);
}

webVeneziaSection.addEventListener("click", (event) => {
  const courseButton = event.target.closest(".web-course-btn");
  if (courseButton) {
    const course = courseButton.dataset.course;
    const webCurso = document.getElementById("webCurso");
    const availableCourses = getWebOpenCourseCatalog().map((item) => item.name);

    if (availableCourses.includes(course)) {
      webCurso.value = course;
    } else if (course === "Aplicar a beca" && webCurso) {
      webCurso.value = "";
    }

    updateWebAppointmentFields();
    document.getElementById("leadForm").scrollIntoView({ behavior: "smooth", block: "start" });
    return;
  }

  const whatsappLink = event.target.closest(".web-whatsapp-link");
  if (whatsappLink) {
    whatsappLink.href = getWebWhatsAppUrl("Hola, quiero información sobre los cursos y saber si aún hay becas disponibles 🙏");
  }
});

if (webTipoSolicitud) {
  webTipoSolicitud.addEventListener("change", updateWebAppointmentFields);
}

if (webHorarioCita) {
  webHorarioCita.addEventListener("change", updateWebAppointmentFields);
}

webScrollButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const target = document.getElementById(button.dataset.webScroll);
    if (target) {
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  });
});

searchInput.addEventListener("input", (event) => {
  activeSearch = event.target.value.trim();
  crmProspectsTableExpanded = false;
  renderTable();
});

if (crmAdvisorFilter) {
  crmAdvisorFilter.addEventListener("change", (event) => {
    activeAdvisorFilter = event.target.value;
    crmProspectsTableExpanded = false;
    renderTable();
  });
}

function toggleCrmQuickFilter(value) {
  activeCrmQuickFilter = activeCrmQuickFilter === value ? "" : value;
  crmProspectsTableExpanded = false;
  renderTable();
}

if (crmFilterScheduled) {
  crmFilterScheduled.addEventListener("click", () => toggleCrmQuickFilter("Cita agendada"));
}

if (crmFilterEnrolled) {
  crmFilterEnrolled.addEventListener("click", () => toggleCrmQuickFilter("Inscrita"));
}

if (crmProspectsToggleButton) {
  crmProspectsToggleButton.addEventListener("click", () => {
    crmProspectsTableExpanded = !crmProspectsTableExpanded;
    renderTable();
  });
}

document.getElementById("estado").addEventListener("change", syncProspectFollowupField);

monthFilter.addEventListener("change", (event) => {
  selectedMonth = event.target.value || getCurrentMonthValue();
  renderDashboard();
  renderTable();
  renderAltaHistory();
  updateAttendanceSummary();
});

altaPendingFilterChips.forEach((chip) => {
  chip.addEventListener("click", () => {
    activeAltaPendingFilter = chip.dataset.altaPendingFilter || "all";
    renderAltaHistory();
  });
});

if (altaDateFilter) {
  altaDateFilter.addEventListener("change", (event) => {
    selectedAltaDateFilter = String(event.target.value || "").trim();
    renderAltaHistory();
  });
}

if (altaDateFilterClearButton) {
  altaDateFilterClearButton.addEventListener("click", () => {
    selectedAltaDateFilter = "";
    renderAltaHistory();
  });
}

dashboardBranchFilter.addEventListener("change", renderDashboard);

if (dashboardMonthFilter) {
  dashboardMonthFilter.addEventListener("change", (event) => {
    dashboardSelectedMonth = event.target.value || getCurrentMexicoDateValue().slice(0, 7);
    renderDashboard();
  });
}

dashboardInscriptionScopeButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const nextScope = button.dataset.dashboardInscriptionScope || "month";
    if (dashboardInscriptionScope === nextScope) {
      return;
    }
    dashboardInscriptionScope = nextScope;
    renderDashboard();
  });
});

attendanceDate.addEventListener("change", renderAttendanceTable);
attendanceSearchInput.addEventListener("input", (event) => {
  activeAttendanceSearch = event.target.value;
  renderAttendanceTable();
});

if (attendanceSummaryGrid) {
  attendanceSummaryGrid.addEventListener("click", (event) => {
    const filterControl = event.target.closest("[data-attendance-summary-filter]");
    if (!filterControl || !attendanceSummaryGrid.contains(filterControl)) {
      return;
    }

    const filterType = filterControl.dataset.attendanceSummaryFilter || "";
    if (filterType === "schedule") {
      setAttendanceScheduleQuickFilter({
        course: filterControl.dataset.attendanceCourse || "",
        scheduleKey: filterControl.dataset.attendanceScheduleKey || "",
        label: filterControl.dataset.attendanceScheduleLabel || "",
      });
    }
    if (filterType === "pending-start") {
      setAttendancePendingStartQuickFilter();
    }
  });

  attendanceSummaryGrid.addEventListener("keydown", (event) => {
    if (event.key !== "Enter" && event.key !== " ") {
      return;
    }
    const filterControl = event.target.closest("[data-attendance-summary-filter]");
    if (!filterControl || !attendanceSummaryGrid.contains(filterControl)) {
      return;
    }
    event.preventDefault();
    filterControl.click();
  });
}

if (attendanceSearchRow) {
  attendanceSearchRow.addEventListener("click", (event) => {
    const actionButton = event.target.closest("[data-action='clear-attendance-quick-filter']");
    if (!actionButton || !attendanceSearchRow.contains(actionButton)) {
      return;
    }
    clearAttendanceQuickFilter();
  });
}

if (attendanceToggleButton) {
  attendanceToggleButton.addEventListener("click", () => {
    attendanceTableExpanded = !attendanceTableExpanded;
    renderAttendanceTable();
  });
}

financeTipo.addEventListener("change", updateFinanceCategories);
financeMonthFilter.addEventListener("change", () => {
  populateFinanceVisibleMonthFilter();
  renderFinanceTable();
  updateFinanceSummary();
});

paymentsMonthFilter.addEventListener("change", (event) => {
  paymentsMonthWasManuallySelected = true;
  selectedPaymentsMonth = event.target.value || getCurrentMonthValue();
  renderPaymentsTable();
  updatePaymentsSummary();
});

paymentsSearchInput.addEventListener("input", (event) => {
  activePaymentsSearch = event.target.value;
  renderPaymentsTable();
});

if (paymentsLateFeeOnlyFilterInput) {
  paymentsLateFeeOnlyFilterInput.addEventListener("change", (event) => {
    paymentsLateFeeOnlyFilter = Boolean(event.target.checked);
    renderPaymentsTable();
  });
}

if (paymentsToggleButton) {
  paymentsToggleButton.addEventListener("click", () => {
    paymentsTableExpanded = !paymentsTableExpanded;
    renderPaymentsTable();
  });
}

balanceBranchFilter.addEventListener("change", () => {
  balanceDateWasManuallySelected = false;
  renderBalanceModule();
});
balanceDateFilter.addEventListener("change", (event) => {
  balanceDateWasManuallySelected = Boolean(String(event.target.value || "").trim());
  renderBalanceModule();
});
balanceExpenseBranchField.addEventListener("change", () => {
  syncBalanceExpenseResponsible();
});

financeBranchFilter.addEventListener("change", () => {
  renderFinanceTable();
  updateFinanceSummary();
});

if (financeVisibleMonthFilter) {
  financeVisibleMonthFilter.addEventListener("change", (event) => {
    if (!financeMonthFilter) {
      return;
    }

    financeMonthFilter.value = event.target.value || selectedMonth;
    renderFinanceTable();
    updateFinanceSummary();
  });
}

if (dashboardOpenFinanceButton) {
  dashboardOpenFinanceButton.addEventListener("click", () => {
    setActiveModule("finanzas");
  });
}

[attendanceSucursalFilter, attendanceCursoFilter, attendanceHorarioFilter, attendanceDayFilter].forEach((filter) => {
  filter.addEventListener("change", renderAttendanceTable);
});

attendanceTableBody.addEventListener("change", (event) => {
  const field = event.target.closest('[data-attendance-field="continuityStatus"]');
  if (!field || !attendanceTableBody.contains(field)) {
    return;
  }

  const studentId = field.dataset.studentId || "";
  const nextFields = attendanceTableBody.querySelector(`[data-attendance-continuity-next="${studentId}"]`);
  if (nextFields) {
    nextFields.hidden = field.value !== "will_continue";
  }
});

tableBody.addEventListener("click", async (event) => {
  const actionButton = event.target.closest("[data-action]");
  if (!actionButton) return;

  const { action, id } = actionButton.dataset;
  if (action === "edit") editProspect(id);
  if (action === "delete") await deleteProspect(id);
  if (action === "whatsapp") openWhatsApp(id);
  if (action === "beca-confirm") await openBecaConfirmation(id);
  if (action === "beca-reenviar") await reopenBecaConfirmation(id);
  if (action === "schedule") {
    await updateProspectQuickState(
      id,
      {
        estado: "Cita agendada",
        proximoSeguimiento: formatDateForInput(new Date()),
      },
      "Prospecto actualizado a cita agendada."
    );
    document.getElementById("proximoSeguimiento")?.focus();
  }
  if (action === "enroll") {
    await updateProspectQuickState(
      id,
      { estado: "Inscrita", fechaInscripcion: formatDateForInput(new Date()) },
      "Prospecto marcado como inscrita."
    );
  }
  if (action === "alta") loadProspectIntoAlta(id);
  if (action === "history") viewProspectHistory(id);
});

pendingAltasTableBody.addEventListener("click", (event) => {
  const actionButton = event.target.closest("[data-action='alta']");
  if (actionButton) {
    loadProspectIntoAlta(actionButton.dataset.id);
  }
});

altaHistoryTableBody.addEventListener("click", async (event) => {
  const actionButton = event.target.closest("[data-action]");
  if (!actionButton) {
    return;
  }
  if (actionButton.dataset.action === "view-student-file") {
    openStudentFile(actionButton.dataset.id);
  }
  if (actionButton.dataset.action === "edit-student") {
    loadStudentIntoAlta(actionButton.dataset.id);
  }
  if (actionButton.dataset.action === "delete-student") {
    await deleteStudentRecord(actionButton.dataset.id);
  }
});

attendanceTableBody.addEventListener("click", async (event) => {
  const actionButton = event.target.closest("[data-action]");
  if (!actionButton) return;

  const { action, id } = actionButton.dataset;
  if (action === "save-attendance") {
    console.log("ASISTENCIA GUARDAR CLICKED", {
      studentId: id,
    });
    await saveAttendanceForStudent(id);
  }
  if (action === "edit-student") loadStudentIntoAlta(id);
  if (action === "view-student-file") openStudentFile(id);
  if (action === "view-history") renderAttendanceHistory(id);
  if (action === "complete-course") {
    await completeStudentCourseFromAttendance(id);
  }
  if (action === "drop-student") {
    await dropStudentFromAttendance(id);
  }
  if (action === "delete-attendance") {
    await deleteAttendanceForStudent(id);
  }
});

if (attendanceGraduatesTableBody) {
  attendanceGraduatesTableBody.addEventListener("click", async (event) => {
    const actionButton = event.target.closest("[data-action]");
    if (!actionButton) return;

    const { action, id } = actionButton.dataset;
    if (action === "view-student-file") openStudentFile(id);
    if (action === "reactivate-attendance") {
      await reactivateStudentAttendanceFromGraduates(id);
    }
  });
}

function setPaymentEditableControlFromConceptDetail(studentId, field, value) {
  const normalizedValue = String(__veneziaCoalesce(value, "")).trim();
  if (!normalizedValue) {
    return false;
  }

  const control = paymentsTableBody.querySelector(`[data-payment-field="${field}"][data-student-id="${studentId}"]`);
  if (!control || control.dataset.paymentUserEdited === "true") {
    return false;
  }

  control.value = normalizedValue;
  return true;
}

function applyPaymentConceptDetailToEditableControls(fieldControl) {
  if (!fieldControl || fieldControl.dataset.paymentConceptSource !== "concept-finance") {
    return false;
  }

  if (!isEligiblePaymentStatus(fieldControl.value || "")) {
    return false;
  }

  const studentId = fieldControl.dataset.studentId || "";
  const appliedDate = setPaymentEditableControlFromConceptDetail(
    studentId,
    "paymentRealDate",
    fieldControl.dataset.paymentConceptDate || ""
  );
  const appliedMethod = setPaymentEditableControlFromConceptDetail(
    studentId,
    "metodoPago",
    fieldControl.dataset.paymentConceptMethod || ""
  );
  const appliedAmount = setPaymentEditableControlFromConceptDetail(
    studentId,
    "cantidadPagada",
    fieldControl.dataset.paymentConceptAmount || ""
  );

  return appliedDate || appliedMethod || appliedAmount;
}

function handlePaymentConceptFieldFocus(event) {
  const fieldControl = event.target.closest("[data-payment-field]");
  if (!fieldControl || !paymentsTableBody.contains(fieldControl)) {
    return;
  }

  const field = fieldControl.dataset.paymentField || "";
  if (!PAYMENT_CONCEPT_FIELD_KEYS.has(field)) {
    return;
  }

  rememberPaymentConceptInteraction(fieldControl.dataset.studentId || "", field);
  applyPaymentConceptDetailToEditableControls(fieldControl);
}

function handlePaymentFieldChange(event) {
  const fieldControl = event.target.closest("[data-payment-field]");
  if (!fieldControl || !paymentsTableBody.contains(fieldControl)) {
    return;
  }

  const field = fieldControl.dataset.paymentField || "";
  updatePaymentControlEditedState(fieldControl);
  if (field === "paymentRealDate" || field === "metodoPago" || field === "cantidadPagada") {
    fieldControl.dataset.paymentUserEdited = "true";
    return;
  }

  if (!PAYMENT_CONCEPT_FIELD_KEYS.has(field)) {
    return;
  }

  rememberPaymentConceptInteraction(fieldControl.dataset.studentId || "", field);
  const previousStatus = fieldControl.dataset.paymentInitialValue || "";
  const nextStatus = fieldControl.value || "";
  if (!isEligiblePaymentStatus(nextStatus) || isEligiblePaymentStatus(previousStatus)) {
    applyPaymentConceptDetailToEditableControls(fieldControl);
    return;
  }

  if (applyPaymentConceptDetailToEditableControls(fieldControl)) {
    return;
  }

  const studentId = fieldControl.dataset.studentId || "";
  const realDateControl = paymentsTableBody.querySelector(
    `[data-payment-field="paymentRealDate"][data-student-id="${studentId}"]`
  );
  if (!realDateControl || realDateControl.dataset.paymentUserEdited === "true") {
    return;
  }

  const initialDateValue = realDateControl.dataset.paymentInitialValue || "";
  if (!realDateControl.value || realDateControl.value === initialDateValue) {
    realDateControl.value = getCurrentMexicoDateValue();
  }
}

paymentsTableBody.addEventListener("focusin", handlePaymentConceptFieldFocus);
paymentsTableBody.addEventListener("change", handlePaymentFieldChange);

paymentsTableBody.addEventListener("click", async (event) => {
  const actionButton = event.target.closest("[data-action]");
  if (!actionButton) return;

  if (actionButton.dataset.action === "save-payment") {
    const studentId = actionButton.dataset.id;
    const currentPaymentRecord = getPaymentDisplayRecord(studentId);
    console.log("Guardar pago clic detectado", {
      paymentId: __veneziaGet(currentPaymentRecord, "id") || "",
      studentId,
      currentUser: {
        id: __veneziaGet(getCurrentInternalUser(), "id") || "",
        username: __veneziaGet(getCurrentInternalUser(), "username") || "",
        role: __veneziaGet(getCurrentInternalUser(), "role") || "",
        branch: __veneziaGet(getCurrentInternalUser(), "branch") || "",
        allowedBranch: getAllowedBranch(),
      },
    });
    await savePaymentForStudent(studentId);
  }

  if (actionButton.dataset.action === "edit-student") {
    loadStudentIntoAlta(actionButton.dataset.id);
  }

  if (actionButton.dataset.action === "view-student-file") {
    openStudentFile(actionButton.dataset.id);
  }

  if (actionButton.dataset.action === "change-student-attendance-status") {
    await changeStudentAttendanceStatusFromPayments(actionButton.dataset.id);
  }

  if (actionButton.dataset.action === "delete-payment") {
    await deletePaymentForStudent(actionButton.dataset.id);
  }
});

if (directorRepairButton) {
  directorRepairButton.addEventListener("click", () => {
    void runDirectorPaymentRepair();
  });
}

if (directorBackupButton) {
  directorBackupButton.addEventListener("click", () => {
    void downloadDirectorBackup();
  });
}

if (paymentsOverdueTableBody) {
  paymentsOverdueTableBody.addEventListener("click", (event) => {
    const actionButton = event.target.closest("[data-action='focus-review-payment']");
    if (actionButton) {
      focusPaymentReviewStudent(actionButton.dataset.studentId || "", actionButton.dataset.paymentField || "");
    }
  });
}

if (paymentsReviewTableBody) {
  paymentsReviewTableBody.addEventListener("click", async (event) => {
    const actionButton = event.target.closest("[data-action]");
    if (!actionButton) {
      return;
    }

    if (actionButton.dataset.action === "focus-review-payment") {
      focusPaymentReviewStudent(actionButton.dataset.studentId || "", actionButton.dataset.paymentField || "");
    }
    if (actionButton.dataset.action === "change-student-attendance-status") {
      await changeStudentAttendanceStatusFromPayments(actionButton.dataset.id || "");
    }
  });
}

studentFileCloseButton.addEventListener("click", closeStudentFile);
studentFileOverlay.addEventListener("click", (event) => {
  const actionButton = event.target.closest("[data-student-file-action]");
  if (actionButton) {
    if (actionButton.dataset.studentFileAction === "copy-user") {
      copyStudentFileValue(__veneziaGet(getStudentById(activeStudentFileId), "portalUser") || "", actionButton);
    }
    if (actionButton.dataset.studentFileAction === "copy-password") {
      copyStudentFileValue(getStudentFileCopyablePassword(getStudentById(activeStudentFileId)), actionButton);
    }
    if (actionButton.dataset.studentFileAction === "reset-password") {
      void resetStudentPortalPasswordToInitial(activeStudentFileId, actionButton);
    }
    return;
  }
  if (event.target === studentFileOverlay) {
    closeStudentFile();
  }
});

financeTableBody.addEventListener("click", (event) => {
  const actionButton = event.target.closest("[data-action]");
  if (!actionButton) return;

  const { action, id } = actionButton.dataset;
  if (action === "edit-finance") editFinanceRecord(id);
  if (action === "delete-finance") deleteFinanceRecord(id);
});

balanceIncomeTableBody.addEventListener("click", (event) => {
  const actionButton = event.target.closest("[data-action='view-student-file']");
  if (actionButton) {
    openStudentFile(actionButton.dataset.id);
  }
});

balanceExpenseTableBody.addEventListener("click", (event) => {
  const actionButton = event.target.closest("[data-action]");
  if (!actionButton) return;

  if (actionButton.dataset.action === "edit-balance-expense") {
    editBalanceExpense(actionButton.dataset.id);
  }
  if (actionButton.dataset.action === "delete-balance-expense") {
    deleteBalanceExpense(actionButton.dataset.id);
  }
});

internalUsersTableBody.addEventListener("click", async (event) => {
  const actionButton = event.target.closest("[data-action]");
  if (!actionButton) return;

  const { action, id } = actionButton.dataset;
  if (action === "edit-user") editInternalUser(id);
  if (action === "toggle-user") await toggleInternalUserState(id);
  if (action === "delete-user") await deleteInternalUser(id);
});

staffTableBody.addEventListener("click", async (event) => {
  const actionButton = event.target.closest("[data-action]");
  if (!actionButton) return;

  const { action, id } = actionButton.dataset;
  if (action === "edit-staff") editStaffRecord(id);
  if (action === "delete-staff") await deleteStaffRecord(id);
});

teachersTableBody.addEventListener("click", (event) => {
  const actionButton = event.target.closest("[data-action='edit-teacher']");
  if (!actionButton) {
    return;
  }

  editTeacherRecord(actionButton.dataset.id);
});

teacherAttendanceTableBody.addEventListener("click", (event) => {
  const actionButton = event.target.closest("[data-action='edit-teacher-attendance']");
  if (!actionButton) {
    return;
  }

  editTeacherAttendanceRecord(actionButton.dataset.teacherId, actionButton.dataset.date);
});

if (teacherPaymentsTableBody) {
  teacherPaymentsTableBody.addEventListener("click", (event) => {
    const actionButton = event.target.closest("[data-action='edit-teacher-payment']");
    if (!actionButton) {
      return;
    }

    editTeacherPaymentRecord(actionButton.dataset.id);
  });
}

navItems.forEach((item) => {
  item.addEventListener("click", () => {
    const module = item.dataset.module;

    if (!module) {
      return;
    }

    if (currentAccessMode === "access-selector") {
      return;
    }

    if (currentAccessMode === "student" && module !== "mi-venezia") {
      return;
    }

    if (currentAccessMode === "teacher" && module !== "portal-maestras") {
      return;
    }

    if (currentAccessMode === "internal" && !hasInternalAccess(module)) {
      alert("No tienes permiso para acceder a este módulo.");
      return;
    }

    if (
      module === "dashboard" ||
      module === "crm-prospectos" ||
      module === "altas" ||
      module === "asistencias" ||
      module === "maestras" ||
      module === "pagos" ||
      module === "balance" ||
      module === "finanzas" ||
      module === "usuarios-accesos" ||
      module === "personal" ||
      module === "mi-venezia" ||
      module === "portal-maestras" ||
      module === "web-venezia"
    ) {
      setActiveModule(module);
      return;
    }
  });
});

if (accessSelectorCards) {
  accessSelectorCards.addEventListener("click", (event) => {
    const actionButton = event.target.closest("[data-platform-module]");
    if (!actionButton) {
      return;
    }

    enterSelectedPlatform(actionButton.dataset.platformModule);
  });
}

if (accessSelectorLogoutButton) {
  accessSelectorLogoutButton.addEventListener("click", logoutInternalSession);
}

function handleMiVeneziaGlobalRuntimeError(event) {
  if (currentAccessMode !== "student" && activeModule !== "mi-venezia") {
    return;
  }

  if (__veneziaGet(event, "target") && event.target !== window && !event.message && !event.reason) {
    return;
  }

  const error = __veneziaGet(event, "error") || __veneziaGet(event, "reason") || __veneziaGet(event, "message") || event;
  if (miVeneziaDashboard) {
    miVeneziaDashboard.hidden = false;
    miVeneziaDashboard.setAttribute("aria-busy", "false");
  }
  showMiVeneziaRuntimeError("Mi Venezia detectó un error del navegador.", error);
}

window.addEventListener("error", handleMiVeneziaGlobalRuntimeError);
window.addEventListener("unhandledrejection", handleMiVeneziaGlobalRuntimeError);

window.addEventListener("focus", () => {
  void refreshSharedSupabaseState();
});

window.addEventListener("pageshow", () => {
  void refreshSharedSupabaseState({ force: true });
});

document.addEventListener("visibilitychange", () => {
  if (document.visibilityState === "visible") {
    void refreshSharedSupabaseState();
  }
});

window.setInterval(() => {
  void refreshSharedSupabaseState();
}, SHARED_DATA_REFRESH_INTERVAL_MS);

async function initApp() {
  window.__veneziaInitStarted = true;
  window.__VENEZIA_INIT_STARTED = true;
  if (window.__veneziaBootDebug && typeof window.__veneziaBootDebug.markInitStarted === "function") {
    window.__veneziaBootDebug.markInitStarted("initApp()");
  }
  await refreshSharedSupabaseState({ force: true, render: false });
  teacherRecords = dataService.entities.teachers.getAll(() => []);
  teacherAttendanceRecords = dataService.entities.teacherAttendance.getAll(() => []);
  teacherPaymentRecords = dataService.entities.teacherPayments.getAll(() => []);
  balanceExpenses = dataService.entities.balanceExpenses.getAll(() => []);
  await syncLocalBalanceExpensesToFinanceRecords();

  await normalizeLegacyProspects();
  mountTeacherPortalShell();
  resetForm();
  resetInternalUserForm();
  resetStaffForm();
  resetTeacherForm();
  resetTeacherAttendanceForm();
  resetTeacherPaymentForm();
  resetAltaForm();
  resetBalanceExpenseForm();
  resetFinanceForm();
  updateWebAppointmentFields();
  currentInternalUserId = dataService.sessions.getInternal();
  currentPortalStudentId = dataService.sessions.getStudent();
  if (currentInternalUserId && __veneziaGet(getCurrentInternalUser(), "status") !== "Activo") {
    currentInternalUserId = "";
    dataService.sessions.clearInternal();
  }
  const restoredStudent = currentPortalStudentId ? getStudentById(currentPortalStudentId) : null;
  if (currentPortalStudentId && (!restoredStudent || isStudentDeleted(restoredStudent))) {
    currentPortalStudentId = "";
    dataService.sessions.clearStudent();
  }
  const shouldOpenMiVeneziaDirectly = isMiVeneziaDirectOpenRequested();
  if (shouldOpenMiVeneziaDirectly) {
    redirectToMiVeneziaV2("legacy-route");
    return;
  }
  if (currentPortalStudentId) {
    redirectToMiVeneziaV2("student-session");
    return;
  }
  currentAccessMode = "logged-out";
  publicAccessPanelOpen = false;
  updateSessionUI();
  renderAll();
  setActiveModule(currentAccessMode === "student" ? "mi-venezia" : "web-venezia");
  if (currentAccessMode === "student") {
    revealMiVeneziaLoginPanel();
    focusMiVeneziaLoginField();
  }
  if (isInternalAccessDirectOpenRequested()) {
    // Link directo al sistema (ej. ?portal=interno): intenta restaurar la
    // sesión guardada y, si no hay una, abre el acceso interno de una vez,
    // sin que el usuario tenga que pasar primero por la página pública.
    const restoredInternalAccess = await restoreInternalAccessFromSavedSession();
    if (!restoredInternalAccess) {
      openPublicAccessPanel();
    }
  }
  window.__veneziaInitFinished = true;
  window.__VENEZIA_INIT_FINISHED = true;
  window.__veneziaAppReady = true;
  window.__VENEZIA_APP_READY = true;
  markVeneziaVisibleUiReady("initApp finish");
  window.setTimeout(() => {
    markVeneziaVisibleUiReady("initApp post-layout");
  }, 0);
  if (window.__veneziaBootDebug && typeof window.__veneziaBootDebug.markInitFinished === "function") {
    window.__veneziaBootDebug.markInitFinished("initApp()");
  }
}

initHeroSlider();
initApp();
