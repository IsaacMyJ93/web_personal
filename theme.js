(() => {
    const storageKey = "theme";
    const toggleButton = document.getElementById("theme-toggle");
    if (!toggleButton) {
        return;
    }

    const icon = toggleButton.querySelector("ion-icon");
    const label = toggleButton.querySelector("[data-theme-label]");
    const mediaQuery = window.matchMedia("(prefers-color-scheme: light)");

    const labels = {
        en: {
            light: "Light",
            dark: "Dark",
            switchToLight: "Switch to light theme",
            switchToDark: "Switch to dark theme"
        },
        es: {
            light: "Claro",
            dark: "Oscuro",
            switchToLight: "Cambiar a tema claro",
            switchToDark: "Cambiar a tema oscuro"
        },
        fr: {
            light: "Clair",
            dark: "Sombre",
            switchToLight: "Passer au thème clair",
            switchToDark: "Passer au thème sombre"
        },
        de: {
            light: "Hell",
            dark: "Dunkel",
            switchToLight: "Zum hellen Design wechseln",
            switchToDark: "Zum dunklen Design wechseln"
        }
    };

    const getSavedTheme = () => {
        try {
            const saved = localStorage.getItem(storageKey);
            return saved === "light" || saved === "dark" ? saved : null;
        } catch {
            return null;
        }
    };

    const saveTheme = (theme) => {
        try {
            localStorage.setItem(storageKey, theme);
        } catch {
            // Ignore storage errors in restricted contexts
        }
    };

    const getActiveTheme = () => getSavedTheme() || (mediaQuery.matches ? "light" : "dark");

    const applyTheme = (theme, persist = false) => {
        document.documentElement.dataset.theme = theme;
        if (persist) {
            saveTheme(theme);
        }

        const lang = document.documentElement.lang || "en";
        const copy = labels[lang] || labels.en;
        const nextTheme = theme === "dark" ? "light" : "dark";
        const actionLabel = nextTheme === "light" ? copy.switchToLight : copy.switchToDark;

        toggleButton.setAttribute("aria-label", actionLabel);
        toggleButton.setAttribute("title", actionLabel);
        toggleButton.setAttribute("aria-pressed", String(theme === "light"));

        if (icon) {
            icon.setAttribute("name", nextTheme === "light" ? "sunny-outline" : "moon-outline");
        }

        if (label) {
            label.textContent = nextTheme === "light" ? copy.light : copy.dark;
        }
    };

    applyTheme(getActiveTheme());

    toggleButton.addEventListener("click", () => {
        const currentTheme = document.documentElement.dataset.theme || getActiveTheme();
        const nextTheme = currentTheme === "dark" ? "light" : "dark";
        applyTheme(nextTheme, true);
    });

    const handleSystemThemeChange = (event) => {
        if (!getSavedTheme()) {
            applyTheme(event.matches ? "light" : "dark");
        }
    };

    if (typeof mediaQuery.addEventListener === "function") {
        mediaQuery.addEventListener("change", handleSystemThemeChange);
    } else if (typeof mediaQuery.addListener === "function") {
        mediaQuery.addListener(handleSystemThemeChange);
    }
})();
