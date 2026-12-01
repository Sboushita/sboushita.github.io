
/* =========================================
   SALIM BOUSHITA — PROFESSIONAL PORTFOLIO
   Interactive Engine
   ========================================= */

document.addEventListener("DOMContentLoaded", () => {

    "use strict";

    /* 01 — Language Configuration */

    const supportedLanguages = ["fr", "en"];
    const defaultLanguage = "fr";
    const storageKey = "portfolio-language";

    let currentLanguage = defaultLanguage;

    const languageButtons = document.querySelectorAll(
        ".language-switcher [data-lang]"
    );

    /* 02 — HTML Translation Mapping */

    const translationElements = {

        'nav a[href="#home"]:not(.brand)': "navHome",
        'nav a[href="#about"]': "navAbout",
        'nav a[href="#experience"]': "navExperience",
        'nav a[href="#projects"]': "navProjects",
        'nav a[href="#athletic"]': "navAthletic",
        'nav a[href="#education"]': "navEducation",
        'nav a[href="#expertise"]': "navExpertise",
        'nav a[href="#contact"]': "navContact",

        ".hero-content > p:not(.eyebrow)": "heroSubtitle",
        ".hero-content .button": "exploreButton",

        "#about > h2": "aboutTitle",
        "#experience > h2": "experienceTitle",
        "#projects > h2": "projectsTitle",
        "#athletic > h2": "athleticTitle",
        "#education > h2": "educationTitle",
        "#expertise > h2": "expertiseTitle",
        "#contact > h2": "contactTitle"

    };

    /* 03 — Apply Language */

    function setLanguage(language) {

        if (!supportedLanguages.includes(language)) {
            language = defaultLanguage;
        }

        if (typeof translations === "undefined") {
            console.error("Translation dictionary not found.");
            return;
        }

        const dictionary = translations[language];

        currentLanguage = language;

        document.documentElement.lang = language;

        // Translate existing HTML elements

        Object.entries(translationElements).forEach(
            ([selector, key]) => {

                const elements = document.querySelectorAll(selector);

                elements.forEach(element => {

                    if (typeof dictionary[key] === "string") {
                        element.textContent = dictionary[key];
                    }

                });

            }
        );

        // Translate future portfolio content

        document.querySelectorAll("[data-i18n]").forEach(element => {

            const key = element.dataset.i18n;

            if (typeof dictionary[key] === "string") {
                element.textContent = dictionary[key];
            }

        });

        // Update active language button

        languageButtons.forEach(button => {

            const isActive = button.dataset.lang === language;

            button.classList.toggle("active", isActive);

            button.setAttribute(
                "aria-pressed",
                String(isActive)
            );

        });

        // Save language preference

        try {
            localStorage.setItem(storageKey, language);
        } catch (error) {
            // The website remains functional without storage.
        }

        // Update navigation accessibility

        const navigation = document.querySelector("nav");

        if (navigation) {

            navigation.setAttribute(
                "aria-label",
                language === "fr"
                    ? "Navigation principale"
                    : "Main navigation"
            );

        }

    }

    /* 04 — Language Switcher Events */

    languageButtons.forEach(button => {

        button.addEventListener("click", () => {

            setLanguage(button.dataset.lang);

        });

    });

    /* 05 — Restore Saved Language */

    try {

        const savedLanguage = localStorage.getItem(storageKey);

        if (supportedLanguages.includes(savedLanguage)) {
            currentLanguage = savedLanguage;
        }

    } catch (error) {
        currentLanguage = defaultLanguage;
    }

    /* 06 — Initialize Portfolio */

    setLanguage(currentLanguage);

    console.info("Portfolio initialized successfully.");

});
