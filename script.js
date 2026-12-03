const chatForm = document.querySelector("#chat-form");
const chatInput = document.querySelector("#chat-input");
const messages = document.querySelector("#messages");
const topicsButton = document.querySelector("#topics-button");
const topicsPanel = document.querySelector("#topics-panel");
const topicFilter = document.querySelector("#topic-filter");
const topicResults = document.querySelector("#topic-results");
const selectedTopic = document.querySelector("#selected-topic");
const selectedTopicLabel = document.querySelector("#selected-topic-label");
const selectedTopicValue = document.querySelector("#selected-topic-value");
const menuButton = document.querySelector(".menu-button");
const navLinks = document.querySelector("#nav-links");
let conversationContext = "";
let selectedTopicAnswerKey = "";
const welcomeMessage = "¡Hola! Qué bueno tenerte por aquí. En QA Buddy iremos paso a paso y sin prisa. Cuando quieras, puedes tocar “Temas” o escribir una duda sencilla. ¿Te gustaría empezar con algo tranquilo, a tu ritmo?";

messages.querySelector(".message.bot").textContent = welcomeMessage;

const topicCatalog = {
  fundamentos: [
    "Error, defecto y falla",
    "Verificación y validación",
    "Los 7 principios del testing",
    "Niveles de prueba"
  ],
  tecnicas: [
    "Partición de equivalencia",
    "Análisis de valores límite",
    "Pruebas de caja negra",
    "Pruebas funcionales",
    "Pruebas no funcionales",
    "Rendimiento",
    "Pruebas de carga",
    "Pruebas de estrés",
    "Pruebas de regresión y confirmación",
    "Exploración variada"
  ],
  documentacion: [
    "Caso de prueba",
    "Reporte de bug",
    "Criterios de aceptación",
    "Gherkin",
    "DoR y DoD"
  ],
  ia: [
    "IA aplicada a QA",
    "Prompts para testing",
    "Alucinaciones de IA",
    "Tip QA"
  ],
  cursos: [
    "Cursos recomendados",
    "Cursos de IA",
    "Cursos de Python",
    "Cursos de análisis de datos",
    "Cursos de QA y testing"
  ]
};

