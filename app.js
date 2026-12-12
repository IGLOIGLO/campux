// === CONEXIÓN A SUPABASE ===
const SUPABASE_URL = "https://meckfkqaqjzazczdgxhq.supabase.co";
const SUPABASE_KEY = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im1lY2tma3FhcWp6YXpjemRneGhxIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTcwNTAzMTAsImV4cCI6MjExMjYyNjMxMH0._wx1cKcfcmShngiXppmW2e8frm4ZVdx_H1JLix3LClo";
const db = window.supabase.createClient(SUPABASE_URL, SUPABASE_KEY);

const app = document.getElementById("app");

const universidades = [
  "UBA — Universidad de Buenos Aires",
  "UNLP — Universidad Nacional de La Plata",
  "UTN — Universidad Tecnológica Nacional",
  "UNLa — Universidad Nacional de Lanús",
  "UNC — Universidad Nacional de Córdoba",
  "UNR — Universidad Nacional de Rosario",
  "UNMdP — Universidad Nacional de Mar del Plata",
  "UNCuyo — Universidad Nacional de Cuyo",
  "UNL — Universidad Nacional del Litoral",
  "UNT — Universidad Nacional de Tucumán",
  "UNSa — Universidad Nacional de Salta",
  "UNLZ — Universidad Nacional de Lomas de Zamora",
  "UNQ — Universidad Nacional de Quilmes",
  "UNSAM — Universidad Nacional de San Martín",
  "UADE — Universidad Argentina de la Empresa",
  "UCA — Universidad Católica Argentina",
  "ITBA — Instituto Tecnológico de Buenos Aires",
  "USAL — Universidad del Salvador",
  "UP — Universidad de Palermo",
  "UTDT — Universidad Torcuato Di Tella",
  "Austral — Universidad Austral",
  "Otra"
];

const carreras = {
  "Audiovisual y Sonido": ["Diseño de Imagen y Sonido","Audiovisión","Cine y TV","Artes Audiovisuales","Producción Audiovisual"],
  "Derecho y Ciencias Jurídicas": ["Abogacía","Derecho","Notariado"],
  "Diseño y Arquitectura": ["Arquitectura","Diseño Gráfico","Diseño Industrial","Diseño de Indumentaria"],
  "Sistemas e Informática": ["Ingeniería en Sistemas","Licenciatura en Informática","Ciencias de la Computación","Analista de Sistemas","Ciencia de Datos"],
  "Ciencias Económicas": ["Contador Público","Administración de Empresas","Economía","Marketing"],
  "Salud": ["Medicina","Enfermería","Kinesiología","Nutrición","Odontología","Bioquímica","Farmacia","Terapia Ocupacional"],
  "Sociales y Humanidades": ["Psicología","Comunicación Social","Sociología","Ciencia Política","Letras","Historia","Filosofía","Trabajo Social"],
  "Ingenierías y Exactas": ["Ingeniería Industrial","Ingeniería Civil","Ingeniería Mecánica","Ingeniería Electrónica","Biología","Física","Matemática"]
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
        <select id="carrera" onchange="toggleOtraCarrera()" class="w-full border border-slate-200 rounded-xl p-3 bg-white">
          ${Object.entries(carreras).map(([area, lista]) =>
            `<optgroup label="${area}">${lista.map(c => `<option value="${c}" data-area="${area}">${c}</option>`).join("")}</optgroup>`
          ).join("")}
          <option value="Otra carrera" data-area="Otra área">Otra carrera</option>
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
}

function toggleOtraCarrera() {
  const val = document.getElementById("carrera").value;
  document.getElementById("bloqueOtraCarrera").classList.toggle("hidden", val !== "Otra carrera");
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
          <h1 class="text-2xl font-extrabold text-indigo-950">${escaparHTML(perfil.nombre)} <span class="text-base font-normal text-indigo-500">${escaparHTML(perfil.username)}</span></h1>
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

async function entrarASala(salaId, otroUsuario, modo) {
  await limpiarSuscripciones();
  salaActual = salaId;
  parejaActual = otroUsuario;
  mensajesChat = [];
  confirmandoSiguiente = false;
  parejaAbandono = false;
  parejaVistoEnPresence = false;

  const misTags = [...(intereses.libros || []), ...(intereses.peliculas || []), ...(intereses.hobbies || [])];
  const intOtro = otroUsuario.intereses || {};
  const susTags = [...(intOtro.libros || []), ...(intOtro.peliculas || []), ...(intOtro.hobbies || [])];
  const comunes = misTags.filter(t => susTags.includes(t));
  const areaComun = otroUsuario.area_carrera === perfil.area_carrera ? [otroUsuario.area_carrera] : [];

  renderChat(comunes, areaComun, modo);

  const { data: iniciales } = await db
    .from("mensajes")
    .select("*")
    .eq("sala_id", salaId)
    .order("creado_en", { ascending: true });

  if (iniciales && iniciales.length > 0) {
    mensajesChat = iniciales;
    actualizarListaMensajes();
  }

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
      } else if (parejaVistoEnPresence && !parejaAbandono) {
        notificarParejaAbandono();
      }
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
      mensajesChat = ultimos;
      actualizarListaMensajes();
    }
  }, 2000);
}

function renderChat(comunes = [], areaComun = [], modo = "afinidad") {
  app.innerHTML = `
  <section class="card overflow-hidden flex flex-col min-h-[78vh]">
    <header class="p-4 border-b bg-gradient-to-r from-indigo-50 to-emerald-50/60 flex flex-wrap items-center justify-between gap-3">
      <div>
        <div class="font-extrabold text-base text-indigo-950">${escaparHTML(parejaActual.nombre)}, ${parejaActual.edad} <span class="text-sm font-normal text-indigo-600">${escaparHTML(parejaActual.username)}</span></div>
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

  box.innerHTML = mensajesChat.map(m => {
    const esMio = m.emisor === perfil.username;
    return `
      <div class="flex ${esMio ? "justify-end" : "justify-start"}">
        <div class="max-w-[78%] rounded-2xl px-4 py-2.5 text-sm shadow-sm break-words ${esMio ? "bg-indigo-600 text-white" : "bg-slate-100 text-slate-900"}">
          ${escaparHTML(m.contenido)}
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
  await emitirSalidaExplicita();
  await limpiarSuscripciones();
  salaActual = null;
  parejaActual = null;
  renderLobby();
}

// Arrancar Campux
renderInicio();
