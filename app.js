const introScreen = document.getElementById("introScreen");
const simulator = document.getElementById("simulator");
const startBtn = document.getElementById("startBtn");
const restartIntroBtn = document.getElementById("restartIntroBtn");

const previewTab = document.getElementById("previewTab");
const htmlTab = document.getElementById("htmlTab");
const inspectBtn = document.getElementById("inspectBtn");
const previewArea = document.getElementById("previewArea");
const htmlArea = document.getElementById("htmlArea");
const htmlCode = document.getElementById("htmlCode");
const inspectInfo = document.getElementById("inspectInfo");
const previewFrame = document.getElementById("previewFrame");

const cssEditor = document.getElementById("cssEditor");
const applyCssBtn = document.getElementById("applyCssBtn");
const resetCssBtn = document.getElementById("resetCssBtn");
const validateBtn = document.getElementById("validateBtn");
const hintBtn = document.getElementById("hintBtn");
const solutionBtn = document.getElementById("solutionBtn");
const feedbackBox = document.getElementById("feedbackBox");

const challengeCounter = document.getElementById("challengeCounter");
const challengeType = document.getElementById("challengeType");
const challengeTitle = document.getElementById("challengeTitle");
const challengeGoal = document.getElementById("challengeGoal");
const prevChallengeBtn = document.getElementById("prevChallengeBtn");
const nextChallengeBtn = document.getElementById("nextChallengeBtn");

let currentChallenge = 0;
let inspectMode = false;

const pageHtml = `<body>
  <header id="hero" class="hero">
    <p class="eyebrow">Práctica CSS</p>
    <h1 id="main-title" class="hero-title">
      Mi primera página con CSS
    </h1>
    <p class="hero-text">
      Aprende a transformar una página web usando etiquetas, clases e identificadores.
    </p>
    <button id="main-button" class="hero-button">
      Explorar más
    </button>
  </header>

  <main id="content" class="content">
    <section class="card">
      <h2 class="card-title">¿Qué hace CSS?</h2>
      <p class="card-text">
        CSS permite modificar colores, espacios, bordes, tamaños y posiciones.
      </p>
    </section>

    <section class="card featured-card">
      <h2 class="card-title">Componentes visuales</h2>
      <p class="card-text">
        Con CSS puedes transformar elementos simples en tarjetas, botones y bloques modernos.
      </p>
    </section>
  </main>

  <footer id="footer" class="footer">
    <p>Simulador de CSS</p>
  </footer>
</body>`;

const baseFrameCss = `
  body {
    margin: 0;
    padding: 24px;
    font-family: Times New Roman, serif;
    background: white;
    color: black;
  }

  button {
    font: inherit;
  }

  .inspect-outline {
    outline: 4px solid #2454ff !important;
    outline-offset: 5px;
  }
`;

const starterCss = `/* Escribe aquí tus estilos CSS */

/* Selector por etiqueta */
body {

}

/* Selector por ID */
#main-title {

}

/* Selector por clase */
.card {

}

/* Selector combinado */
.card p {

}

/* Selector por ID */
#main-button {

}
`;

