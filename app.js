// === CONEXIÓN A SUPABASE ===
const SUPABASE_URL = "https://meckfkqaqjzazczdgxhq.supabase.co";
const SUPABASE_KEY = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im1lY2tma3FhcWp6YXpjemRneGhxIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTcwNTAzMTAsImV4cCI6MjExMjYyNjMxMH0._wx1cKcfcmShngiXppmW2e8frm4ZVdx_H1JLix3LClo";
const db = window.supabase.createClient(SUPABASE_URL, SUPABASE_KEY);

const app = document.getElementById("app");

const universidades = [
  // --- Públicas ---
  "UBA — Universidad de Buenos Aires",
  "UNLP — Universidad Nacional de La Plata",
  "UTN — Universidad Tecnológica Nacional",
  "UNLa — Universidad Nacional de Lanús",
  "UNLZ — Universidad Nacional de Lomas de Zamora",
  "UNQ — Universidad Nacional de Quilmes",
  "UNDAV — Universidad Nacional de Avellaneda",
  "UNAJ — Universidad Nacional Arturo Jauretche",
  "UNLaM — Universidad Nacional de La Matanza",
  "UNSAM — Universidad Nacional de San Martín",
  "UNGS — Universidad Nacional de General Sarmiento",
  "UNTREF — Universidad Nacional de Tres de Febrero",
  "UNPAZ — Universidad Nacional de José C. Paz",
  "UNM — Universidad Nacional de Moreno",
  "UNO — Universidad Nacional del Oeste",
  "UNAHUR — Universidad Nacional de Hurlingham",
  "UNLu — Universidad Nacional de Luján",
  "UNA — Universidad Nacional de las Artes",
  "UNNOBA — Universidad Nacional del Noroeste de la Provincia de Buenos Aires",
  "UNICEN — Universidad Nacional del Centro de la Provincia de Buenos Aires",
  "UNMdP — Universidad Nacional de Mar del Plata",
  "UNS — Universidad Nacional del Sur",
  "UNC — Universidad Nacional de Córdoba",
  "UNRC — Universidad Nacional de Río Cuarto",
  "UNVM — Universidad Nacional de Villa María",
  "UNR — Universidad Nacional de Rosario",
  "UNL — Universidad Nacional del Litoral",
  "UNER — Universidad Nacional de Entre Ríos",
  "UNRaf — Universidad Nacional de Rafaela",
  "UNCuyo — Universidad Nacional de Cuyo",
  "UNSJ — Universidad Nacional de San Juan",
  "UNSL — Universidad Nacional de San Luis",
  "UNT — Universidad Nacional de Tucumán",
  "UNSa — Universidad Nacional de Salta",
  "UNJu — Universidad Nacional de Jujuy",
  "UNSE — Universidad Nacional de Santiago del Estero",
  "UNCa — Universidad Nacional de Catamarca",
  "UNLaR — Universidad Nacional de La Rioja",
  "UNNE — Universidad Nacional del Nordeste",
  "UNaM — Universidad Nacional de Misiones",
  "UNF — Universidad Nacional de Formosa",
  "UNCo — Universidad Nacional del Comahue",
  "UNRN — Universidad Nacional de Río Negro",
  "UNLPam — Universidad Nacional de La Pampa",
  "UNPSJB — Universidad Nacional de la Patagonia San Juan Bosco",
  "UNPA — Universidad Nacional de la Patagonia Austral",
  "UNTDF — Universidad Nacional de Tierra del Fuego",
  // --- Privadas ---
  "UADE — Universidad Argentina de la Empresa",
  "UCA — Universidad Católica Argentina",
  "ITBA — Instituto Tecnológico de Buenos Aires",
  "USAL — Universidad del Salvador",
  "UP — Universidad de Palermo",
  "UTDT — Universidad Torcuato Di Tella",
  "Austral — Universidad Austral",
  "UAI — Universidad Abierta Interamericana",
  "UM — Universidad de Morón",
  "UMAI — Universidad Maimónides",
  "UB — Universidad de Belgrano",
  "UCEMA — Universidad del CEMA",
  "UCES — Universidad de Ciencias Empresariales y Sociales",
  "UMSA — Universidad del Museo Social Argentino",
  "UdeSA — Universidad de San Andrés",
  "UFLO — Universidad de Flores",
  "UK — Universidad Kennedy",
  "UCALP — Universidad Católica de La Plata",
  "UCC — Universidad Católica de Córdoba",
  "UBP — Universidad Blas Pascal",
  "Siglo21 — Universidad Siglo 21",
  "UCSF — Universidad Católica de Santa Fe",
  "UCCuyo — Universidad Católica de Cuyo",
  "UCASAL — Universidad Católica de Salta",
  "UCSE — Universidad Católica de Santiago del Estero",
  "Otra"
];

// [v1.3] Siglas de las universidades privadas (para sugerir el tipo de institución al elegir)
const siglasPrivadas = new Set([
  "UADE","UCA","ITBA","USAL","UP","UTDT","Austral","UAI","UM","UMAI","UB","UCEMA","UCES","UMSA",
  "UdeSA","UFLO","UK","UCALP","UCC","UBP","Siglo21","UCSF","UCCuyo","UCASAL","UCSE"
]);
const palabrasConectoras = new Set(["de","del","la","las","los","el","y","e","en","para"]);

// [v1.3] Devuelve la sigla de una universidad: "UNLa — Universidad Nacional de Lanús" -> "UNLa".
// Si es una universidad escrita a mano (opción "Otra"), arma una sigla razonable con las iniciales.
function siglaUniversidad(nombre) {
  const t = String(nombre || "").trim();
  if (!t) return "—";
  if (t.includes(" — ")) return t.split(" — ")[0].trim();
  if (/^otra( universidad)?$/i.test(t)) return "Otra";
  if (t.length <= 8 && !t.includes(" ")) return t.toUpperCase();
  const iniciales = t.split(/\s+/)
    .filter(p => p && !palabrasConectoras.has(p.toLowerCase()))
    .map(p => p[0].toUpperCase())
    .join("");
  return (iniciales || "Otra").slice(0, 6);
}

// [v1.3] Tag visual [SIGLA] reutilizado en lobby, chat 1 a 1 y foro
function htmlTagUni(uni, carrera) {
  const titulo = [uni, carrera].filter(Boolean).join(" · ");
  return `<span class="uni-tag" title="${escaparHTML(titulo)}">[${escaparHTML(siglaUniversidad(uni))}]</span>`;
}

const carreras = {
  "Audiovisual y Sonido": ["Diseño de Imagen y Sonido","Audiovisión","Cine y TV","Artes Audiovisuales","Producción Audiovisual","Sonido y Grabación","Animación","Fotografía","Guion","Locución"],
  "Derecho y Ciencias Jurídicas": ["Abogacía","Derecho","Notariado","Escribanía","Procuración"],
  "Diseño y Arquitectura": ["Arquitectura","Diseño Gráfico","Diseño Industrial","Diseño de Indumentaria","Diseño de Interiores","Diseño Multimedia","Urbanismo","Paisajismo"],
  "Sistemas e Informática": ["Ingeniería en Sistemas","Licenciatura en Informática","Ciencias de la Computación","Analista de Sistemas","Ciencia de Datos","Ingeniería en Informática","Licenciatura en Sistemas","Desarrollo de Software","Tecnicatura en Programación","Ciberseguridad","Inteligencia Artificial"],
  "Ciencias Económicas": ["Contador Público","Administración de Empresas","Economía","Marketing","Comercio Internacional","Recursos Humanos","Actuario","Finanzas","Relaciones del Trabajo"],
  "Salud": ["Medicina","Enfermería","Kinesiología","Nutrición","Odontología","Bioquímica","Farmacia","Terapia Ocupacional","Fonoaudiología","Obstetricia","Instrumentación Quirúrgica","Tecnicatura en Radiología"],
  "Sociales y Humanidades": ["Psicología","Comunicación Social","Sociología","Ciencia Política","Letras","Historia","Filosofía","Trabajo Social","Periodismo","Publicidad","Relaciones Internacionales","Antropología","Geografía","Traductorado","Bibliotecología"],
  "Ingenierías y Exactas": ["Ingeniería Industrial","Ingeniería Civil","Ingeniería Mecánica","Ingeniería Electrónica","Biología","Física","Matemática","Ingeniería Química","Ingeniería Aeronáutica","Ingeniería Ambiental","Ingeniería en Telecomunicaciones","Ingeniería Biomédica","Licenciatura en Química","Biotecnología","Estadística","Astronomía","Geología"],
  "Educación y Docencia": ["Profesorado de Educación Primaria","Profesorado de Educación Inicial","Profesorado de Educación Física","Profesorado en Matemática","Profesorado en Letras","Profesorado en Historia","Ciencias de la Educación","Psicopedagogía"],
  "Agro y Ambiente": ["Ingeniería Agronómica","Medicina Veterinaria","Ingeniería en Alimentos","Ingeniería Forestal","Ciencias Ambientales","Gestión Ambiental"],
  "Artes y Música": ["Artes Visuales","Música","Artes Escénicas","Teatro","Danza","Producción Musical"],
  "Turismo y Gastronomía": ["Turismo","Hotelería","Gastronomía","Gestión Hotelera"]
};

const sugerenciasIntereses = {
  libros: ["El guardián entre el centeno","1984","Rayuela","Dune","Cien años de soledad","Ciencia ficción","Terror / Thriller","Poesía"],
  peliculas: ["Before Sunrise","Better Call Saul","El Padrino","Interestelar","Anime","Cine argentino","Comedia","Ciencia ficción"],
  hobbies: ["Rock nacional","Tango","Gaming","Escribir / Editar","Tocar música","Gimnasio / Correr","Dibujar","Mate y charla"]
};

// === ESTADO DE LA APP ===
let perfil = null;
let intereses = { libros: [], peliculas: [], hobbies: [], sin_libros: false };
let miColaId = null;
let salaActual = null;
let parejaActual = null;
let mensajesChat = [];
let canalCola = null;
let canalMensajes = null;
let intervaloBusqueda = null;
let confirmandoSiguiente = false;
let parejaAbandono = false;
let timerEscribiendo = null;
let ultimoEnvioTyping = 0;
let parejaVistoEnPresence = false;

// [v1.2] Estado nuevo: aviso de entrada, avisos de sistema y notificaciones de pestaña
let parejaEnLinea = false;            // true mientras la otra persona está presente en la sala
let presenceInicializado = false;     // distingue el primer "sync" de las entradas posteriores
let avisosSistema = [];               // avisos discretos mostrados dentro del chat
let mensajesNoLeidos = 0;             // contador de mensajes nuevos con la pestaña oculta
const TITULO_ORIGINAL = "Campux · Chat universitario de Argentina";
const CLAVE_TEMA = "campux_theme";
const CLAVE_HISTORIAL = "campux_chat_history";
const MAX_HISTORIAL = 50;             // tope de salas guardadas en localStorage

// [v1.3] Estado del foro y de las pestañas superiores
const FORO_TABLA = "foro_mensajes";
const FORO_HORAS = 48;                // ventana de mensajes visibles
const FORO_MAX_RENDER = 300;          // tope de mensajes dibujados a la vez
const CLAVE_VOTOS_FORO = "campux_foro_votos";
const SS_MOD_ACTIVO = "campux_mod_activo";
const SS_MOD_CLAVE = "campux_mod_clave";
let pestanaActual = "chat";           // "chat" | "foro"
let foroApp = null;                   // contenedor #foro-app (hermano de #app)
let foroMensajes = [];
let canalForo = null;
let intervaloForo = null;
let estadoForo = "";
let foroErrorCarga = "";
let foroUltimoCantidad = -1;
let foroModerador = false;
let ultimoEnvioForo = 0;
let timerAvisoForo = null;