const answers = {
  "error defecto falla": {
    keywords: ["error", "defecto", "bug", "falla", "terminos", "términos"],
    text: "Error es una acción humana; defecto es la imperfección creada en el producto; falla es cuando esa imperfección aparece al ejecutar el software.",
    guide: "¿Quieres practicar con un ejemplo de cómo documentar una falla?"
  },
  "verificacion validacion": {
    keywords: ["verificación", "verificacion", "validación", "validacion", "diferencia"],
    text: "Verificación responde «¿estamos construyendo el producto correctamente?» y revisa especificaciones. Validación responde «¿estamos construyendo el producto correcto?» y confirma que satisface al usuario.",
    guide: "¿Quieres ver un ejemplo aplicado a una historia de usuario?"
  },
  "principios": {
    keywords: ["7 principios", "principios", "testing"],
    text: "ISTQB resume los fundamentos en: las pruebas muestran defectos, no su ausencia; el testing exhaustivo es imposible; conviene empezar temprano; los defectos se concentran; repetir pruebas puede dejar de hallar errores; las pruebas dependen del contexto; y no basta con «cero bugs» si el producto no sirve.",
    guide: "¿Quieres profundizar en el principio que más te interese?"
  },
  "istqb": {
    keywords: ["istqb", "fundamentos", "syllabus", "certificacion", "certificación"],
    text: "El Syllabus ISTQB CTFL define fundamentos como principios del testing, ciclo de vida, pruebas estáticas y dinámicas, técnicas de diseño, gestión de pruebas y herramientas.",
    guide: "¿Quieres conocer primero los niveles o los tipos de prueba?"
  },
  "niveles": {
    keywords: ["niveles de prueba", "niveles"],
    text: "Los cuatro niveles principales son pruebas de componentes, integración, sistema y aceptación. Cada nivel enfoca el software desde una escala distinta.",
    guide: "¿Quieres que veamos un ejemplo de cada nivel?"
  },
  "caja_negra": {
    keywords: ["pruebas de caja negra", "caja negra"],
    text: "Las pruebas de caja negra diseñan y ejecutan casos a partir del comportamiento esperado, requisitos, reglas, entradas y salidas, sin depender del código interno. Por ejemplo, probar un cajero con un PIN válido e inválido.",
    guide: "¿Qué entradas válidas e inválidas probarías primero en un formulario de inicio de sesión?"
  },
  "pruebas_funcionales": {
    keywords: ["pruebas funcionales", "prueba funcional", "funcionales"],
    text: "Las pruebas funcionales verifican qué hace el sistema y si cumple con las funciones y reglas de negocio definidas. Por ejemplo, comprobar que el total de una compra se calcule bien al aplicar un cupón.",
    guide: "¿Qué flujo funcional crítico verificarías primero antes de liberar una pantalla de pago?"
  },
  "pruebas_no_funcionales": {
    keywords: ["pruebas no funcionales", "prueba no funcional", "no funcionales"],
    text: "Las pruebas no funcionales evalúan cómo se comporta el sistema en atributos como rendimiento, velocidad, escalabilidad, seguridad y usabilidad, más allá de la función en sí.",
    guide: "Además de que una función responda bien, ¿qué atributo no funcional suele impactar más la experiencia del usuario?"
  },
  "rendimiento": {
    keywords: ["pruebas de rendimiento", "rendimiento"],
    text: "Las pruebas de rendimiento evalúan velocidad, capacidad de respuesta, estabilidad y uso de recursos como CPU, memoria, red y base de datos bajo una carga determinada.",
    guide: "Si una pantalla tarda 12 segundos en abrir con 200 usuarios, ¿qué revisarías primero: base de datos, red o código?"
  },
  "prueba_de_carga": {
    keywords: ["pruebas de carga", "prueba de carga", "carga"],
    text: "Las pruebas de carga evalúan el sistema con una cantidad esperada o creciente de usuarios, peticiones o datos, incluyendo la carga normal y los picos previstos.",
    guide: "¿Qué métrica observarías para saber si el sistema empieza a quedarse corto?"
  },
  "prueba_de_estres": {
    keywords: ["pruebas de estrés", "pruebas de estres", "prueba de estrés", "prueba de estres"],
    text: "Las pruebas de estrés llevan el sistema más allá de su capacidad normal o esperada para descubrir dónde se degrada, cómo falla y cómo se recupera.",
    guide: "¿Qué diferencia práctica notas entre probar una carga esperada y llevar el sistema hasta su límite?"
  },
  "exploratoria_variada": {
    keywords: ["exploración variada", "exploratoria variada", "de todo un poco"],
    text: "La exploración variada mezcla datos válidos e inválidos, campos vacíos y flujos distintos para hacer un barrido inicial antes de profundizar según riesgos o requisitos.",
    guide: "Si haces una ronda de «de todo un poco» en tu web, ¿qué es lo primero que te gustaría observar?"
  },
  "regresion confirmacion": {
    keywords: ["regresión", "regresion", "confirmación", "confirmacion"],
    text: "La prueba de confirmación vuelve a ejecutar el caso que falló para comprobar la corrección. La regresión revisa áreas relacionadas para detectar efectos secundarios del cambio.",
    guide: "¿Quieres un ejemplo de cuándo ejecutar cada una?"
  },
  "pruebas": {
    keywords: ["niveles", "tipos", "técnicas", "tecnicas", "caja negra", "caja blanca", "regresión", "regresion", "confirmacion", "confirmación"],
    text: "Las técnicas de caja negra usan requisitos o especificaciones: partición de equivalencia, valores límite, tablas de decisión y transiciones de estado. Las de caja blanca usan la estructura interna del código.",
    guide: "¿Te explico partición de equivalencia o análisis de valores límite?"
  },
  "valores_limite": {
    keywords: ["valores límite", "valores limite", "límite", "limite", "borde", "edge"],
    text: "Las pruebas de valores límite se enfocan en los extremos de un rango válido e inválido, donde pueden aparecer errores como usar < en vez de <=. Si la edad válida va de 18 a 65, prueba 17, 18, 65 y 66.",
    guide: "Si un campo acepta de 1 a 10 unidades, ¿qué valores elegirías para revisar el límite superior?"
  },
  "equivalencia": {
    keywords: ["equivalencia", "particion", "partición"],
    text: "La partición de equivalencia agrupa datos que el sistema debería tratar igual. Así reduces casos redundantes y conservas una muestra representativa de clases válidas e inválidas.",
    guide: "¿Quieres crear particiones para un campo de código postal?"
  },
  "reporte bug": {
    keywords: ["reporte", "reportar", "bug", "defecto"],
    text: "Un buen reporte incluye título claro, ambiente, precondiciones, pasos reproducibles, resultado actual, resultado esperado, severidad, prioridad y evidencia.",
    guide: "¿Quieres transformar una falla real en un reporte estructurado?"
  },
  "caso prueba": {
    keywords: ["caso de prueba", "caso prueba", "precondiciones", "pasos"],
    text: "Un caso de prueba debe relacionar entradas y pasos con un resultado esperado verificable. Incluye identificador, descripción, precondiciones, datos, pasos y criterio de aprobado.",
    guide: "¿Quieres redactar el caso de una compra sin saldo suficiente?"
  },
  "criterios": {
    keywords: ["criterios", "aceptacion", "aceptación", "historia"],
    text: "Los criterios de aceptación describen condiciones observables y verificables que una historia debe cumplir para ser aceptada por el negocio.",
    guide: "¿Quieres convertir una historia vaga en criterios medibles?"
  },
  "gherkin": {
    keywords: ["gherkin", "bdd", "given", "when", "then", "cuando", "entonces"],
    text: "Gherkin usa Dado / Cuando / Entonces para expresar comportamiento. Por ejemplo: Dado un usuario activo, Cuando intenta iniciar sesión con datos válidos, Entonces puede entrar al sistema.",
    guide: "¿Quieres crear un escenario Gherkin para recuperación de contraseña?"
  },
  "severidad prioridad": {
    keywords: ["severidad", "prioridad"],
    text: "Severidad mide el impacto técnico o funcional del defecto. Prioridad indica la urgencia de resolverlo para el negocio. Un defecto puede ser severo pero no prioritario según el contexto.",
    guide: "¿Quieres clasificar la severidad y prioridad de un ejemplo?"
  },
  "dor dod": {
    keywords: ["dor", "dod", "done", "ready", "terminado", "listo"],
    text: "DoR, Definition of Ready, define cuándo una historia está lista para entrar al equipo. DoD, Definition of Done, define cuándo está realmente terminada.",
    guide: "¿Quieres revisar qué incluye una buena DoD de testing?"
  },
  "ia": {
    keywords: ["ia", "inteligencia artificial", "prompt", "llm", "alucinacion", "alucinación"],
    text: "La IA puede acelerar casos de prueba, datos y borradores Gherkin. Revisa siempre contexto, reglas de negocio y resultados: puede alucinar información que parece convincente.",
    guide: "¿Quieres un prompt seguro para idear escenarios de prueba?"
  },
  "recursos_ia": {
    keywords: ["curso de ia", "cursos de ia", "cursos ia", "curso de inteligencia artificial", "cursos de inteligencia artificial", "curso ia generativa", "cursos de machine learning"],
    text: "Opciones para aprender IA:\n• Elementos de IA: curso gratuito de fundamentos en español, creado por MinnaLearn y la Universidad de Helsinki: https://www.elementsofai.com/es/\n• Curso intensivo de aprendizaje automático de Google: lecciones prácticas y módulos interactivos; el sitio ofrece traducción automática al español: https://developers.google.com/machine-learning/crash-course?hl=es-419\n• Microsoft Learn: ruta sobre aplicaciones y agentes de IA (página en inglés): https://learn.microsoft.com/en-us/training/paths/get-started-ai-apps-agents/.",
    guide: "¿Buscas fundamentos, IA generativa o aprendizaje automático?"
  },
  "recursos_python": {
    keywords: ["curso de python", "cursos de python", "cursos python", "curso de programacion", "cursos de programacion", "curso programacion"],
    text: "Para aprender Python puedes empezar con CS50P de Harvard: se puede tomar gratis y a tu ritmo con sus materiales OpenCourseWare; está en inglés y el certificado verificado de edX es opcional y de pago: https://cs50.harvard.edu/python/. También puedes explorar los microcursos gratuitos de Kaggle Learn: https://www.kaggle.com/learn.",
    guide: "¿Quieres empezar desde cero o ya conoces otro lenguaje?"
  },
  "recursos_datos": {
    keywords: ["curso de analisis de datos", "cursos de analisis de datos", "cursos analisis de datos", "curso de datos", "cursos de datos", "curso de sql", "cursos de sql"],
    text: "Para análisis de datos, Kaggle Learn reúne microcursos gratuitos de Python, Pandas, visualización y SQL: https://www.kaggle.com/learn. Puedes elegir un tema y avanzar con ejercicios prácticos.",
    guide: "¿Te interesa empezar por SQL, Python o visualización de datos?"
  },
  "recursos_qa": {
    keywords: ["curso de qa", "cursos de qa", "curso de testing", "cursos de testing", "curso de pruebas de software", "cursos de pruebas de software", "curso istqb"],
    text: "Para QA y testing, consulta el temario oficial ISTQB CTFL v4.0 y su directorio de proveedores de formación: https://istqb.org/certifications/certified-tester-foundation-level-ctfl-v4-0/. El temario es material de estudio; los cursos y el examen pueden tener costo según el proveedor.",
    guide: "¿Estás empezando en testing o preparándote para la certificación ISTQB?"
  },
  "recursos_generales": {
    keywords: ["cursos recomendados", "que cursos hay", "que cursos tienes", "cursos", "curso", "formacion"],
    text: "Puedo recomendar recursos de IA, Python, análisis de datos y QA/testing. Para IA, Python, datos o QA, menciona el tema y te comparto opciones concretas y sus enlaces.",
    guide: "¿Qué tema quieres aprender?"
  },
  "tip": {
    keywords: ["tip", "pildora", "píldora", "consejo", "aprender"],
    text: "Píldora QA: antes de ejecutar, revisa los criterios de aceptación y las reglas de negocio. Aclarar ambigüedades temprano evita retrabajo y reportes tardíos.",
    guide: "¿Quieres conocer una técnica rápida para iniciar una sesión exploratoria?"
  },
  "smoke sanity": {
    keywords: ["smoke", "humo", "sanity", "cordura"],
    text: "Smoke Testing confirma rápidamente que las funciones principales permiten seguir probando. Sanity Testing verifica de forma focalizada una funcionalidad concreta después de un cambio menor.",
    guide: "¿Quieres comparar smoke testing con pruebas de regresión?"
  }
};