const challenges = [
  {
    type: "Selector por etiqueta",
    title: "Reto 1: estilos generales de la página",
    goal: "Usa el selector por etiqueta body para cambiar la tipografía o el fondo general de la página.",
    hint: "Busca el selector body y escribe propiedades como font-family o background-color.",
    solution: `body {
  font-family: Arial, sans-serif;
  background-color: #f4f7fb;
  color: #172033;
}`,
    validate: css => /body\s*\{[^}]*?(font-family|background|background-color)\s*:/is.test(css)
  },
  {
    type: "Selector por ID",
    title: "Reto 2: destacar un elemento único",
    goal: "Usa el selector #main-title para modificar el título principal de la página.",
    hint: "El ID se escribe con numeral. Ejemplo: #main-title { color: blue; }",
    solution: `#main-title {
  color: #2454ff;
  font-size: 42px;
}`,
    validate: css => /#main-title\s*\{[^}]*?(color|font-size)\s*:/is.test(css)
  },
  {
    type: "Selector por clase",
    title: "Reto 3: crear tarjetas visuales",
    goal: "Usa la clase .card para convertir las secciones en tarjetas reutilizables.",
    hint: "Las clases se escriben con punto. Puedes usar background-color, padding, border-radius o margin.",
    solution: `.card {
  background-color: white;
  padding: 24px;
  margin: 18px 0;
  border-radius: 14px;
  border: 1px solid #dce3ef;
}`,
    validate: css => /\.card\s*\{[^}]*?(background|background-color|padding|border-radius|margin)\s*:/is.test(css)
  },
  {
    type: "Selector combinado",
    title: "Reto 4: ajustar textos dentro de tarjetas",
    goal: "Usa un selector combinado, como .card p, para modificar los párrafos que están dentro de las tarjetas.",
    hint: "Un selector combinado permite seleccionar elementos dentro de otros. Ejemplo: .card p { line-height: 1.6; }",
    solution: `.card p {
  color: #5b667a;
  line-height: 1.6;
}`,
    validate: css => /\.card\s+p\s*\{[^}]*?(color|line-height)\s*:/is.test(css)
  },
  {
    type: "Componente UI",
    title: "Reto 5: estilizar el botón principal",
    goal: "Usa #main-button para transformar el botón en un componente visual moderno.",
    hint: "Puedes usar background-color, color, padding, border, border-radius y cursor.",
    solution: `#main-button {
  background-color: #2454ff;
  color: white;
  padding: 12px 20px;
  border: none;
  border-radius: 10px;
  cursor: pointer;
}`,
    validate: css => /#main-button\s*\{[^}]*?(background|background-color)[^}]*?color[^}]*?(padding|border-radius)/is.test(css)
  }
];

function sanitizeCss(value) {
  return value.replaceAll("</style", "<\\/style");
}

function buildFrameDocument(userCss = "") {
  const safeCss = sanitizeCss(userCss);

  return `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8" />
  <style>
    ${baseFrameCss}
    ${safeCss}
  </style>
</head>
${pageHtml}
</html>`;
}

function renderPreview() {
  previewFrame.srcdoc = buildFrameDocument(cssEditor.value);
  previewFrame.onload = () => {
    bindInspector();
  };
}

function bindInspector() {
  const doc = previewFrame.contentDocument;
  if (!doc) return;

  doc.body.addEventListener("click", event => {
    if (!inspectMode) return;

    event.preventDefault();
    event.stopPropagation();

    doc.querySelectorAll(".inspect-outline").forEach(el => {
      el.classList.remove("inspect-outline");
    });

    const el = event.target;
    el.classList.add("inspect-outline");

    const tag = el.tagName.toLowerCase();
    const id = el.id ? `#${el.id}` : "Sin ID";
    const classes = el.className && typeof el.className === "string"
      ? el.className
          .split(" ")
          .filter(name => name && name !== "inspect-outline")
          .map(name => `.${name}`)
          .join(", ")
      : "Sin clases";

    inspectInfo.classList.remove("hidden");
    inspectInfo.innerHTML = `
      <strong>Elemento seleccionado:</strong> &lt;${tag}&gt;<br>
      <strong>Selector por etiqueta:</strong> <code>${tag}</code><br>
      <strong>Selector por ID:</strong> <code>${id}</code><br>
      <strong>Selector por clase:</strong> <code>${classes}</code>
    `;
  });
}

function setFeedback(message, type = "") {
  feedbackBox.className = "feedback-box";
  if (type) feedbackBox.classList.add(type);
  feedbackBox.innerHTML = message;
}

function setTabs(activeTab) {
  const isPreview = activeTab === "preview";
  previewArea.classList.toggle("hidden", !isPreview);
  htmlArea.classList.toggle("hidden", isPreview);

  previewTab.classList.toggle("active", isPreview);
  htmlTab.classList.toggle("active", !isPreview);

  previewTab.setAttribute("aria-selected", String(isPreview));
  htmlTab.setAttribute("aria-selected", String(!isPreview));
}

function showPreview() {
  setTabs("preview");
}

function showHtml() {
  setTabs("html");
}

