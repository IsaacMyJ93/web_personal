(() => {
    const language = (navigator.language || "").toLowerCase().startsWith("es") ? "es" : "en";
    document.documentElement.lang = language;

    if (language !== "es") {
        return;
    }

    const translations = {
        about: "Sobre mí",
        projects: "Proyectos",
        contact: "Contacto",
        mainNavigation: "Navegación principal",
        socialProfiles: "Perfiles sociales",
        emailIsaac: "Escribir a Isaac por correo",
        linkedinProfile: "Perfil de LinkedIn",
        githubProfile: "Perfil de GitHub",
        indexTitle: "Isaac Montero Jiménez | Portafolio",
        indexDescription: "Portafolio de Isaac Montero Jiménez: tecnología, análisis financiero y proyectos de desarrollo de software.",
        portfolioEyebrow: "Portafolio · FinTech",
        homeTitle: "Tecnología al servicio de las finanzas",
        homeLead: "Desarrollo de software · Análisis financiero · Inversión",
        homeIntro: "Soy Isaac Montero Jiménez, de Cádiz, España. Me interesan la tecnología y el análisis financiero. El estudio de los mercados financieros me ha mostrado cómo la tecnología puede ayudar a tomar decisiones basadas en datos.",
        homeStudies: "Actualmente estudio Ciencia de Datos en UNIR. Te invito a descubrir mis proyectos más recientes.",
        exploreProjects: "Explorar mis proyectos",
        getInTouch: "Ponte en contacto",
        bitcoinAlt: "Ilustración de Bitcoin que representa la tecnología financiera",
        projectsTitle: "Proyectos | Isaac Montero Jiménez",
        projectsDescription: "Una selección de proyectos de desarrollo de software, bases de datos, UML y web de Isaac Montero Jiménez.",
        selectedWork: "Proyectos destacados",
        projectsIntro: "Una selección de proyectos realizados durante mis estudios de desarrollo de software y ciencia de datos.",
        callInversionAlt: "Vista previa del simulador de inversiones Call Inversion",
        callInversionTitle: "Simulador de inversión · Proyecto final",
        callInversionDescription: "Un simulador de inversión full-stack que utiliza algoritmos de paridad de riesgo para crear carteras diversificadas y proyectar el crecimiento compuesto y escenarios de caídas del mercado.",
        viewProject: "Ver proyecto",
        fuelEtlAlt: "Vista previa del proyecto ETL de precios de carburantes en Java",
        fuelEtlTitle: "ETL de precios de carburantes · Java · JDBC",
        fuelEtlDescription: "Una canalización ETL creada con Java, JDBC y Apache POI para procesar hojas oficiales de precios de carburantes del Ministerio para la Transición Ecológica y el Reto Demográfico de España y cargar los datos en una base de datos MariaDB normalizada.",
        rVisualizationAlt: "Vista previa del proyecto de visualización de datos en R",
        rVisualizationTitle: "Visualización de datos en R",
        rVisualizationDescription: "Proyecto de visualización de datos en R que incluye limpieza, análisis, técnicas de visualización e interpretación de los resultados.",
        esportsAlt: "Vista previa del proyecto UML de un torneo de eSports",
        esportsTitle: "Torneo de eSports · UML",
        esportsDescription: "Proyecto de diseño UML para gestionar un torneo de eSports. Los detalles están en el README del proyecto.",
        contactTitle: "Contacto | Isaac Montero Jiménez",
        contactDescription: "Contacta con Isaac Montero Jiménez para hablar sobre tecnología y proyectos.",
        sayHello: "Hablemos",
        contactIntro: "¿Tienes alguna pregunta o quieres hablar de un proyecto? Envíame un mensaje.",
        yourMessage: "Tu mensaje",
        name: "Nombre",
        email: "Correo electrónico",
        topic: "Tema",
        chooseTopic: "Elige un tema",
        technology: "Tecnología",
        financialAnalysis: "Análisis financiero",
        other: "Otro",
        message: "Mensaje",
        messagePlaceholder: "¿En qué puedo ayudarte?",
        formspreeNote: "Tu mensaje se enviará directamente.",
        sendMessage: "Enviar mensaje"
    };

    document.querySelectorAll("[data-i18n]").forEach((element) => {
        const translation = translations[element.dataset.i18n];
        if (translation !== undefined) {
            element.textContent = translation;
        }
    });

    document.querySelectorAll("[data-i18n-content]").forEach((element) => {
        const translation = translations[element.dataset.i18nContent];
        if (translation !== undefined) {
            element.content = translation;
        }
    });

    document.querySelectorAll("[data-i18n-placeholder]").forEach((element) => {
        const translation = translations[element.dataset.i18nPlaceholder];
        if (translation !== undefined) {
            element.placeholder = translation;
        }
    });

    document.querySelectorAll("[data-i18n-alt]").forEach((element) => {
        const translation = translations[element.dataset.i18nAlt];
        if (translation !== undefined) {
            element.alt = translation;
        }
    });

    document.querySelectorAll("[data-i18n-aria-label]").forEach((element) => {
        const translation = translations[element.dataset.i18nAriaLabel];
        if (translation !== undefined) {
            element.setAttribute("aria-label", translation);
        }
    });
})();