const topicAnswerKeys = {
  "error defecto y falla": "error defecto falla",
  "verificacion y validacion": "verificacion validacion",
  "los 7 principios del testing": "principios",
  "niveles de prueba": "niveles",
  "particion de equivalencia": "equivalencia",
  "analisis de valores limite": "valores_limite",
  "pruebas de caja negra": "caja_negra",
  "pruebas funcionales": "pruebas_funcionales",
  "pruebas no funcionales": "pruebas_no_funcionales",
  "rendimiento": "rendimiento",
  "pruebas de carga": "prueba_de_carga",
  "pruebas de estres": "prueba_de_estres",
  "pruebas de regresion y confirmacion": "regresion confirmacion",
  "exploracion variada": "exploratoria_variada",
  "caso de prueba": "caso prueba",
  "reporte de bug": "reporte bug",
  "criterios de aceptacion": "criterios",
  "gherkin": "gherkin",
  "dor y dod": "dor dod",
  "ia aplicada a qa": "ia",
  "prompts para testing": "ia",
  "alucinaciones de ia": "ia",
  "tip qa": "tip",
  "cursos recomendados": "recursos_generales",
  "cursos de ia": "recursos_ia",
  "cursos de python": "recursos_python",
  "cursos de analisis de datos": "recursos_datos",
  "cursos de qa y testing": "recursos_qa"
};

