(() => {
    const supportedLanguages = ["es", "fr", "de"];
    const preferredLanguages = (navigator.languages && navigator.languages.length)
        ? navigator.languages
        : [navigator.language || ""];

    let selectedLanguage = "en";
    for (const lang of preferredLanguages) {
        const primary = (lang || "").toLowerCase().split("-")[0];
        if (supportedLanguages.includes(primary)) {
            selectedLanguage = primary;
            break;
        }
        if (primary === "en") {
            selectedLanguage = "en";
            break;
        }
    }

    document.documentElement.lang = selectedLanguage;

    if (selectedLanguage === "en") {
        return;
    }

    const translations = {
        es: {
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
            homeLead: "Desarrollador Junior Backend / Full-Stack · Java · Spring Boot · Python",
            homeIntro: "Soy Isaac Montero Jiménez, de Cádiz, España. Titulado en DAM (2026) y desarrollador junior backend/full-stack con Java, Spring Boot, Python y PHP/Laravel, con enfoque fintech y de datos construido con proyectos personales desde 2021.",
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
            laravelAlt: "Vista previa del proyecto Laravel con Docker",
            laravelTitle: "App Laravel · PHP · Docker",
            laravelDescription: "Práctica de backend con PHP y Laravel en Docker, el mismo stack que usé profesionalmente en Xerintel creando servicios API REST.",
            ciAlt: "Vista previa del proyecto CI con Spring Boot",
            ciTitle: "API REST · Spring Boot · CI/CD (en curso)",
            ciDescription: "Proyecto Java 17 con CI de GitHub Actions en cada push, evolucionando hacia una API REST con Spring Boot desplegada en AWS Elastic Beanstalk.",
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
        },
        fr: {
            about: "À propos",
            projects: "Projets",
            contact: "Contact",
            mainNavigation: "Navigation principale",
            socialProfiles: "Profils sociaux",
            emailIsaac: "Envoyer un e-mail à Isaac",
            linkedinProfile: "Profil LinkedIn",
            githubProfile: "Profil GitHub",
            indexTitle: "Isaac Montero Jiménez | Portfolio",
            indexDescription: "Portfolio d'Isaac Montero Jiménez : technologie, analyse financière et projets de développement logiciel.",
            portfolioEyebrow: "Portfolio · FinTech",
            homeTitle: "La technologie au service de la finance",
            homeLead: "Développeur Junior Backend / Full-Stack · Java · Spring Boot · Python",
            homeIntro: "Je m'appelle Isaac Montero Jiménez, originaire de Cadix, Espagne. Diplômé en DAM (2026) et développeur junior backend/full-stack avec Java, Spring Boot, Python et PHP/Laravel, avec une orientation fintech et données développée à travers des projets personnels depuis 2021.",
            homeStudies: "J'étudie actuellement la science des données à l'UNIR. Je vous invite à découvrir mes projets les plus récents.",
            exploreProjects: "Explorer mes projets",
            getInTouch: "Me contacter",
            bitcoinAlt: "Illustration de Bitcoin représentant la technologie financière",
            projectsTitle: "Projets | Isaac Montero Jiménez",
            projectsDescription: "Une sélection de projets de développement logiciel, bases de données, UML et web d'Isaac Montero Jiménez.",
            selectedWork: "Projets à la une",
            projectsIntro: "Une sélection de projets réalisés au cours de mes études en développement logiciel et en science des données.",
            callInversionAlt: "Aperçu du simulateur d'investissement Call Inversion",
            callInversionTitle: "Simulateur d'investissement · Projet de fin d'études",
            callInversionDescription: "Un simulateur d'investissement full-stack qui utilise des algorithmes de parité des risques pour créer des portefeuilles diversifiés et projeter la croissance composée et les scénarios de baisse du marché.",
            viewProject: "Voir le projet",
            fuelEtlAlt: "Aperçu du projet ETL sur les prix des carburants en Java",
            fuelEtlTitle: "ETL des prix des carburants · Java · JDBC",
            fuelEtlDescription: "Un pipeline ETL conçu avec Java, JDBC et Apache POI pour traiter les feuilles de calcul officielles des prix des carburants du ministère espagnol de la Transition écologique et charger les données dans une base MariaDB normalisée.",
            rVisualizationAlt: "Aperçu du projet de visualisation de données en R",
            rVisualizationTitle: "Visualisation de données en R",
            rVisualizationDescription: "Projet de visualisation de données en R comprenant le nettoyage, l'analyse, des techniques de visualisation et l'interprétation des résultats.",
            esportsAlt: "Aperçu du projet UML d'un tournoi d'e-sport",
            esportsTitle: "Tournoi d'e-sport · UML",
            esportsDescription: "Projet de modélisation UML pour gérer un tournoi d'e-sport. Les détails sont disponibles dans le README du projet.",
            laravelAlt: "Aperçu du projet Laravel avec Docker",
            laravelTitle: "Application Laravel · PHP · Docker",
            laravelDescription: "Pratique backend avec PHP et Laravel sous Docker, la même pile technologique que j'ai utilisée professionnellement chez Xerintel pour concevoir des services API REST.",
            ciAlt: "Aperçu du projet CI avec Spring Boot",
            ciTitle: "API REST · Spring Boot · CI/CD (en cours)",
            ciDescription: "Projet Java 17 avec CI GitHub Actions à chaque push, évoluant vers une API REST Spring Boot déployée sur AWS Elastic Beanstalk.",
            contactTitle: "Contact | Isaac Montero Jiménez",
            contactDescription: "Contactez Isaac Montero Jiménez pour échanger sur la technologie et des projets.",
            sayHello: "Discutons",
            contactIntro: "Vous avez une question ou souhaitez échanger sur un projet ? Envoyez-moi un message.",
            yourMessage: "Votre message",
            name: "Nom",
            email: "E-mail",
            topic: "Sujet",
            chooseTopic: "Choisissez un sujet",
            technology: "Technologie",
            financialAnalysis: "Analyse financière",
            other: "Autre",
            message: "Message",
            messagePlaceholder: "En quoi puis-je vous aider ?",
            formspreeNote: "Votre message sera envoyé directement.",
            sendMessage: "Envoyer le message"
        },
        de: {
            about: "Über mich",
            projects: "Projekte",
            contact: "Kontakt",
            mainNavigation: "Hauptnavigation",
            socialProfiles: "Soziale Profile",
            emailIsaac: "E-Mail an Isaac senden",
            linkedinProfile: "LinkedIn-Profil",
            githubProfile: "GitHub-Profil",
            indexTitle: "Isaac Montero Jiménez | Portfolio",
            indexDescription: "Portfolio von Isaac Montero Jiménez: Technologie, Finanzanalyse und Softwareentwicklungsprojekte.",
            portfolioEyebrow: "Portfolio · FinTech",
            homeTitle: "Technologie trifft Finanzen",
            homeLead: "Junior Backend- / Full-Stack-Entwickler · Java · Spring Boot · Python",
            homeIntro: "Ich bin Isaac Montero Jiménez aus Cádiz, Spanien. DAM-Absolvent (2026) und Junior-Backend-/Full-Stack-Entwickler mit Java, Spring Boot, Python und PHP/Laravel, mit Schwerpunkt FinTech und Daten durch persönliche Projekte seit 2021.",
            homeStudies: "Derzeit studiere ich Data Science an der UNIR. Ich lade Sie ein, meine neuesten Projekte zu entdecken.",
            exploreProjects: "Meine Projekte entdecken",
            getInTouch: "Kontakt aufnehmen",
            bitcoinAlt: "Bitcoin-Illustration zur Darstellung von Finanztechnologie",
            projectsTitle: "Projekte | Isaac Montero Jiménez",
            projectsDescription: "Eine Auswahl an Softwareentwicklungs-, Datenbank-, UML- und Webprojekten von Isaac Montero Jiménez.",
            selectedWork: "Ausgewählte Arbeiten",
            projectsIntro: "Eine Auswahl von Projekten aus meinem Studium in Softwareentwicklung und Data Science.",
            callInversionAlt: "Vorschau auf den Investitionssimulator Call Inversion",
            callInversionTitle: "Investitionssimulator · Abschlussprojekt",
            callInversionDescription: "Ein Full-Stack-Investitionssimulator, der Risikoparitäts-Algorithmen nutzt, um diversifizierte Portfolios zu erstellen und Zinseszinswachstum sowie Marktabschwungsszenarien zu prognostizieren.",
            viewProject: "Projekt ansehen",
            fuelEtlAlt: "Vorschau auf das Kraftstoffpreis-ETL-Projekt in Java",
            fuelEtlTitle: "Kraftstoffpreise-ETL · Java · JDBC",
            fuelEtlDescription: "Eine ETL-Pipeline mit Java, JDBC und Apache POI zur Verarbeitung offizieller Kraftstoffpreis-Tabellen des spanischen Ministeriums für ökologischen Wandel und demographische Herausforderung sowie zum Laden der Daten in eine normalisierte MariaDB-Datenbank.",
            rVisualizationAlt: "Vorschau auf das Datenvisualisierungsprojekt in R",
            rVisualizationTitle: "Datenvisualisierung in R",
            rVisualizationDescription: "Projekt zur Datenvisualisierung in R inklusive Bereinigung, Analyse, Visualisierungstechniken und Interpretation der Ergebnisse.",
            esportsAlt: "Vorschau auf das UML-Projekt eines E-Sport-Turniers",
            esportsTitle: "E-Sport-Turnier · UML",
            esportsDescription: "UML-Designprojekt zur Verwaltung eines E-Sport-Turniers. Details befinden sich in der README des Projekts.",
            laravelAlt: "Vorschau auf das Laravel- und Docker-Projekt",
            laravelTitle: "Laravel-App · PHP · Docker",
            laravelDescription: "Backend-Praxis mit PHP und Laravel in Docker – derselbe Tech-Stack, den ich beruflich bei Xerintel zur Erstellung von REST-API-Diensten eingesetzt habe.",
            ciAlt: "Vorschau auf das Spring Boot CI-Projekt",
            ciTitle: "REST-API · Spring Boot · CI/CD (in Arbeit)",
            ciDescription: "Java-17-Projekt mit GitHub Actions CI bei jedem Push, in Weiterentwicklung zu einer auf AWS Elastic Beanstalk bereitgestellten Spring Boot REST-API.",
            contactTitle: "Kontakt | Isaac Montero Jiménez",
            contactDescription: "Kontaktieren Sie Isaac Montero Jiménez, um über Technologie und Projekte zu sprechen.",
            sayHello: "Hallo sagen",
            contactIntro: "Haben Sie eine Frage oder möchten über ein Projekt sprechen? Senden Sie mir eine Nachricht.",
            yourMessage: "Ihre Nachricht",
            name: "Name",
            email: "E-Mail",
            topic: "Thema",
            chooseTopic: "Wählen Sie ein Thema",
            technology: "Technologie",
            financialAnalysis: "Finanzanalyse",
            other: "Sonstiges",
            message: "Nachricht",
            messagePlaceholder: "Wie kann ich Ihnen helfen?",
            formspreeNote: "Ihre Nachricht wird direkt gesendet.",
            sendMessage: "Nachricht senden"
        }
    };

    const currentTranslations = translations[selectedLanguage];
    if (!currentTranslations) {
        return;
    }

    document.querySelectorAll("[data-i18n]").forEach((element) => {
        const translation = currentTranslations[element.dataset.i18n];
        if (translation !== undefined) {
            element.textContent = translation;
        }
    });

    document.querySelectorAll("[data-i18n-content]").forEach((element) => {
        const translation = currentTranslations[element.dataset.i18nContent];
        if (translation !== undefined) {
            element.content = translation;
        }
    });

    document.querySelectorAll("[data-i18n-placeholder]").forEach((element) => {
        const translation = currentTranslations[element.dataset.i18nPlaceholder];
        if (translation !== undefined) {
            element.placeholder = translation;
        }
    });

    document.querySelectorAll("[data-i18n-alt]").forEach((element) => {
        const translation = currentTranslations[element.dataset.i18nAlt];
        if (translation !== undefined) {
            element.alt = translation;
        }
    });

    document.querySelectorAll("[data-i18n-aria-label]").forEach((element) => {
        const translation = currentTranslations[element.dataset.i18nAriaLabel];
        if (translation !== undefined) {
            element.setAttribute("aria-label", translation);
        }
    });
})();
