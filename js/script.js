const translations = {
  es: {
    "nav.about": "Sobre mí",
    "nav.experience": "Experiencia",
    "nav.education": "Educación",
    "nav.skills": "Habilidades",
    "nav.contact": "Contacto",

    "hero.subtitle": "Especialista en control de calidad y mejora de procesos",
    "hero.text":
      "Perfil IT con experiencia en QA funcional y formación en desarrollo de software. Cuento con conocimientos en análisis de requerimientos, ejecución de pruebas, reporte de defectos, lógica de programación y desarrollo en C#.",
    "hero.contact": "Contáctame",
    "hero.cv": "Descargar CV",

    "about.tag": "Perfil",
    "about.title": "Sobre mí",
    "about.p1":
      "Soy una profesional de Quality Assurance con experiencia en validación funcional, pruebas manuales, análisis de requisitos y mejora continua de procesos. Me enfoco en garantizar que cada producto cumpla con los estándares de calidad, usabilidad y rendimiento antes de su lanzamiento.",
    "about.p2":
      "Tengo una mirada analítica y detallista, y me gusta trabajar en entornos ágiles, comunicando hallazgos con claridad y aportando soluciones concretas para optimizar la experiencia del usuario.",

    "experience.tag": "Experiencia",
    "experience.title": "Trayectoria profesional",
    "experience.company1": "UKG",
    "experience.item1_1": "Ejecución de pruebas funcionales, regresivas y exploratorias.",
    "experience.item1_2": "Diseño de casos de prueba, documentación de evidencias y reporte de defectos.",
    "experience.item1_3": "Validación de funcionalidades según requerimientos.",
    "experience.item1_4": "Participación en tareas de desarrollo, migraciones y refactorización de código en C#.",
    "experience.item1_5":
      "Uso de herramientas como Postman, SQL, Docker, Git y GitHub en tareas de testing y desarrollo.",

    "education.tag": "Educación",
    "education.title": "Formación académica",
    "education.card1.title": "Analista Programador",
    "education.card1.subtitle": "Universidad ORT",
    "education.card2.title": "Certificación en Testing Funcional",
    "education.card2.subtitle": "Jóvenes a Programar",

    "skills.tag": "Habilidades",
    "skills.title": "Habilidades técnicas",
    "skills.skill1": "Pruebas Manuales",
    "skills.skill2": "Bug Tracking",
    "skills.skill3": "Metodologías Ágiles",
    "skills.skill4": "Usabilidad",
    "skills.skill5": "C#",
    "skills.skill6": "ASP.NET",
    "skills.skill7": "MVC",
    "skills.skill8": "CI/CD",
    "skills.skill9": "Scrum",

    "contact.tag": "Contacto",
    "contact.title": "Hablemos",
    "contact.phoneLabel": "Teléfono",
    "contact.locationLabel": "Ubicación",
    "contact.location": "Montevideo, Uruguay",
    "contact.linkedinLabel": "LinkedIn"
  },

  en: {
    "nav.about": "About me",
    "nav.experience": "Experience",
    "nav.education": "Education",
    "nav.skills": "Skills",
    "nav.contact": "Contact",

    "hero.subtitle": "Specialist in quality control and process improvement",
    "hero.text":
      "IT profile with experience in functional QA and training in software development. I have knowledge in requirements analysis, test execution, defect reporting, programming logic, and C# development.",
    "hero.contact": "Contact me",
    "hero.cv": "Download CV",

    "about.tag": "Profile",
    "about.title": "About me",
    "about.p1":
      "I am a Quality Assurance professional with experience in functional validation, manual testing, requirements analysis, and continuous process improvement. I focus on ensuring that each product meets quality, usability, and performance standards before launch.",
    "about.p2":
      "I have an analytical and detail-oriented mindset, and I like working in agile environments, communicating findings clearly and proposing practical solutions to improve the user experience.",

    "experience.tag": "Experience",
    "experience.title": "Professional experience",
    "experience.company1": "UKG",
    "experience.item1_1": "Execution of functional, regression, and exploratory tests.",
    "experience.item1_2": "Test case design, evidence documentation, and defect reporting.",
    "experience.item1_3": "Validation of functionalities according to requirements.",
    "experience.item1_4": "Participation in development tasks, migrations, and C# code refactoring.",
    "experience.item1_5":
      "Use of tools such as Postman, SQL, Docker, Git, and GitHub in testing and development tasks.",

    "education.tag": "Education",
    "education.title": "Academic background",
    "education.card1.title": "Programming Analyst",
    "education.card1.subtitle": "Universidad ORT",
    "education.card2.title": "Functional Testing Certification",
    "education.card2.subtitle": "Jóvenes a Programar",

    "skills.tag": "Skills",
    "skills.title": "Technical skills",
    "skills.skill1": "Manual Testing",
    "skills.skill2": "Bug Tracking",
    "skills.skill3": "Agile Methodologies",
    "skills.skill4": "Usability",
    "skills.skill5": "C#",
    "skills.skill6": "ASP.NET",
    "skills.skill7": "MVC",
    "skills.skill8": "CI/CD",
    "skills.skill9": "Scrum",

    "contact.tag": "Contact",
    "contact.title": "Let's talk",
    "contact.phoneLabel": "Phone",
    "contact.locationLabel": "Location",
    "contact.location": "Montevideo, Uruguay",
    "contact.linkedinLabel": "LinkedIn"
  }
};

const languageButtons = document.querySelectorAll(".lang-btn");
const textNodes = document.querySelectorAll("[data-i18n]");

function setLanguage(lang) {
  document.documentElement.lang = lang;

  textNodes.forEach((node) => {
    const key = node.dataset.i18n;
    if (translations[lang] && translations[lang][key]) {
      node.textContent = translations[lang][key];
    }
  });

  languageButtons.forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.lang === lang);
  });
}

languageButtons.forEach((button) => {
  button.addEventListener("click", () => {
    setLanguage(button.dataset.lang);
  });
});

setLanguage("es");