function normalize(text) {
  return text.toLowerCase()
    .normalize("NFD").replace(/[\u0300-\u036f]/g, "")
    .replace(/[¿?¡!.,]/g, "");
}

function keywordInText(text, keyword) {
  const normalizedText = ` ${text.replace(/[^a-z0-9]+/g, " ").trim()} `;
  const normalizedKeyword = normalize(keyword).replace(/[^a-z0-9]+/g, " ").trim();
  return normalizedText.includes(` ${normalizedKeyword} `);
}

function mentionsAi(clean) {
  return ["ia", "inteligencia artificial", "llm", "prompt", "alucinacion", "modelo de lenguaje"]
    .some((keyword) => keywordInText(clean, keyword));
}

function asksAboutLearningResources(clean) {
  return ["curso", "cursos", "recurso", "recursos", "formacion", "clase", "clases"]
    .some((keyword) => keywordInText(clean, keyword));
}

function getTopicLabel(answerKey) {
  for (const labels of Object.values(topicCatalog)) {
    for (const label of labels) {
      if (topicAnswerKeys[normalize(label)] === answerKey) return label;
    }
  }
  return answerKey;
}

function findAnswer(question) {
  const clean = normalize(question);

  if (clean.trim() === "salir") {
    return {
      text: "Entendido, cerramos por ahora. Gracias por conversar conmigo; aquí estaré cuando quieras continuar.",
      guide: "¿Quieres dejarlo aquí por ahora?"
    };
  }

  if (clean.trim() === "hola") {
    return {
      text: "¡Hola! Qué gusto saludarte. Iremos paso a paso, sin prisa. Puedes tocar “Temas” cuando quieras o escribir una duda sencilla.",
      guide: "¿Te gustaría explorar algo tranquilo, a tu ritmo?"
    };
  }

  let bestMatch;
  let bestMatchKey;
  let bestMatchKeyword;
  let bestMatchLength = 0;
  for (const [answerKey, answer] of Object.entries(answers)) {
    for (const keyword of answer.keywords) {
      const normalizedKeyword = normalize(keyword).replace(/[^a-z0-9]+/g, " ").trim();
      if (normalizedKeyword.length > bestMatchLength && keywordInText(clean, keyword)) {
        bestMatch = answer;
        bestMatchKey = answerKey;
        bestMatchKeyword = normalizedKeyword;
        bestMatchLength = normalizedKeyword.length;
      }
    }
  }

  const resourceAnswerKeys = ["recursos_ia", "recursos_python", "recursos_datos", "recursos_qa"];
  const activeResourceKey = resourceAnswerKeys.includes(selectedTopicAnswerKey)
    ? selectedTopicAnswerKey
    : conversationContext === "ia" ? "recursos_ia" : "";
  if (asksAboutLearningResources(clean) && activeResourceKey && !resourceAnswerKeys.includes(bestMatchKey)) {
    return answers[activeResourceKey];
  }

  if (selectedTopicAnswerKey) {
    if (bestMatchKey === selectedTopicAnswerKey) return bestMatch;

    const genericKeywords = ["diferencia", "testing", "test", "aprender", "tipos", "tecnicas", "terminos", "curso", "cursos", "formacion"];
    const explicitTopicChange = bestMatch
      && !genericKeywords.includes(bestMatchKeyword)
      && (bestMatchKeyword.length >= 4 || ["ia", "llm", "bug"].includes(bestMatchKeyword));

    if (explicitTopicChange) {
      selectedTopicAnswerKey = bestMatchKey;
      conversationContext = bestMatchKey === "ia" ? "ia" : "";
      showSelectedTopic("Tema seleccionado:", getTopicLabel(bestMatchKey));
      return bestMatch;
    }

    const topicLabel = selectedTopicValue.textContent;
    return {
      text: `Seguimos con “${topicLabel}”. Para cambiar de tema, selecciona otro en “Temas” o menciona explícitamente el nuevo tema.`,
      guide: `¿Qué te gustaría explorar sobre “${topicLabel}”?`
    };
  }

  if (bestMatch) return bestMatch;

  if (clean.includes("como") && (clean.includes("document") || clean.includes("caso") || clean.includes("bug"))) {
    return answers["reporte bug"];
  }

  return {
    text: "Por ahora no tengo una respuesta para eso en mi base de conocimiento. Puedo ayudarte con temas de QA y recomendar recursos de IA, Python, análisis de datos y testing. Abre “Temas” para explorar o pregúntame por otro tema.",
    guide: "¿Qué te gustaría aprender?"
  };
}