function obtenerAreaDeCarrera(carreraNombre, areaManual) {
  if (areaManual) return areaManual;
  for (const [area, lista] of Object.entries(carreras)) {
    if (lista.includes(carreraNombre)) return area;
  }
  return "Otra área";
}

function escaparHTML(str) {
  return String(str)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

function contieneEnlace(texto) {
  const patron = /(https?:\/\/|www\.|\b[a-z0-9-]+\.(com|ar|net|org|io|gg|me|co|edu|gob|tv|app|xyz)\b)/i;
  return patron.test(texto);
}

async function limpiarSuscripciones() {
  if (intervaloBusqueda) {
    clearInterval(intervaloBusqueda);
    intervaloBusqueda = null;
  }
  if (timerEscribiendo) {
    clearTimeout(timerEscribiendo);
    timerEscribiendo = null;
  }
  if (canalCola) {
    const c = canalCola;
    canalCola = null;
    await db.removeChannel(c);
  }
  if (canalMensajes) {
    const c = canalMensajes;
    canalMensajes = null;
    await db.removeChannel(c);
  }
  parejaVistoEnPresence = false;
  parejaEnLinea = false; // [v1.2]
  presenceInicializado = false; // [v1.2]
}

// ============================================================
// [v1.2] 1. MODO OSCURO (#theme-toggle)
// ============================================================
function aplicarTema(oscuro) {
  document.body.classList.toggle("dark-mode", oscuro);
  const btn = document.getElementById("theme-toggle");
  if (btn) btn.textContent = oscuro ? "☀️ Modo claro" : "🌙 Modo oscuro";
}

function initTema() {
  let guardado = null;
  try { guardado = localStorage.getItem(CLAVE_TEMA); } catch (e) { console.error(e); }
  aplicarTema(guardado === "dark");

  const btn = document.getElementById("theme-toggle");
  if (!btn) return;
  btn.addEventListener("click", () => {
    const oscuro = !document.body.classList.contains("dark-mode");
    aplicarTema(oscuro);
    try { localStorage.setItem(CLAVE_TEMA, oscuro ? "dark" : "light"); } catch (e) { console.error(e); }
  });
}

// ============================================================
// [v1.2] 2. HORA EN CADA MENSAJE (HH:MM, 24h)
// ============================================================
function fechaDeMensaje(m) {
  // Se calcula una sola vez por mensaje, así el respaldo new Date() no cambia entre renders
  if (!m._fecha) {
    const raw = m.created_at || m.creado_en;
    let d = raw ? new Date(raw) : new Date();
    if (isNaN(d.getTime())) d = new Date();
    m._fecha = d;
  }
  return m._fecha;
}

function horaDeMensaje(m) {
  const d = fechaDeMensaje(m);
  return String(d.getHours()).padStart(2, "0") + ":" + String(d.getMinutes()).padStart(2, "0");
}

// [v1.2] Estilos mínimos para los elementos nuevos (hora del mensaje y panel de historial)
function inyectarEstilosV12() {
  if (document.getElementById("campux-v12-style")) return;
  const st = document.createElement("style");
  st.id = "campux-v12-style";
  st.textContent = `
    .aviso-sistema { user-select: none; }
  `;
  document.head.appendChild(st);
}

// ============================================================
// [v1.2] 3. AVISOS DE SISTEMA (entrada de la otra persona)
// ============================================================
function agregarAvisoSistema(texto) {
  avisosSistema.push({ texto, ts: Date.now() });
  actualizarListaMensajes();
}

function reactivarChatPorReconexion() {
  // Si la otra persona había salido y vuelve a la sala, se rehabilita el envío
  parejaAbandono = false;
  document.getElementById("avisoAbandonoSala")?.remove();
  const input = document.getElementById("inputMsg");
  const btnEnviar = document.getElementById("btnEnviarMsg");
  if (input) {
    input.disabled = false;
    input.placeholder = "Escribí un mensaje de texto (sin links)...";
  }
  if (btnEnviar) {
    btnEnviar.disabled = false;
    btnEnviar.classList.remove("opacity-50", "cursor-not-allowed");
  }
}

function avisarEntradaPareja(esPrimerSync) {
  if (!salaActual || !parejaActual) return;
  if (parejaAbandono) reactivarChatPorReconexion();
  const nombre = parejaActual.nombre || "La otra persona";
  agregarAvisoSistema(esPrimerSync ? `${nombre} ya está en la sala.` : `${nombre} entró a la sala.`);
}

// ============================================================
// [v1.2] 4. NOTIFICACIÓN EN LA PESTAÑA DEL NAVEGADOR
// ============================================================
function sumarNoLeido() {
  if (pestanaActual !== "chat") mostrarPuntoChat(true); // [v1.3] aviso mientras estás en el foro
  if (!document.hidden) return;
  mensajesNoLeidos += 1;
  document.title = `(${mensajesNoLeidos}) Campux`;
}

function initNotificacionesPestana() {
  document.addEventListener("visibilitychange", () => {
    if (!document.hidden) {
      mensajesNoLeidos = 0;
      document.title = TITULO_ORIGINAL;
    }
  });
}

// ============================================================
// [v1.2] 5. HISTORIAL DE CHATS (#btn-history, #chat-history-panel, #chat-history-list)
// ============================================================
function leerHistorial() {
  try {
    const raw = localStorage.getItem(CLAVE_HISTORIAL);
    const arr = raw ? JSON.parse(raw) : [];
    return Array.isArray(arr) ? arr : [];
  } catch (e) {
    console.error(e);
    return [];
  }
}

function guardarHistorial(lista) {
  try {
    const ordenada = [...lista]
      .sort((a, b) => new Date(b.ultimaActividad) - new Date(a.ultimaActividad))
      .slice(0, MAX_HISTORIAL);
    localStorage.setItem(CLAVE_HISTORIAL, JSON.stringify(ordenada));
  } catch (e) {
    console.error(e);
  }
  refrescarPanelHistorialSiAbierto();
}

// Guarda (sin duplicar roomId) la sala en la que participa el usuario.
// Ojo: se guarda un snapshot de la otra persona SIN datos secretos.
function registrarSalaEnHistorial(salaId, otro, modo) {
  if (!perfil || !otro) return;
  const hist = leerHistorial();
  const snapshot = {
    username: otro.username,
    nombre: otro.nombre,
    edad: otro.edad,
    carrera: otro.carrera,
    area_carrera: otro.area_carrera,
    universidad: otro.universidad,
    tipo_institucion: otro.tipo_institucion,
    intereses: otro.intereses || {}
  };
  const entrada = {
    roomId: salaId,
    yo: perfil.username,
    username: otro.username,
    nombre: otro.nombre,
    carrera: otro.carrera,
    universidad: otro.universidad,
    modo: modo || "afinidad",
    pareja: snapshot,
    ultimaActividad: new Date().toISOString()
  };
  const idx = hist.findIndex(h => h.roomId === salaId);
  if (idx >= 0) hist[idx] = { ...hist[idx], ...entrada };
  else hist.push(entrada);
  guardarHistorial(hist);
}

// Actualiza la fecha/hora de última actividad de una sala (mensaje enviado o recibido)
function tocarHistorial(salaId) {
  if (!salaId) return;
  const hist = leerHistorial();
  const item = hist.find(h => h.roomId === salaId);
  if (!item) return;
  item.ultimaActividad = new Date().toISOString();
  guardarHistorial(hist);
}

function quitarDelHistorial(salaId) {
  guardarHistorial(leerHistorial().filter(h => h.roomId !== salaId));
}

function formatearFechaHistorial(iso) {
  const d = new Date(iso);
  if (isNaN(d.getTime())) return "";
  const dd = String(d.getDate()).padStart(2, "0");
  const mm = String(d.getMonth() + 1).padStart(2, "0");
  const hh = String(d.getHours()).padStart(2, "0");
  const mi = String(d.getMinutes()).padStart(2, "0");
  return `${dd}/${mm} ${hh}:${mi}`;
}

function renderHistorial() {
  const lista = document.getElementById("chat-history-list");
  if (!lista) return;

  if (!perfil) {
    lista.innerHTML = `<p class="text-sm text-slate-500 p-3">Ingresá a tu perfil (o usá “Ya tengo cuenta”) para ver tu historial de chats.</p>`;
    return;
  }

  const items = leerHistorial()
    .filter(h => !h.yo || h.yo === perfil.username)
    .sort((a, b) => new Date(b.ultimaActividad) - new Date(a.ultimaActividad));

  if (items.length === 0) {
    lista.innerHTML = `<p class="text-sm text-slate-500 p-3">Todavía no tenés chats guardados.</p>`;
    return;
  }

  lista.innerHTML = items.map(h => `
    <div class="history-item flex items-center gap-2 border border-slate-200 rounded-xl p-2 mb-2 bg-white hover:bg-indigo-50/60">
      <button type="button" data-room-id="${escaparHTML(h.roomId)}" class="flex-1 text-left p-1">
        <div class="font-semibold text-sm">${escaparHTML(h.nombre || "Sin nombre")} <span class="text-xs font-normal text-indigo-500">${escaparHTML(h.username || "")}</span></div>
        <div class="text-xs text-slate-500">${escaparHTML([h.carrera, h.universidad].filter(Boolean).join(" · "))}</div>
        <div class="text-[11px] text-slate-400">Última actividad: ${escaparHTML(formatearFechaHistorial(h.ultimaActividad))}</div>
      </button>
      <button type="button" data-del-room="${escaparHTML(h.roomId)}" title="Quitar del historial" class="text-slate-400 hover:text-rose-600 px-2 text-sm">✕</button>
    </div>
  `).join("");
}

function refrescarPanelHistorialSiAbierto() {
  const panel = document.getElementById("chat-history-panel");
  if (panel && !panel.classList.contains("hidden")) renderHistorial();
}

function cerrarPanelHistorial() {
  document.getElementById("chat-history-panel")?.classList.add("hidden");
}

// Reconecta a una sala vieja: los mensajes se cargan desde Supabase dentro de entrarASala
async function abrirChatDesdeHistorial(roomId) {
  cerrarPanelHistorial();
  cambiarPestana("chat"); // [v1.3] si estabas en el foro, vuelve al chat 1 a 1

  if (!perfil) {
    return alert("Ingresá a tu perfil primero (podés usar “Ya tengo cuenta”) para reabrir tus chats.");
  }
  const item = leerHistorial().find(h => h.roomId === roomId);
  if (!item) return;
  if (salaActual === roomId) return; // ya estás en esa sala

  // Si estaba buscando en la cola, se cancela la búsqueda antes de entrar
  if (miColaId) {
    const colaId = miColaId;
    miColaId = null;
    await limpiarSuscripciones();
    await db.from("cola_espera").delete().eq("id", colaId);
  }
  // Si estaba en otra sala, se avisa la salida antes de cambiar
  if (salaActual) {
    await emitirSalidaExplicita();
  }

  const { data: otro } = await db
    .from("usuarios")
    .select("*")
    .eq("username", item.username)
    .maybeSingle();

  const pareja = otro || item.pareja;
  if (!pareja) {
    return alert("No pudimos recuperar ese chat.");
  }
  if (otro && otro.bloqueado) {
    return alert("Esa cuenta fue suspendida por reportes de convivencia.");
  }

  // Respeta los reportes: no se reabre un chat con alguien que reportaste o que te reportó
  const [{ data: yoReporte }, { data: meReporto }] = await Promise.all([
    db.from("reportes").select("id").eq("reportante", perfil.username).eq("reportado", item.username).limit(1),
    db.from("reportes").select("id").eq("reportante", item.username).eq("reportado", perfil.username).limit(1)
  ]);
  if ((yoReporte && yoReporte.length) || (meReporto && meReporto.length)) {
    quitarDelHistorial(roomId);
    return alert("Este chat ya no está disponible.");
  }

  await entrarASala(roomId, pareja, item.modo || "afinidad", true);
}

function initHistorial() {
  const btn = document.getElementById("btn-history");
  const panel = document.getElementById("chat-history-panel");
  const lista = document.getElementById("chat-history-list");

  if (btn && panel) {
    btn.addEventListener("click", () => {
      panel.classList.toggle("hidden");
      if (!panel.classList.contains("hidden")) renderHistorial();
    });
  }

  // Delegación de eventos: el contenido de la lista se re-renderiza seguido
  if (lista) {
    lista.addEventListener("click", (ev) => {
      const del = ev.target.closest("[data-del-room]");
      if (del) {
        quitarDelHistorial(del.getAttribute("data-del-room"));
        return;
      }
      const abrir = ev.target.closest("[data-room-id]");
      if (abrir) {
        abrirChatDesdeHistorial(abrir.getAttribute("data-room-id"));
      }
    });
  }
}

// === 1. PANTALLA DE INICIO / ONBOARDING ===
function renderInicio() {
  limpiarSuscripciones();
  app.innerHTML = `
  <section class="space-y-5">
    <header class="flex flex-wrap items-center justify-between gap-3">
      <div>
        <div class="inline-flex items-center gap-2 bg-indigo-600 text-white px-3.5 py-1 rounded-full text-xs font-bold tracking-wide shadow-sm">
          <span>CAMPUX</span>
          <span class="opacity-75">· ARGENTINA</span>
        </div>
        <h1 class="text-4xl font-extrabold mt-2.5 leading-tight text-indigo-950">Conocé a alguien<br>con quien charlar.</h1>
        <p class="mt-1.5 text-slate-600">Chat de solo texto para estudiantes de universidades públicas y privadas.</p>
      </div>
    </header>

    <div class="card p-5 border-l-4 border-l-emerald-500 bg-gradient-to-r from-emerald-50/80 to-white">
      <h2 class="font-bold text-lg text-emerald-950">La universidad pública debe seguir siempre.</h2>
      <p class="text-sm text-emerald-900/80 mt-1">Un espacio abierto a estudiantes de universidades públicas y privadas de todo el país para hacer amistad, contactos o conocer pareja.</p>
    </div>

    <div class="card p-5">
      <h2 class="font-bold text-base text-indigo-950">Reglas de convivencia</h2>
      <ol class="list-decimal ml-5 mt-3 space-y-2 text-sm text-slate-700">
        <li><strong>Solo texto y sin enlaces:</strong> no se pueden enviar fotos, audios, videos ni links/URLs.</li>
        <li><strong>Respeto y cero acoso:</strong> prohibidos los insultos discriminatorios, amenazas, difusión de datos personales o mensajes sexuales no consentidos.</li>
        <li><strong>Cero spam ni estafas:</strong> nada de cadenas, promociones falsas, links sospechosos ni ventas no deseadas.</li>
        <li><strong>Moderación por @username:</strong> las conductas que rompan las reglas pueden ser reportadas y derivar en bloqueo.</li>
        <li><strong>Libertad para cortar:</strong> podés tocar “Siguiente” o “Reportar / Bloquear” en cualquier momento sin culpa.</li>
      </ol>
      <label class="flex items-center gap-2.5 mt-4 p-3 rounded-xl bg-indigo-50/70 text-sm font-semibold text-indigo-950 cursor-pointer">
        <input id="reglas" type="checkbox" class="w-4 h-4 accent-indigo-600 rounded">
        <span>Leí y acepto las reglas de Campux</span>
      </label>
    </div>

    <form onsubmit="guardarPerfil(event)" class="card p-5 space-y-4">
      <div class="flex items-center justify-between gap-2">
        <h2 class="font-bold text-lg text-indigo-950">Tu perfil rápido</h2>
        <button type="button" onclick="abrirRecuperar()" class="text-sm font-semibold text-indigo-600 hover:underline">Ya tengo cuenta</button>
      </div>

      <input id="nombre" required placeholder="Nombre o apodo" class="w-full border border-slate-200 rounded-xl p-3 focus:outline-none focus:border-indigo-500">

      <div class="flex gap-2">
        <input id="username" required pattern="^@[a-zA-Z0-9_]{2,20}$" title="Debe empezar con @ y usar letras, números o guion bajo" placeholder="@tu_usuario" class="w-full border border-slate-200 rounded-xl p-3 focus:outline-none focus:border-indigo-500">
        <button type="button" onclick="aleatorio()" class="border border-indigo-200 bg-indigo-50 text-indigo-700 rounded-xl px-4 text-sm font-semibold hover:bg-indigo-100">Generar</button>
      </div>

      <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <input id="edad" required type="number" min="18" max="35" placeholder="Tu edad (18 a 35)" class="w-full border border-slate-200 rounded-xl p-3 focus:outline-none focus:border-indigo-500">
        <select id="tipo" class="w-full border border-slate-200 rounded-xl p-3 bg-white focus:outline-none focus:border-indigo-500">
          <option value="Pública">Universidad Pública</option>
          <option value="Privada">Universidad Privada</option>
        </select>
      </div>

      <div class="space-y-2">
        <input id="filtroUni" oninput="filtrarUniversidades()" placeholder="Buscar universidad (ej. UBA, UNLa, UTN, UADE...)" class="w-full border border-slate-200 rounded-xl p-2.5 text-sm bg-slate-50">
        <select id="uni" onchange="toggleOtraUni()" class="w-full border border-slate-200 rounded-xl p-3 bg-white">
          ${universidades.map(x => `<option value="${x}">${x}</option>`).join("")}
        </select>
        <input id="otraUni" placeholder="Escribí el nombre de tu universidad" class="hidden w-full border border-slate-200 rounded-xl p-3">
      </div>

      <div class="space-y-2">
        <input id="filtroCarrera" oninput="filtrarCarreras()" placeholder="Buscar carrera (ej. Abogacía, Sistemas, Enfermería...)" class="w-full border border-slate-200 rounded-xl p-2.5 text-sm bg-slate-50">
        <select id="carrera" onchange="toggleOtraCarrera()" class="w-full border border-slate-200 rounded-xl p-3 bg-white">
          ${opcionesCarrerasHTML("")}
        </select>
        <div id="bloqueOtraCarrera" class="hidden grid grid-cols-1 sm:grid-cols-2 gap-2">
          <input id="otraCarreraNombre" placeholder="Nombre de tu carrera" class="w-full border border-slate-200 rounded-xl p-3">
          <select id="otraCarreraArea" class="w-full border border-slate-200 rounded-xl p-3 bg-white">
            ${Object.keys(carreras).map(a => `<option value="${a}">${a}</option>`).join("")}
            <option value="Otra área">Otra área</option>
          </select>
        </div>
      </div>

      <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <select id="busca" class="w-full border border-slate-200 rounded-xl p-3 bg-white">
          <option value="Ambas">Busco: Pareja o Amistad</option>
          <option value="Pareja">Busco: Pareja</option>
          <option value="Amistad">Busco: Amistad</option>
          <option value="Contactos">Busco: Contactos</option>
        </select>
        <select id="orientacion" class="w-full border border-slate-200 rounded-xl p-3 bg-white">
          <option>Prefiero no decirlo</option>
          <option>Heterosexual</option>
          <option>Homosexual</option>
          <option>Bisexual</option>
          <option>Pansexual</option>
        </select>
      </div>

      <div class="grid grid-cols-2 gap-3">
        <div>
          <label class="text-xs text-slate-500 block mb-1">Edad mínima buscada (18+)</label>
          <input id="edadMin" type="number" min="18" max="35" value="18" class="w-full border border-slate-200 rounded-xl p-3">
        </div>
        <div>
          <label class="text-xs text-slate-500 block mb-1">Edad máxima buscada</label>
          <input id="edadMax" type="number" min="18" max="35" value="28" class="w-full border border-slate-200 rounded-xl p-3">
        </div>
      </div>

      <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <input id="pregunta" required placeholder="Pregunta secreta (ej. ¿Mascota?)" class="w-full border border-slate-200 rounded-xl p-3">
        <input id="respuesta" required placeholder="Respuesta secreta" class="w-full border border-slate-200 rounded-xl p-3">
      </div>

      <button id="btnGuardarPerfil" class="w-full bg-indigo-600 text-white rounded-xl p-3.5 font-bold hover:bg-indigo-700 shadow-sm transition">Continuar a intereses</button>
    </form>

    <div id="modalRecuperar" class="hidden card p-5 space-y-3 border-2 border-indigo-500">
      <h3 class="font-bold text-indigo-950">Recuperar mi cuenta de Campux</h3>
      <input id="recUser" placeholder="@tu_usuario" class="w-full border border-slate-200 rounded-xl p-3">
      <input id="recResp" placeholder="Tu respuesta secreta" class="w-full border border-slate-200 rounded-xl p-3">
      <div class="flex gap-2">
        <button type="button" onclick="ejecutarRecuperar()" class="bg-indigo-600 text-white rounded-xl px-4 py-2.5 text-sm font-semibold">Entrar</button>
        <button type="button" onclick="document.getElementById('modalRecuperar').classList.add('hidden')" class="border rounded-xl px-4 py-2.5 text-sm">Cancelar</button>
      </div>
    </div>
  </section>`;
}

function filtrarUniversidades() {
  const q = document.getElementById("filtroUni").value.toLowerCase();
  const sel = document.getElementById("uni");
  const matches = universidades.filter(u => u.toLowerCase().includes(q));
  if (!matches.includes("Otra")) matches.push("Otra");
  sel.innerHTML = matches.map(x => `<option value="${x}">${x}</option>`).join("");
  toggleOtraUni();
}

function toggleOtraUni() {
  const val = document.getElementById("uni").value;
  document.getElementById("otraUni").classList.toggle("hidden", val !== "Otra");
  // [v1.3] Sugiere Pública/Privada según la universidad elegida (se puede cambiar a mano)
  const tipoSel = document.getElementById("tipo");
  if (tipoSel && val !== "Otra") {
    tipoSel.value = siglasPrivadas.has(siglaUniversidad(val)) ? "Privada" : "Pública";
  }
}

function toggleOtraCarrera() {
  const val = document.getElementById("carrera").value;
  document.getElementById("bloqueOtraCarrera").classList.toggle("hidden", val !== "Otra carrera");
}

// [v1.3] Buscador de carreras (sin tildes ni mayúsculas) y armado de opciones por área
function normalizarTexto(s) {
  return String(s || "").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
}

function opcionesCarrerasHTML(filtro = "") {
  const q = normalizarTexto(filtro.trim());
  const grupos = Object.entries(carreras).map(([area, lista]) => {
    const coinciden = q
      ? lista.filter(c => normalizarTexto(c).includes(q) || normalizarTexto(area).includes(q))
      : lista;
    return coinciden.length
      ? `<optgroup label="${area}">${coinciden.map(c => `<option value="${c}" data-area="${area}">${c}</option>`).join("")}</optgroup>`
      : "";
  }).join("");
  return grupos + `<option value="Otra carrera" data-area="Otra área">Otra carrera</option>`;
}

function filtrarCarreras() {
  const q = document.getElementById("filtroCarrera").value;
  document.getElementById("carrera").innerHTML = opcionesCarrerasHTML(q);
  toggleOtraCarrera();
}

function aleatorio() {
  const bases = ["mate_cosmico","cursada","facu_arg","apunte_vivo","finales_ok","charla_sur"];
  const pick = bases[Math.floor(Math.random() * bases.length)];
  document.getElementById("username").value = "@" + pick + Math.floor(10 + Math.random() * 890);
}

function abrirRecuperar() {
  document.getElementById("modalRecuperar").classList.remove("hidden");
}

async function ejecutarRecuperar() {
  let u = document.getElementById("recUser").value.trim().toLowerCase();
  if (!u.startsWith("@")) u = "@" + u;
  const r = document.getElementById("recResp").value.trim().toLowerCase();

  const { data, error } = await db
    .from("usuarios")
    .select("*")
    .eq("username", u)
    .maybeSingle();

  if (error || !data) {
    return alert("No encontramos ese @username en Campux.");
  }
  if (data.bloqueado) {
    return alert("Esta cuenta fue suspendida por reportes de convivencia.");
  }
  if ((data.respuesta_secreta || "").toLowerCase() !== r) {
    return alert("La respuesta secreta no coincide.");
  }

  perfil = data;
  intereses = data.intereses || { libros: [], peliculas: [], hobbies: [], sin_libros: false };
  intereses.libros = intereses.libros || [];
  intereses.peliculas = intereses.peliculas || [];
  intereses.hobbies = intereses.hobbies || [];
  renderLobby();
}

async function guardarPerfil(e) {
  e.preventDefault();
  if (!document.getElementById("reglas").checked) {
    return alert("Tenés que aceptar las reglas de convivencia para continuar.");
  }

  const edad = Number(document.getElementById("edad").value);
  const edadMin = Math.max(18, Number(document.getElementById("edadMin").value) || 18);
  const edadMax = Math.min(35, Number(document.getElementById("edadMax").value) || 35);

  if (edad < 18 || edad > 35) {
    return alert("La edad debe estar entre 18 y 35 años.");
  }
  if (edadMin > edadMax) {
    return alert("La edad mínima buscada no puede ser mayor que la máxima.");
  }

  const btn = document.getElementById("btnGuardarPerfil");
  btn.disabled = true;
  btn.textContent = "Guardando perfil...";
  const restaurarBoton = () => {
    btn.disabled = false;
    btn.textContent = "Continuar a intereses";
  };

  const uniElegida = document.getElementById("uni").value === "Otra"
    ? (document.getElementById("otraUni").value.trim() || "Otra universidad")
    : document.getElementById("uni").value;

  const carreraSelect = document.getElementById("carrera");
  const esOtra = carreraSelect.value === "Otra carrera";
  const carreraNombre = esOtra
    ? (document.getElementById("otraCarreraNombre").value.trim() || "Otra carrera")
    : carreraSelect.value;
  const areaCarrera = esOtra
    ? document.getElementById("otraCarreraArea").value
    : carreraSelect.options[carreraSelect.selectedIndex].dataset.area || obtenerAreaDeCarrera(carreraNombre);

  let userClean = document.getElementById("username").value.trim().toLowerCase();
  if (!userClean.startsWith("@")) userClean = "@" + userClean;

  const nuevoPerfil = {
    username: userClean,
    nombre: document.getElementById("nombre").value.trim(),
    edad,
    tipo_institucion: document.getElementById("tipo").value,
    universidad: uniElegida,
    carrera: carreraNombre,
    area_carrera: areaCarrera,
    orientacion: document.getElementById("orientacion").value,
    busca: document.getElementById("busca").value,
    edad_min: edadMin,
    edad_max: edadMax,
    pregunta_secreta: document.getElementById("pregunta").value.trim(),
    respuesta_secreta: document.getElementById("respuesta").value.trim(),
    intereses
  };

  const { data: existente, error: errExistente } = await db
    .from("usuarios")
    .select("username, respuesta_secreta, bloqueado")
    .eq("username", userClean)
    .maybeSingle();

  if (errExistente) {
    console.error(errExistente);
    restaurarBoton();
    return alert("Error de Supabase: " + (errExistente.message || JSON.stringify(errExistente)));
  }

  if (existente) {
    if (existente.bloqueado) {
      restaurarBoton();
      return alert("Ese @username está bloqueado.");
    }
    if ((existente.respuesta_secreta || "").toLowerCase() !== nuevoPerfil.respuesta_secreta.toLowerCase()) {
      restaurarBoton();
      return alert("Ese @username ya está en uso. Elegí otro o usá 'Ya tengo cuenta' con tu respuesta secreta.");
    }
  }

  const { data, error } = await db
    .from("usuarios")
    .upsert(nuevoPerfil)
    .select()
    .single();

  if (error) {
    restaurarBoton();
    console.error(error);
    return alert("Error de Supabase: " + (error.message || JSON.stringify(error)));
  }

  perfil = data;
  renderIntereses();
}

// === 2. TEST RÁPIDO DE INTERESES ===
function renderIntereses() {
  app.innerHTML = `
  <section class="space-y-5">
    <div>
      <span class="text-xs font-bold text-indigo-600 uppercase tracking-wider">Paso 2 de 3</span>
      <h1 class="text-3xl font-extrabold mt-1 text-indigo-950">Tus intereses</h1>
      <p class="text-sm text-slate-600 mt-1">Elegí etiquetas o escribí hasta 3 propias por bloque para conectar por afinidad.</p>
    </div>

    <div class="card p-5 space-y-3">
      <div class="flex flex-wrap items-center justify-between gap-2">
        <h2 class="font-bold text-indigo-950">Libros favoritos</h2>
        <button type="button" onclick="toggleSinLibros()" class="tag tag-no-books ${intereses.sin_libros ? "active" : ""}">
          ${intereses.sin_libros ? "✓ No me interesan los libros" : "No me interesan los libros"}
        </button>
      </div>

      ${intereses.sin_libros ? `
        <p class="text-xs text-rose-700 bg-rose-50 px-3 py-2 rounded-xl">Genial, no vamos a pedirte libros ni te va a restar afinidad.</p>
      ` : `
        <div class="flex flex-wrap gap-2">
          ${sugerenciasIntereses.libros.map(item => {
            const active = intereses.libros.includes(item) ? "active" : "";
            return `<button type="button" onclick="toggleInteres('libros','${item.replace(/'/g,"\\'")}')" class="tag ${active}">${item}</button>`;
          }).join("")}
        </div>
        <div class="flex gap-2 pt-1">
          <input id="custom_libros" placeholder="Agregar libro propio (máx. 3)" maxlength="60" class="flex-1 border border-slate-200 rounded-xl px-3 py-2 text-sm">
          <button type="button" onclick="agregarInteresPropio('libros')" class="border border-indigo-200 bg-indigo-50 text-indigo-700 rounded-xl px-4 py-2 text-sm font-semibold">Sumar</button>
        </div>
        <div class="flex flex-wrap gap-1.5">
          ${intereses.libros.map(i => `<span class="text-xs bg-indigo-100 text-indigo-900 px-2.5 py-1 rounded-full font-medium">${escaparHTML(i)}</span>`).join("")}
        </div>
      `}
    </div>

    ${["peliculas","hobbies"].map(cat => {
      const titulo = cat === "peliculas" ? "Películas / Series favoritas" : "Hobbies / Música";
      return `
      <div class="card p-5 space-y-3">
        <div class="flex items-center justify-between">
          <h2 class="font-bold text-indigo-950">${titulo}</h2>
          <span class="text-xs text-slate-500">${intereses[cat].length} seleccionados</span>
        </div>
        <div class="flex flex-wrap gap-2">
          ${sugerenciasIntereses[cat].map(item => {
            const active = intereses[cat].includes(item) ? "active" : "";
            return `<button type="button" onclick="toggleInteres('${cat}','${item.replace(/'/g,"\\'")}')" class="tag ${active}">${item}</button>`;
          }).join("")}
        </div>
        <div class="flex gap-2 pt-1">
          <input id="custom_${cat}" placeholder="Agregar interés propio (máx. 3)" maxlength="60" class="flex-1 border border-slate-200 rounded-xl px-3 py-2 text-sm">
          <button type="button" onclick="agregarInteresPropio('${cat}')" class="border border-indigo-200 bg-indigo-50 text-indigo-700 rounded-xl px-4 py-2 text-sm font-semibold">Sumar</button>
        </div>
        <div class="flex flex-wrap gap-1.5">
          ${intereses[cat].map(i => `<span class="text-xs bg-indigo-100 text-indigo-900 px-2.5 py-1 rounded-full font-medium">${escaparHTML(i)}</span>`).join("")}
        </div>
      </div>`;
    }).join("")}

    <div class="flex gap-3">
      <button type="button" onclick="renderInicio()" class="border border-slate-200 rounded-xl px-5 py-3 text-sm font-semibold bg-white">Volver</button>
      <button type="button" onclick="guardarIntereses()" class="flex-1 bg-indigo-600 text-white rounded-xl py-3 font-bold hover:bg-indigo-700">Ir al lobby de búsqueda</button>
    </div>
  </section>`;
}

function toggleSinLibros() {
  intereses.sin_libros = !intereses.sin_libros;
  if (intereses.sin_libros) {
    intereses.libros = [];
  }
  renderIntereses();
}

function toggleInteres(cat, val) {
  if (intereses[cat].includes(val)) {
    intereses[cat] = intereses[cat].filter(x => x !== val);
  } else {
    intereses[cat].push(val);
  }
  renderIntereses();
}

function agregarInteresPropio(cat) {
  const input = document.getElementById("custom_" + cat);
  const val = input.value.trim();
  if (!val) return;
  const propias = intereses[cat].filter(x => !sugerenciasIntereses[cat].includes(x));
  if (propias.length >= 3) return alert("Podés sumar hasta 3 intereses propios en este bloque.");
  if (!intereses[cat].includes(val)) intereses[cat].push(val);
  input.value = "";
  renderIntereses();
}

async function guardarIntereses() {
  if (!perfil) return;
  const { error } = await db
    .from("usuarios")
    .update({ intereses })
    .eq("username", perfil.username);

  if (error) console.error(error);
  perfil.intereses = intereses;
  renderLobby();
}

// === 3. LOBBY DE BÚSQUEDA ===
function renderLobby() {
  limpiarSuscripciones();
  const todosIntereses = [
    ...(intereses.sin_libros ? ["No me interesan los libros"] : intereses.libros),
    ...intereses.peliculas,
    ...intereses.hobbies
  ];

  app.innerHTML = `
  <section class="space-y-5">
    <div class="card p-5 space-y-2 border-t-4 border-t-indigo-600">
      <div class="flex items-center justify-between gap-2">
        <div>
          <h1 class="text-2xl font-extrabold text-indigo-950">${escaparHTML(perfil.nombre)} <span class="text-base font-normal text-indigo-500">${escaparHTML(perfil.username)}</span> ${htmlTagUni(perfil.universidad, perfil.carrera)}</h1>
          <p class="text-sm text-slate-600">${perfil.edad} años · ${escaparHTML(perfil.carrera)} (${escaparHTML(perfil.area_carrera)}) · ${escaparHTML(perfil.universidad)} (${escaparHTML(perfil.tipo_institucion)})</p>
        </div>
        <button onclick="renderIntereses()" class="border border-indigo-200 bg-indigo-50 text-indigo-700 rounded-xl px-3 py-2 text-xs font-semibold">Editar intereses</button>
      </div>
      <p class="text-xs text-slate-500 pt-1">Buscando: <strong>${escaparHTML(perfil.busca)}</strong> · Intereses: ${todosIntereses.length ? escaparHTML(todosIntereses.join(", ")) : "Sin etiquetas seleccionadas"}</p>
    </div>

    <div class="card p-5 space-y-4">
      <h2 class="font-bold text-lg text-indigo-950">Configurar búsqueda en vivo</h2>

      <div>
        <label class="text-xs font-bold text-slate-500 block mb-2">ALCANCE UNIVERSITARIO</label>
        <div class="grid grid-cols-1 sm:grid-cols-2 gap-2">
          <label class="border border-slate-200 rounded-xl p-3 flex items-center gap-2 text-sm cursor-pointer hover:bg-indigo-50/40">
            <input type="radio" name="alcance" value="misma" checked class="accent-indigo-600">
            <span>Solo gente de mi universidad</span>
          </label>
          <label class="border border-slate-200 rounded-xl p-3 flex items-center gap-2 text-sm cursor-pointer hover:bg-indigo-50/40">
            <input type="radio" name="alcance" value="todas" class="accent-indigo-600">
            <span>Cualquier universidad de Argentina</span>
          </label>
        </div>
      </div>

      <div class="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
        <button onclick="buscarChatEnVivo('afinidad')" class="bg-indigo-600 text-white rounded-2xl p-4 text-left hover:bg-indigo-700 shadow-sm transition">
          <div class="font-bold text-base">Buscar por afinidad</div>
          <div class="text-xs text-indigo-100 mt-1">Prioriza intereses en común y carreras equivalentes (ej. Abogacía / Derecho, Audiovisión / Imagen y Sonido).</div>
        </button>
        <button onclick="buscarChatEnVivo('azar')" class="border-2 border-emerald-500 bg-emerald-50/60 text-emerald-950 rounded-2xl p-4 text-left hover:bg-emerald-100/70 transition">
          <div class="font-bold text-base">Chat al azar</div>
          <div class="text-xs text-emerald-800 mt-1">Conecta rápido con alguien conectado dentro del alcance elegido.</div>
        </button>
      </div>
    </div>

    <button onclick="renderInicio()" class="text-sm font-semibold text-indigo-600 hover:underline">Volver al inicio / cambiar perfil</button>
  </section>`;
}

// === EMPAREJAMIENTO REAL EN SUPABASE ===
function calcularAfinidad(otroUsuario) {
  const misTags = [...(intereses.libros || []), ...(intereses.peliculas || []), ...(intereses.hobbies || [])];
  const intOtro = otroUsuario.intereses || {};
  const susTags = [...(intOtro.libros || []), ...(intOtro.peliculas || []), ...(intOtro.hobbies || [])];

  let puntos = 0;
  if (otroUsuario.area_carrera === perfil.area_carrera) puntos += 3;
  if (otroUsuario.universidad === perfil.universidad) puntos += 1;
  for (const tag of misTags) {
    if (susTags.includes(tag)) puntos += 2;
  }
  return puntos;
}

function esCompatible(otroUsuario, alcance) {
  if (!otroUsuario || otroUsuario.username === perfil.username) return false;
  if (otroUsuario.bloqueado) return false;
  if (alcance === "misma" && otroUsuario.universidad !== perfil.universidad) return false;
  if (otroUsuario.edad < perfil.edad_min || otroUsuario.edad > perfil.edad_max) return false;
  if (perfil.edad < otroUsuario.edad_min || perfil.edad > otroUsuario.edad_max) return false;

  // "Ambas" es compatible con todo; el resto tiene que coincidir exactamente
  if (perfil.busca !== "Ambas" && otroUsuario.busca !== "Ambas" && perfil.busca !== otroUsuario.busca) {
    return false;
  }
  return true;
}

async function buscarChatEnVivo(modo) {
  const alcance = document.querySelector('input[name="alcance"]:checked').value;

  app.innerHTML = `
  <section class="card p-8 text-center space-y-4">
    <div class="w-12 h-12 mx-auto rounded-full border-4 border-indigo-200 border-t-indigo-600 animate-spin"></div>
    <h2 class="text-xl font-bold text-indigo-950">Buscando estudiante conectado...</h2>
    <p class="text-sm text-slate-600">Modo: <strong>${modo === "afinidad" ? "Afinidad" : "Azar"}</strong> · Alcance: <strong>${alcance === "misma" ? "Mi universidad" : "Todo el país"}</strong></p>
    <p class="text-xs text-slate-400">Tip: podés abrir otra pestaña con otro @username para probar el cruce en vivo.</p>
    <button onclick="cancelarBusqueda()" class="border border-slate-300 rounded-xl px-5 py-2.5 text-sm font-semibold hover:bg-slate-50">Cancelar búsqueda</button>
  </section>`;

  await db.from("cola_espera").delete().eq("username", perfil.username);

  // Usuarios que yo reporté + usuarios que me reportaron a mí: no se cruzan
  const [{ data: misReportes }, { data: reportesAMi }] = await Promise.all([
    db.from("reportes").select("reportado").eq("reportante", perfil.username),
    db.from("reportes").select("reportante").eq("reportado", perfil.username)
  ]);
  const excluidos = new Set([
    ...(misReportes || []).map(r => r.reportado),
    ...(reportesAMi || []).map(r => r.reportante)
  ]);

  const { data: enCola } = await db
    .from("cola_espera")
    .select("*, usuarios(*)")
    .eq("estado", "buscando")
    .neq("username", perfil.username);

  const candidatosValidos = (enCola || []).filter(item => {
    const u = item.usuarios;
    if (!u || excluidos.has(u.username)) return false;
    // Si el otro buscaba solo su universidad, tiene que ser la mía
    if (item.alcance === "misma" && u.universidad !== perfil.universidad) return false;
    return esCompatible(u, alcance);
  });

  if (candidatosValidos.length > 0) {
    let elegido;
    if (modo === "afinidad") {
      candidatosValidos.sort((a, b) => calcularAfinidad(b.usuarios) - calcularAfinidad(a.usuarios));
      elegido = candidatosValidos[0];
    } else {
      elegido = candidatosValidos[Math.floor(Math.random() * candidatosValidos.length)];
    }

    const nuevaSalaId = crypto.randomUUID();

    const { data: actualizado } = await db
      .from("cola_espera")
      .update({
        estado: "conectado",
        sala_id: nuevaSalaId,
        pareja_username: perfil.username
      })
      .eq("id", elegido.id)
      .eq("estado", "buscando")
      .select()
      .maybeSingle();

    if (actualizado) {
      await entrarASala(nuevaSalaId, elegido.usuarios, modo);
      return;
    }
  }

  const { data: miFila, error } = await db
    .from("cola_espera")
    .insert({
      username: perfil.username,
      modo,
      alcance,
      estado: "buscando"
    })
    .select()
    .single();

  if (error || !miFila) {
    console.error(error);
    alert("Error al entrar en la cola de búsqueda.");
    return renderLobby();
  }

  miColaId = miFila.id;

  canalCola = db
    .channel("cola_" + miColaId)
    .on(
      "postgres_changes",
      { event: "UPDATE", schema: "public", table: "cola_espera", filter: `id=eq.${miColaId}` },
      async (payload) => {
        if (payload.new.estado === "conectado" && payload.new.sala_id) {
          await completarMatchEntrante(payload.new.sala_id, payload.new.pareja_username, modo);
        }
      }
    )
    .subscribe();

  intervaloBusqueda = setInterval(async () => {
    if (!miColaId) return;
    const { data: check } = await db
      .from("cola_espera")
      .select("*")
      .eq("id", miColaId)
      .maybeSingle();

    if (check && check.estado === "conectado" && check.sala_id) {
      await completarMatchEntrante(check.sala_id, check.pareja_username, modo);
    }
  }, 2500);
}

async function completarMatchEntrante(salaId, parejaUsername, modo) {
  // Evita que el canal realtime y el polling disparen el match dos veces
  if (!miColaId) return;
  const colaId = miColaId;
  miColaId = null;

  await limpiarSuscripciones();
  await db.from("cola_espera").delete().eq("id", colaId);

  const { data: otro } = await db
    .from("usuarios")
    .select("*")
    .eq("username", parejaUsername)
    .single();

  if (otro) {
    await entrarASala(salaId, otro, modo);
  } else {
    renderLobby();
  }
}

async function cancelarBusqueda() {
  const colaId = miColaId;
  miColaId = null;
  await limpiarSuscripciones();
  if (colaId) {
    await db.from("cola_espera").delete().eq("id", colaId);
  }
  renderLobby();
}

// === 4. SALA DE CHAT EN TIEMPO REAL ===
function mostrarEscribiendo(activo) {
  const el = document.getElementById("indicadorEscribiendo");
  if (!el || parejaAbandono) return;
  if (activo) {
    el.textContent = `${parejaActual?.nombre || "La otra persona"} está escribiendo...`;
    el.classList.remove("hidden");
  } else {
    el.textContent = "";
    el.classList.add("hidden");
  }
}

function notificarParejaAbandono() {
  if (!salaActual || parejaAbandono) return;
  parejaAbandono = true;
  mostrarEscribiendo(false);

  const box = document.getElementById("mensajes");
  if (box && !document.getElementById("avisoAbandonoSala")) {
    box.insertAdjacentHTML("beforeend", `
      <div id="avisoAbandonoSala" class="my-2 text-center">
        <span class="inline-block bg-rose-50 border border-rose-200 text-rose-700 text-xs font-semibold px-3.5 py-1.5 rounded-full">
          ${escaparHTML(parejaActual?.nombre || "El otro usuario")} abandonó el chat.
        </span>
      </div>
    `);
    box.scrollTop = box.scrollHeight;
  }

  const input = document.getElementById("inputMsg");
  const btnEnviar = document.getElementById("btnEnviarMsg");
  if (input) {
    input.disabled = true;
    input.placeholder = "El chat finalizó porque la otra persona salió.";
  }
  if (btnEnviar) {
    btnEnviar.disabled = true;
    btnEnviar.classList.add("opacity-50", "cursor-not-allowed");
  }
}

async function emitirSalidaExplicita() {
  if (!canalMensajes || !salaActual) return;
  try {
    await canalMensajes.send({
      type: "broadcast",
      event: "user_left",
      payload: { username: perfil?.username }
    });
  } catch (e) {
    console.error(e);
  }
}

window.addEventListener("beforeunload", () => {
  try {
    if (salaActual && canalMensajes) {
      canalMensajes.send({
        type: "broadcast",
        event: "user_left",
        payload: { username: perfil?.username }
      });
    }
    // Si estaba esperando en la cola, intento sacarlo (mejor esfuerzo)
    if (miColaId) {
      db.from("cola_espera").delete().eq("id", miColaId);
    }
  } catch (e) {
    console.error(e);
  }
});

// [v1.2] Reemplaza la lista con lo que trae el servidor (polling), detectando mensajes nuevos de la otra persona
function reemplazarMensajesDesdeServidor(ultimos) {
  const idsPrevios = new Set(mensajesChat.map(m => m.id));
  const fechasPrevias = new Map(mensajesChat.map(m => [m.id, m._fecha]));
  const nuevosDelOtro = ultimos.filter(m => !idsPrevios.has(m.id) && m.emisor !== perfil.username);

  // Conserva la hora ya calculada de los mensajes que ya teníamos
  ultimos.forEach(m => {
    const f = fechasPrevias.get(m.id);
    if (f) m._fecha = f;
  });

  mensajesChat = ultimos;
  nuevosDelOtro.forEach(() => sumarNoLeido());
  if (nuevosDelOtro.length) tocarHistorial(salaActual);
  actualizarListaMensajes();
}

// [v1.2] Nuevo parámetro desdeHistorial: true cuando se reabre una sala guardada
async function entrarASala(salaId, otroUsuario, modo, desdeHistorial = false) {
  await limpiarSuscripciones();
  salaActual = salaId;
  parejaActual = otroUsuario;
  mensajesChat = [];
  confirmandoSiguiente = false;
  parejaAbandono = false;
  parejaVistoEnPresence = false;
  parejaEnLinea = false;          // [v1.2]
  presenceInicializado = false;   // [v1.2]
  avisosSistema = [];             // [v1.2]
  mensajesNoLeidos = 0;           // [v1.2]
  document.title = TITULO_ORIGINAL; // [v1.2]

  // [v1.2] Guarda/actualiza la sala en el historial local y cierra el panel por si quedó abierto
  registrarSalaEnHistorial(salaId, otroUsuario, modo);
  cerrarPanelHistorial();

  const misTags = [...(intereses.libros || []), ...(intereses.peliculas || []), ...(intereses.hobbies || [])];
  const intOtro = otroUsuario.intereses || {};
  const susTags = [...(intOtro.libros || []), ...(intOtro.peliculas || []), ...(intOtro.hobbies || [])];
  const comunes = misTags.filter(t => susTags.includes(t));
  const areaComun = otroUsuario.area_carrera === perfil.area_carrera ? [otroUsuario.area_carrera] : [];

  renderChat(comunes, areaComun, modo);

  // [v1.2] Aviso discreto al reabrir un chat viejo desde el historial
  if (desdeHistorial) {
    avisosSistema.push({
      texto: "Reabriste un chat anterior. Si la otra persona no está conectada, verá tus mensajes cuando vuelva a abrirlo desde su historial.",
      ts: Date.now()
    });
  }

  // Carga los mensajes guardados de la sala (sirve tanto para salas nuevas como para las del historial)
  const { data: iniciales } = await db
    .from("mensajes")
    .select("*")
    .eq("sala_id", salaId)
    .order("creado_en", { ascending: true });

  if (iniciales && iniciales.length > 0) {
    mensajesChat = iniciales;
  }
  actualizarListaMensajes();

  canalMensajes = db
    .channel("sala_" + salaId, {
      config: {
        presence: { key: perfil.username }
      }
    })
    .on(
      "postgres_changes",
      { event: "INSERT", schema: "public", table: "mensajes", filter: `sala_id=eq.${salaId}` },
      (payload) => {
        if (!mensajesChat.some(m => m.id === payload.new.id)) {
          mensajesChat.push(payload.new);
          mostrarEscribiendo(false);
          actualizarListaMensajes();
          // [v1.2] Notificación de pestaña + actividad del historial para mensajes de la otra persona
          if (payload.new.emisor !== perfil.username) {
            sumarNoLeido();
            tocarHistorial(salaActual);
          }
        }
      }
    )
    .on(
      "broadcast",
      { event: "typing" },
      (payload) => {
        if (payload?.payload?.username && payload.payload.username !== perfil.username) {
          mostrarEscribiendo(true);
          if (timerEscribiendo) clearTimeout(timerEscribiendo);
          timerEscribiendo = setTimeout(() => mostrarEscribiendo(false), 2200);
        }
      }
    )
    .on(
      "broadcast",
      { event: "user_left" },
      (payload) => {
        if (payload?.payload?.username && payload.payload.username !== perfil.username) {
          notificarParejaAbandono();
        }
      }
    )
    .on("presence", { event: "sync" }, () => {
      if (!canalMensajes || !parejaActual) return;
      const state = canalMensajes.presenceState();
      const hayPareja = Boolean(state[parejaActual.username] && state[parejaActual.username].length > 0);
      if (hayPareja) {
        parejaVistoEnPresence = true;
        // [v1.2] Aviso de que la otra persona entró / ya estaba en la sala
        if (!parejaEnLinea) {
          parejaEnLinea = true;
          avisarEntradaPareja(!presenceInicializado);
        }
      } else {
        parejaEnLinea = false; // [v1.2]
        if (parejaVistoEnPresence && !parejaAbandono) {
          notificarParejaAbandono();
        }
      }
      presenceInicializado = true; // [v1.2]
    })
    .subscribe(async (status) => {
      if (status === "SUBSCRIBED" && canalMensajes) {
        await canalMensajes.track({ username: perfil.username, online_at: new Date().toISOString() });
      }
    });

  intervaloBusqueda = setInterval(async () => {
    if (!salaActual) return;
    const { data: ultimos } = await db
      .from("mensajes")
      .select("*")
      .eq("sala_id", salaId)
      .order("creado_en", { ascending: true });

    if (ultimos && ultimos.length !== mensajesChat.length) {
      reemplazarMensajesDesdeServidor(ultimos); // [v1.2] antes: mensajesChat = ultimos; actualizarListaMensajes();
    }
  }, 2000);
}

function renderChat(comunes = [], areaComun = [], modo = "afinidad") {
  app.innerHTML = `
  <section class="card overflow-hidden flex flex-col min-h-[78vh]">
    <header class="p-4 border-b bg-gradient-to-r from-indigo-50 to-emerald-50/60 flex flex-wrap items-center justify-between gap-3">
      <div>
        <div class="font-extrabold text-base text-indigo-950">${escaparHTML(parejaActual.nombre)}, ${parejaActual.edad} <span class="text-sm font-normal text-indigo-600">${escaparHTML(parejaActual.username)}</span> ${htmlTagUni(parejaActual.universidad, parejaActual.carrera)}</div>
        <div class="text-xs text-slate-600">${escaparHTML(parejaActual.carrera)} · ${escaparHTML(parejaActual.universidad)} (${escaparHTML(parejaActual.tipo_institucion)})</div>
        ${(comunes.length || areaComun.length) ? `
          <div class="flex flex-wrap gap-1.5 mt-2">
            ${areaComun.map(a => `<span class="text-[11px] bg-indigo-600 text-white px-2.5 py-0.5 rounded-full font-semibold">Área afín: ${escaparHTML(a)}</span>`).join("")}
            ${comunes.map(c => `<span class="text-[11px] bg-emerald-100 text-emerald-900 px-2.5 py-0.5 rounded-full font-medium">En común: ${escaparHTML(c)}</span>`).join("")}
          </div>` : ""}
      </div>
      <div class="flex gap-2">
        <button id="btnSiguiente" onclick="pedirSiguiente()" class="border border-slate-300 bg-white rounded-xl px-3 py-2 text-xs font-bold hover:bg-slate-100">Siguiente</button>
        <button onclick="reportarUsuario()" class="border border-rose-300 text-rose-700 bg-rose-50 rounded-xl px-3 py-2 text-xs font-bold hover:bg-rose-100">Reportar / Bloquear</button>
      </div>
    </header>

    <div class="text-center text-xs text-slate-400 py-2 bg-slate-50/70 border-b border-slate-100">
      Conectados en Campux (${modo === "afinidad" ? "Afinidad" : "Azar"}) · Solo texto y sin enlaces.
    </div>

    <div id="mensajes" class="flex-1 p-4 space-y-3 overflow-y-auto"></div>

    <div id="indicadorEscribiendo" class="hidden px-4 py-1.5 text-xs italic text-indigo-600 bg-indigo-50/50 border-t border-indigo-100"></div>

    <div id="avisoLink" class="hidden px-4 py-2 bg-amber-50 text-amber-900 text-xs font-medium border-t border-amber-200">
      No está permitido enviar enlaces o URLs en Campux.
    </div>

    <form onsubmit="enviarMensaje(event)" class="p-3 border-t flex gap-2 bg-white">
      <input id="inputMsg" oninput="alEscribirMensaje()" autocomplete="off" maxlength="1000" placeholder="Escribí un mensaje de texto (sin links)..." class="flex-1 border border-slate-200 rounded-xl px-3.5 py-2.5 text-sm focus:outline-none focus:border-indigo-500">
      <button id="btnEnviarMsg" class="bg-indigo-600 text-white rounded-xl px-5 py-2.5 text-sm font-bold hover:bg-indigo-700">Enviar</button>
    </form>
  </section>`;

  actualizarListaMensajes();
}

function alEscribirMensaje() {
  if (!canalMensajes || !salaActual || parejaAbandono) return;
  const ahora = Date.now();
  if (ahora - ultimoEnvioTyping > 700) {
    ultimoEnvioTyping = ahora;
    canalMensajes.send({
      type: "broadcast",
      event: "typing",
      payload: { username: perfil.username }
    });
  }
}

function actualizarListaMensajes() {
  const box = document.getElementById("mensajes");
  if (!box) return;

  const avisoYaExiste = document.getElementById("avisoAbandonoSala")?.outerHTML || "";

  // [v1.2] Mezcla mensajes y avisos de sistema en orden cronológico
  const items = [
    ...mensajesChat.map(m => ({ tipo: "msg", ts: fechaDeMensaje(m).getTime(), m })),
    ...avisosSistema.map(a => ({ tipo: "aviso", ts: a.ts, a }))
  ].sort((x, y) => x.ts - y.ts);

  box.innerHTML = items.map(it => {
    if (it.tipo === "aviso") {
      // [v1.2] Mensaje de sistema discreto (entrada de la otra persona, reapertura de historial)
      return `
      <div class="aviso-sistema my-2 text-center">
        <span class="inline-block bg-slate-100 border border-slate-200 text-slate-500 text-[11px] px-3 py-1 rounded-full">
          ${escaparHTML(it.a.texto)}
        </span>
      </div>`;
    }
    const m = it.m;
    const esMio = m.emisor === perfil.username;
    return `
      <div class="flex ${esMio ? "justify-end" : "justify-start"}">
        <div class="max-w-[78%] rounded-2xl px-4 py-2.5 text-sm shadow-sm break-words ${esMio ? "bg-indigo-600 text-white" : "bg-slate-100 text-slate-900"}">
          ${escaparHTML(m.contenido)}
          <span class="msg-time">${horaDeMensaje(m)}</span>
        </div>
      </div>`;
  }).join("") + avisoYaExiste;

  box.scrollTop = box.scrollHeight;
}

async function enviarMensaje(e) {
  e.preventDefault();
  if (parejaAbandono) return;
  const input = document.getElementById("inputMsg");
  const aviso = document.getElementById("avisoLink");
  const texto = input.value.trim();
  if (!texto || !salaActual) return;

  if (contieneEnlace(texto)) {
    aviso.textContent = "No está permitido enviar enlaces o URLs en Campux.";
    aviso.classList.remove("hidden");
    return;
  }

  aviso.classList.add("hidden");
  input.value = "";

  const { data, error } = await db
    .from("mensajes")
    .insert({
      sala_id: salaActual,
      emisor: perfil.username,
      contenido: texto
    })
    .select()
    .single();

  if (error) {
    console.error(error);
    input.value = texto; // no perder el mensaje si falló
    aviso.textContent = "No se pudo enviar el mensaje. Probá de nuevo.";
    aviso.classList.remove("hidden");
    return;
  }

  if (data && !mensajesChat.some(m => m.id === data.id)) {
    mensajesChat.push(data);
    actualizarListaMensajes();
  }
  tocarHistorial(salaActual); // [v1.2] actualiza la última actividad de la sala
}

async function pedirSiguiente() {
  const btn = document.getElementById("btnSiguiente");
  if (!confirmandoSiguiente) {
    confirmandoSiguiente = true;
    if (btn) btn.textContent = "¿Confirmar?";
    setTimeout(() => {
      confirmandoSiguiente = false;
      const b = document.getElementById("btnSiguiente");
      if (b) b.textContent = "Siguiente";
    }, 3500);
    return;
  }
  confirmandoSiguiente = false;
  await emitirSalidaExplicita();
  await limpiarSuscripciones();
  salaActual = null;
  parejaActual = null;
  renderLobby();
}

async function reportarUsuario() {
  if (!parejaActual) return;
  const reportadoUser = parejaActual.username;
  const salaReportada = salaActual; // [v1.2]

  // Evita que la misma persona reporte varias veces y bloquee sola a alguien
  const { data: yaReporto } = await db
    .from("reportes")
    .select("id")
    .eq("reportado", reportadoUser)
    .eq("reportante", perfil.username)
    .limit(1);

  if (!yaReporto || yaReporto.length === 0) {
    const { error: errInsert } = await db.from("reportes").insert({
      reportado: reportadoUser,
      reportante: perfil.username,
      motivo: "Reporte desde sala de chat"
    });
    if (errInsert) console.error(errInsert);
  }

  const { count } = await db
    .from("reportes")
    .select("*", { count: "exact", head: true })
    .eq("reportado", reportadoUser);

  if ((count || 0) >= 3) {
    const { error: errBloq } = await db
      .from("usuarios")
      .update({ bloqueado: true })
      .eq("username", reportadoUser);
    if (errBloq) console.error(errBloq);
  }

  alert(`Reportaste y bloqueaste a ${reportadoUser}. Se cortó el chat.`);
  quitarDelHistorial(salaReportada); // [v1.2] un chat reportado no queda en el historial
  await emitirSalidaExplicita();
  await limpiarSuscripciones();
  salaActual = null;
  parejaActual = null;
  renderLobby();
}

// ============================================================
// [v1.3] PESTAÑAS SUPERIORES (Chat 1 a 1 / Foro General)
// ============================================================
function marcarTab(id, activo) {
  const el = document.getElementById(id);
  if (!el) return;
  el.classList.toggle("active", activo);
  el.setAttribute("aria-selected", activo ? "true" : "false");
}

function mostrarPuntoChat(visible) {
  document.getElementById("tab-chat-dot")?.classList.toggle("hidden", !visible);
}

// Cambia entre #app (chat 1 a 1, sigue vivo por detrás) y #foro-app (foro)
function cambiarPestana(destino) {
  if (destino !== "chat" && destino !== "foro") return;
  pestanaActual = destino;
  const esForo = destino === "foro";
  app.classList.toggle("hidden", esForo);
  foroApp?.classList.toggle("hidden", !esForo);
  marcarTab("tab-chat", !esForo);
  marcarTab("tab-foro", esForo);

  if (esForo) {
    renderForo();
    iniciarForo();
  } else {
    detenerForo();
    mostrarPuntoChat(false);
    const box = document.getElementById("mensajes");
    if (box) box.scrollTop = box.scrollHeight;
  }
}

function initPestanas() {
  foroApp = document.getElementById("foro-app");
  if (!foroApp) {
    // Respaldo por si el index.html no trae el contenedor
    foroApp = document.createElement("section");
    foroApp.id = "foro-app";
    foroApp.className = "hidden flex-1 w-full max-w-3xl mx-auto px-4 py-6";
    app.insertAdjacentElement("afterend", foroApp);
  }
  document.getElementById("tab-chat")?.addEventListener("click", () => cambiarPestana("chat"));
  document.getElementById("tab-foro")?.addEventListener("click", () => cambiarPestana("foro"));
}

// ============================================================
// [v1.3] FORO GENERAL (chat en vivo tipo Twitch con Supabase Realtime)
// ============================================================
function leerVotosForo() {
  try {
    const raw = localStorage.getItem(CLAVE_VOTOS_FORO);
    const obj = raw ? JSON.parse(raw) : {};
    return obj && typeof obj === "object" ? obj : {};
  } catch (e) {
    console.error(e);
    return {};
  }
}

function guardarVotosForo(votos) {
  try { localStorage.setItem(CLAVE_VOTOS_FORO, JSON.stringify(votos)); } catch (e) { console.error(e); }
}

function hueDeUsername(u) {
  let h = 0;
  for (const ch of String(u || "")) h = (h * 31 + ch.charCodeAt(0)) % 360;
  return h;
}

function porFechaForo(a, b) {
  return fechaDeMensaje(a).getTime() - fechaDeMensaje(b).getTime();
}

function rpcInexistente(error) {
  return Boolean(error) && (error.code === "PGRST202" || /could not find the function|function .* does not exist/i.test(error.message || ""));
}

function avisoForo(texto) {
  const el = document.getElementById("foroAvisoLink");
  if (!el) return;
  el.textContent = texto;
  el.classList.remove("hidden");
  if (timerAvisoForo) clearTimeout(timerAvisoForo);
  timerAvisoForo = setTimeout(() => el.classList.add("hidden"), 4000);
}

function estaAbajoForo(lista) {
  return lista.scrollHeight - lista.scrollTop - lista.clientHeight < 80;
}

function mensajeDentroDeVentana(m) {
  if (m.anclado) return true;
  return fechaDeMensaje(m).getTime() >= Date.now() - FORO_HORAS * 3600 * 1000;
}

function upsertForo(m) {
  const id = String(m.id);
  const idx = foroMensajes.findIndex(x => String(x.id) === id);
  if (idx >= 0) foroMensajes[idx] = m;
  else foroMensajes.push(m);
  foroMensajes.sort(porFechaForo);
}

function quitarDeForo(id) {
  foroMensajes = foroMensajes.filter(x => String(x.id) !== String(id));
}

// Una fila de mensaje: hora, @username + [SIGLA], texto y botones
function htmlMensajeForo(m, enBanner = false) {
  const voto = leerVotosForo()[String(m.id)];
  const likes = m.likes || 0;
  const dislikes = m.dislikes || 0;
  const modBtns = foroModerador ? `
      <button type="button" class="foro-mod-btn" data-foro-accion="pin" title="${m.anclado ? "Desanclar" : "Anclar arriba"}">📌</button>
      <button type="button" class="foro-mod-btn" data-foro-accion="borrar" title="Eliminar mensaje">🗑️</button>` : "";
  return `
    <div class="foro-msg ${enBanner ? "foro-msg-pin" : ""}" data-msg-id="${escaparHTML(m.id)}">
      <span class="msg-time">${horaDeMensaje(m)}</span>
      <span class="foro-user" style="--h:${hueDeUsername(m.username)}">${escaparHTML(m.username)}</span>
      ${htmlTagUni(m.universidad, m.carrera)}
      <span class="foro-text">${escaparHTML(m.contenido)}</span>
      <span class="foro-actions">
        <button type="button" class="foro-vote ${voto === "like" ? "voted" : ""}" data-foro-accion="like" title="Me gusta">👍 ${likes}</button>
        <button type="button" class="foro-vote ${voto === "dislike" ? "voted" : ""}" data-foro-accion="dislike" title="No me gusta">👎 ${dislikes}</button>${modBtns}
      </span>
    </div>`;
}

function renderForo() {
  if (!foroApp) return;
  const puedeEscribir = Boolean(perfil);
  foroUltimoCantidad = -1;

  foroApp.innerHTML = `
  <section class="card overflow-hidden flex flex-col">
    <header class="foro-header p-4 border-b flex flex-wrap items-center justify-between gap-3">
      <div>
        <h1 class="font-extrabold text-lg">Foro General</h1>
        <p class="text-xs foro-sub">Chat en vivo abierto a todas las universidades · últimas ${FORO_HORAS} horas · solo texto y sin enlaces</p>
      </div>
      <div class="flex items-center gap-2">
        <span id="foroEstado" class="foro-estado warn text-xs font-semibold">● Conectando…</span>
        <span id="foroModBadge" class="hidden foro-mod-badge">Moderador</span>
        <button id="btnModForo" type="button" onclick="alternarModoModerador()" class="foro-mod-toggle" title="Modo moderador" aria-label="Modo moderador">🛡️</button>
      </div>
    </header>

    <div id="foroAnclados" class="hidden foro-anclados"></div>

    <div class="relative">
      <div id="foroLista" class="overflow-y-auto p-2" style="height:58vh;min-height:320px"></div>
      <button id="foroNuevos" type="button" class="hidden foro-nuevos">↓ Mensajes nuevos</button>
    </div>

    <div id="foroAvisoLink" class="hidden px-4 py-2 bg-amber-50 text-amber-900 text-xs font-medium border-t border-amber-200"></div>

    <form onsubmit="enviarMensajeForo(event)" class="p-3 border-t flex gap-2 bg-white">
      <input id="foroInput" ${puedeEscribir ? "" : "disabled"} autocomplete="off" maxlength="500"
        placeholder="${puedeEscribir ? "Escribí un mensaje para el foro (sin links)..." : "Ingresá a tu perfil para escribir (podés leer igual)"}"
        class="flex-1 border border-slate-200 rounded-xl px-3.5 py-2.5 text-sm focus:outline-none focus:border-indigo-500">
      <button id="foroBtnEnviar" ${puedeEscribir ? "" : "disabled"} class="bg-indigo-600 text-white rounded-xl px-5 py-2.5 text-sm font-bold hover:bg-indigo-700 ${puedeEscribir ? "" : "opacity-50 cursor-not-allowed"}">Enviar</button>
    </form>
    ${puedeEscribir ? "" : `
    <div class="px-4 pb-3 text-xs text-slate-500">
      Para escribir necesitás tu perfil. <button type="button" onclick="cambiarPestana('chat')" class="font-semibold text-indigo-600 hover:underline">Ir a Chat 1 a 1</button>
    </div>`}
  </section>`;

  const lista = document.getElementById("foroLista");
  const btnNuevos = document.getElementById("foroNuevos");
  lista.addEventListener("scroll", () => {
    if (estaAbajoForo(lista)) btnNuevos.classList.add("hidden");
  });
  btnNuevos.addEventListener("click", () => {
    lista.scrollTop = lista.scrollHeight;
    btnNuevos.classList.add("hidden");
  });

  actualizarEstadoForoUI();
  actualizarUIModerador();
  renderListaForo(true);
}

function actualizarEstadoForoUI() {
  const el = document.getElementById("foroEstado");
  if (!el) return;
  const ok = estadoForo === "SUBSCRIBED";
  el.textContent = ok ? "● En vivo" : "● Conectando…";
  el.className = "foro-estado text-xs font-semibold " + (ok ? "ok" : "warn");
}

function renderListaForo(forzarAbajo = false) {
  const lista = document.getElementById("foroLista");
  if (!lista) return;

  const anclados = foroMensajes.filter(m => m.anclado);
  const corrientes = foroMensajes.filter(m => !m.anclado).slice(-FORO_MAX_RENDER);

  // Banner fijo con los mensajes anclados (arriba de todo, fuera del scroll)
  const banner = document.getElementById("foroAnclados");
  if (banner) {
    if (anclados.length) {
      banner.classList.remove("hidden");
      banner.innerHTML = `<div class="foro-anclados-titulo">📌 Fijado${anclados.length > 1 ? "s" : ""} por moderación</div>`
        + anclados.map(m => htmlMensajeForo(m, true)).join("");
    } else {
      banner.classList.add("hidden");
      banner.innerHTML = "";
    }
  }

  const estabaAbajo = foroUltimoCantidad === -1 || forzarAbajo || estaAbajoForo(lista);
  const scrollPrevio = lista.scrollTop;

  if (corrientes.length) {
    lista.innerHTML = corrientes.map(m => htmlMensajeForo(m)).join("");
  } else if (foroErrorCarga) {
    lista.innerHTML = `<p class="foro-vacio">${escaparHTML(foroErrorCarga)}</p>`;
  } else {
    lista.innerHTML = `<p class="foro-vacio">Todavía no hay mensajes en las últimas ${FORO_HORAS} horas. ¡Escribí el primero!</p>`;
  }

  if (estabaAbajo) {
    lista.scrollTop = lista.scrollHeight;
  } else {
    lista.scrollTop = scrollPrevio;
    if (corrientes.length > foroUltimoCantidad) {
      document.getElementById("foroNuevos")?.classList.remove("hidden");
    }
  }
  foroUltimoCantidad = corrientes.length;
}

// Carga autoritativa: mensajes de las últimas 48 h + anclados (sin importar su fecha)
async function cargarForo() {
  const corte = new Date(Date.now() - FORO_HORAS * 3600 * 1000).toISOString();
  const [recientes, anclados] = await Promise.all([
    db.from(FORO_TABLA).select("*").gte("created_at", corte).order("created_at", { ascending: false }).limit(FORO_MAX_RENDER),
    db.from(FORO_TABLA).select("*").eq("anclado", true).order("created_at", { ascending: false }).limit(10)
  ]);

  if (recientes.error) {
    console.error(recientes.error);
    foroErrorCarga = "No se pudo cargar el foro. Verificá que exista la tabla foro_mensajes y que Realtime esté activado (ver foro_setup.sql).";
    renderListaForo();
    return;
  }
  foroErrorCarga = "";

  const mapa = new Map();
  [...(recientes.data || []), ...((anclados && anclados.data) || [])].forEach(m => mapa.set(String(m.id), m));
  foroMensajes = [...mapa.values()].sort(porFechaForo);
  renderListaForo();
}

function manejarCambioForo(payload) {
  const tipo = payload.eventType;
  if (tipo === "DELETE") {
    if (payload.old && payload.old.id !== undefined) quitarDeForo(payload.old.id);
  } else if (payload.new) {
    if (mensajeDentroDeVentana(payload.new)) upsertForo(payload.new);
    else quitarDeForo(payload.new.id);
  }
  renderListaForo();
}

function iniciarForo() {
  if (canalForo) return; // ya está suscripto
  canalForo = db
    .channel("foro_general")
    .on("postgres_changes", { event: "*", schema: "public", table: FORO_TABLA }, manejarCambioForo)
    .subscribe((status) => {
      estadoForo = status;
      actualizarEstadoForoUI();
    });
  // Respaldo por si se pierde algún evento realtime (también limpia lo que pasó las 48 h)
  intervaloForo = setInterval(cargarForo, 10000);
  cargarForo();
}

function detenerForo() {
  if (intervaloForo) {
    clearInterval(intervaloForo);
    intervaloForo = null;
  }
  if (canalForo) {
    const c = canalForo;
    canalForo = null;
    estadoForo = "";
    db.removeChannel(c);
  }
}

async function enviarMensajeForo(e) {
  e.preventDefault();
  const input = document.getElementById("foroInput");
  if (!input) return;
  const texto = input.value.trim();
  if (!texto) return;

  // Comando para activar/desactivar el modo moderador: /mod TU_CLAVE  |  /mod off
  if (/^\/mod(\s|$)/i.test(texto)) {
    input.value = "";
    const arg = texto.slice(4).trim();
    if (!arg || arg.toLowerCase() === "off") {
      if (foroModerador) desactivarModoModerador();
      else avisoForo("Usá /mod TU_CLAVE para activar el modo moderador.");
    } else {
      await activarModoModerador(arg);
    }
    return;
  }

  if (!perfil) return avisoForo("Ingresá a tu perfil para escribir en el foro.");
  if (Date.now() - ultimoEnvioForo < 1500) return avisoForo("Esperá un segundo antes de enviar otro mensaje.");
  if (contieneEnlace(texto)) return avisoForo("No está permitido enviar enlaces o URLs en Campux.");

  ultimoEnvioForo = Date.now();
  input.value = "";

  const { data, error } = await db
    .from(FORO_TABLA)
    .insert({
      username: perfil.username,
      universidad: perfil.universidad,
      carrera: perfil.carrera,
      contenido: texto
    })
    .select()
    .single();

  if (error) {
    console.error(error);
    input.value = texto; // no perder el mensaje si falló
    return avisoForo("No se pudo enviar el mensaje. Probá de nuevo.");
  }
  if (data) upsertForo(data);
  renderListaForo(true);
}

// --- Votos (un voto por mensaje y por navegador, guardado en localStorage) ---
function ajustarVotoLocal(id, tipo, delta) {
  const m = foroMensajes.find(x => String(x.id) === String(id));
  if (!m) return;
  const campo = tipo === "like" ? "likes" : "dislikes";
  m[campo] = Math.max(0, (m[campo] || 0) + delta);
}

async function votarForo(msg, tipo) {
  const votos = leerVotosForo();
  const clave = String(msg.id);
  if (votos[clave]) return avisoForo("Ya votaste este mensaje desde este navegador.");

  votos[clave] = tipo;
  guardarVotosForo(votos);
  ajustarVotoLocal(msg.id, tipo, +1);
  renderListaForo();

  // Primero la función atómica de Supabase; si no existe, update directo como respaldo
  let { error } = await db.rpc("foro_votar", { p_id: msg.id, p_tipo: tipo });
  if (error && rpcInexistente(error)) {
    const actual = foroMensajes.find(x => String(x.id) === clave) || msg;
    const campo = tipo === "like" ? "likes" : "dislikes";
    ({ error } = await db.from(FORO_TABLA).update({ [campo]: actual[campo] }).eq("id", msg.id));
  }
  if (error) {
    console.error(error);
    const v = leerVotosForo();
    delete v[clave];
    guardarVotosForo(v);
    ajustarVotoLocal(msg.id, tipo, -1);
    renderListaForo();
    avisoForo("No se pudo registrar tu voto.");
  }
}

// --- Modo moderador ---
function actualizarUIModerador() {
  document.getElementById("btnModForo")?.classList.toggle("active", foroModerador);
  document.getElementById("foroModBadge")?.classList.toggle("hidden", !foroModerador);
}

async function activarModoModerador(clave) {
  clave = String(clave || "").trim();
  if (!clave) return false;
  const { data, error } = await db.rpc("foro_admin_check", { p_clave: clave });
  if (error) {
    console.error(error);
    avisoForo(rpcInexistente(error)
      ? "Faltan las funciones de moderación en Supabase (ejecutá foro_setup.sql)."
      : "No se pudo verificar la clave. Probá de nuevo.");
    return false;
  }
  if (data !== true) {
    avisoForo("Clave incorrecta.");
    return false;
  }
  foroModerador = true;
  try {
    sessionStorage.setItem(SS_MOD_ACTIVO, "1");
    sessionStorage.setItem(SS_MOD_CLAVE, clave);
  } catch (e) { console.error(e); }
  actualizarUIModerador();
  renderListaForo();
  avisoForo("Modo moderador activado.");
  return true;
}

function desactivarModoModerador() {
  foroModerador = false;
  try {
    sessionStorage.removeItem(SS_MOD_ACTIVO);
    sessionStorage.removeItem(SS_MOD_CLAVE);
  } catch (e) { console.error(e); }
  actualizarUIModerador();
  renderListaForo();
  avisoForo("Modo moderador desactivado.");
}

function alternarModoModerador() {
  if (foroModerador) return desactivarModoModerador();
  const clave = prompt("Clave de moderador:");
  if (clave) activarModoModerador(clave);
}

function errorModeracion(error) {
  console.error(error);
  if (/clave invalida/i.test(error.message || "")) {
    desactivarModoModerador();
    avisoForo("La clave de moderador ya no es válida.");
  } else if (rpcInexistente(error)) {
    avisoForo("Faltan las funciones de moderación en Supabase (ejecutá foro_setup.sql).");
  } else {
    avisoForo("No se pudo completar la acción de moderación.");
  }
}

async function moderarForo(msg, accion) {
  let clave = "";
  try { clave = sessionStorage.getItem(SS_MOD_CLAVE) || ""; } catch (e) { console.error(e); }
  if (!foroModerador || !clave) return;

  if (accion === "borrar") {
    if (!confirm("¿Eliminar este mensaje del foro para todos?")) return;
    const { error } = await db.rpc("foro_admin_delete", { p_id: msg.id, p_clave: clave });
    if (error) return errorModeracion(error);
    quitarDeForo(msg.id);
  } else {
    const nuevoEstado = !msg.anclado;
    const { error } = await db.rpc("foro_admin_pin", { p_id: msg.id, p_clave: clave, p_anclado: nuevoEstado });
    if (error) return errorModeracion(error);
    const actual = foroMensajes.find(x => String(x.id) === String(msg.id));
    if (actual) actual.anclado = nuevoEstado;
  }
  renderListaForo();
}

function initForo() {
  try {
    foroModerador = sessionStorage.getItem(SS_MOD_ACTIVO) === "1" && Boolean(sessionStorage.getItem(SS_MOD_CLAVE));
  } catch (e) { console.error(e); }

  if (!foroApp) return;
  // Delegación de eventos: el contenido del foro se re-renderiza seguido
  foroApp.addEventListener("click", (ev) => {
    const btn = ev.target.closest("[data-foro-accion]");
    if (!btn) return;
    const fila = btn.closest("[data-msg-id]");
    if (!fila) return;
    const msg = foroMensajes.find(m => String(m.id) === fila.getAttribute("data-msg-id"));
    if (!msg) return;
    const accion = btn.getAttribute("data-foro-accion");
    if (accion === "like" || accion === "dislike") votarForo(msg, accion);
    else if (accion === "pin" || accion === "borrar") moderarForo(msg, accion);
  });
}

// [v1.2] Inicialización de los elementos del <header> (viven fuera de #app, no se destruyen al re-renderizar)
function initV12() {
  inyectarEstilosV12();
  initTema();
  initHistorial();
  initNotificacionesPestana();
  initPestanas(); // [v1.3]
  initForo();     // [v1.3]
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", initV12);
} else {
  initV12();
}

// Arrancar Campux
renderInicio();