function loadChallenge(index) {
  currentChallenge = Math.max(0, Math.min(index, challenges.length - 1));
  const challenge = challenges[currentChallenge];

  challengeCounter.textContent = `Reto ${currentChallenge + 1} de ${challenges.length}`;
  challengeType.textContent = challenge.type;
  challengeTitle.textContent = challenge.title;
  challengeGoal.textContent = challenge.goal;

  prevChallengeBtn.disabled = currentChallenge === 0;
  nextChallengeBtn.disabled = currentChallenge === challenges.length - 1;

  setFeedback("Escribe CSS y presiona <strong>Aplicar CSS</strong> para actualizar la vista previa.");
}

function validateChallenge() {
  const challenge = challenges[currentChallenge];
  const isValid = challenge.validate(cssEditor.value);

  if (isValid) {
    setFeedback(`Correcto. Lograste resolver el reto usando ${challenge.type.toLowerCase()}.`, "success");
  } else {
    setFeedback("Aún no se detecta la regla esperada. Revisa el selector indicado en el reto y verifica que tenga al menos una propiedad CSS.", "warning");
  }
}

function insertSolution() {
  const solution = challenges[currentChallenge].solution;
  const needsLineBreak = cssEditor.value.trim().length > 0 ? "\n\n" : "";
  cssEditor.value = `${cssEditor.value.trim()}${needsLineBreak}${solution}\n`;
  renderPreview();
  showPreview();
  setFeedback("Se agregó una solución sugerida al editor. Puedes modificarla y volver a aplicar CSS.", "success");
}

startBtn.addEventListener("click", () => {
  introScreen.classList.add("hidden");
  simulator.classList.remove("hidden");
  renderPreview();
  cssEditor.focus();
});

restartIntroBtn.addEventListener("click", () => {
  simulator.classList.add("hidden");
  introScreen.classList.remove("hidden");
  startBtn.focus();
});

previewTab.addEventListener("click", showPreview);
htmlTab.addEventListener("click", showHtml);

inspectBtn.addEventListener("click", () => {
  inspectMode = !inspectMode;
  inspectBtn.classList.toggle("active", inspectMode);
  inspectBtn.setAttribute("aria-pressed", String(inspectMode));
  inspectInfo.classList.remove("hidden");

  if (inspectMode) {
    showPreview();
    setFeedback("Modo inspección activado. Haz clic sobre un elemento de la vista previa para ver sus posibles selectores.", "success");
  } else {
    inspectInfo.textContent = "Activa “Inspeccionar” y haz clic sobre un elemento de la página para ver posibles selectores CSS.";
    setFeedback("Modo inspección desactivado.");
  }
});

applyCssBtn.addEventListener("click", () => {
  renderPreview();
  showPreview();
  setFeedback("CSS aplicado. Revisa la vista previa para observar los cambios visuales.", "success");
});

resetCssBtn.addEventListener("click", () => {
  cssEditor.value = starterCss;
  renderPreview();
  setFeedback("El editor CSS volvió a su estado inicial.", "warning");
});

validateBtn.addEventListener("click", validateChallenge);

hintBtn.addEventListener("click", () => {
  setFeedback(challenges[currentChallenge].hint, "warning");
});

solutionBtn.addEventListener("click", insertSolution);

prevChallengeBtn.addEventListener("click", () => {
  loadChallenge(currentChallenge - 1);
});

nextChallengeBtn.addEventListener("click", () => {
  loadChallenge(currentChallenge + 1);
});

cssEditor.addEventListener("keydown", event => {
  if (event.key === "Tab") {
    event.preventDefault();
    const start = cssEditor.selectionStart;
    const end = cssEditor.selectionEnd;
    cssEditor.value = cssEditor.value.substring(0, start) + "  " + cssEditor.value.substring(end);
    cssEditor.selectionStart = cssEditor.selectionEnd = start + 2;
  }

  if ((event.ctrlKey || event.metaKey) && event.key === "Enter") {
    event.preventDefault();
    renderPreview();
    showPreview();
    setFeedback("CSS aplicado con el atajo Ctrl/Cmd + Enter.", "success");
  }
});

htmlCode.textContent = pageHtml;
cssEditor.value = starterCss;
loadChallenge(0);
renderPreview();