function addMessage(text, type = "bot") {
  const message = document.createElement("div");
  message.className = `message ${type}`;
  message.textContent = text;
  messages.appendChild(message);
  messages.scrollTop = messages.scrollHeight;
}

function resetChatConversation() {
  messages.replaceChildren();
  addMessage(welcomeMessage);
}

function showSelectedTopic(label, value) {
  selectedTopicLabel.textContent = label;
  selectedTopicValue.textContent = value;
  selectedTopic.hidden = false;
}

function askQuestion(question) {
  const clean = normalize(question);
  if (!selectedTopicAnswerKey) {
    if (mentionsAi(clean)) {
      conversationContext = "ia";
    } else if (!asksAboutLearningResources(clean) && clean.trim() !== "hola" && clean.trim() !== "salir") {
      conversationContext = "";
    }
  }

  addMessage(question, "user");

  window.setTimeout(() => {
    const answer = findAnswer(question);
    addMessage(`${answer.text}\n\n${answer.guide}`, "bot");
  }, 260);
}

chatForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const question = chatInput.value.trim();
  if (!question) return;
  askQuestion(question);
  chatInput.value = "";
});

document.querySelectorAll("[data-question]").forEach((button) => {
  button.addEventListener("click", () => askQuestion(button.dataset.question));
});

document.querySelectorAll("[data-topic]").forEach((button) => {
  button.addEventListener("click", (event) => {
    event.preventDefault();
    const topic = button.dataset.topic;
    topicsPanel.hidden = true;
    askQuestion(`Quiero aprender sobre ${topic}`);
  });
});

topicFilter.addEventListener("change", () => {
  resetChatConversation();
  topicResults.replaceChildren();
  selectedTopicAnswerKey = topicFilter.value === "ia"
    ? "ia"
    : topicFilter.value === "cursos" ? "recursos_generales" : "";
  conversationContext = topicFilter.value === "ia" ? "ia" : "";
  if (topicFilter.value) {
    showSelectedTopic("Categoría seleccionada:", topicFilter.selectedOptions[0].textContent);
  } else {
    selectedTopic.hidden = true;
  }

  const selectedTopics = topicCatalog[topicFilter.value] || [];

  if (selectedTopics.length === 0) {
    const emptyMessage = document.createElement("p");
    emptyMessage.className = "topics-empty";
    emptyMessage.textContent = "Elige una categoría para ver sus temas.";
    topicResults.appendChild(emptyMessage);
    return;
  }

  selectedTopics.forEach((label) => {
    const topicButton = document.createElement("button");
    topicButton.type = "button";
    topicButton.textContent = label;
    topicButton.dataset.topicLabel = label;
    topicResults.appendChild(topicButton);
  });
});

topicResults.addEventListener("click", (event) => {
  const topicButton = event.target.closest("[data-topic-label]");
  if (!topicButton) return;

  topicsPanel.hidden = true;
  topicsButton.setAttribute("aria-expanded", "false");
  selectedTopicAnswerKey = topicAnswerKeys[normalize(topicButton.dataset.topicLabel)] || "";
  conversationContext = selectedTopicAnswerKey === "ia" ? "ia" : "";
  showSelectedTopic("Tema seleccionado:", topicButton.dataset.topicLabel);
  chatInput.focus();
});

topicsButton.addEventListener("click", () => {
  topicsPanel.hidden = !topicsPanel.hidden;
  topicsButton.setAttribute("aria-expanded", String(!topicsPanel.hidden));
});

document.addEventListener("click", (event) => {
  if (!topicsPanel.hidden && !topicsPanel.contains(event.target) && !topicsButton.contains(event.target)) {
    topicsPanel.hidden = true;
    topicsButton.setAttribute("aria-expanded", "false");
  }
});

menuButton.addEventListener("click", () => {
  const open = navLinks.classList.toggle("open");
  menuButton.setAttribute("aria-expanded", String(open));
});

navLinks.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");
    menuButton.setAttribute("aria-expanded", "false");
  });
});

const whatsappMessage = encodeURIComponent(
  "Hola, quiero consultar sobre QA Buddy y aprender más sobre fundamentos ISTQB, documentación y pruebas de software."
);
document.querySelector("#whatsapp-button").href = `https://wa.me/?text=${whatsappMessage}`;
