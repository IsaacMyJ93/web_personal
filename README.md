<div align="center">

# Isaac Montero · Personal Portfolio

### A digital CV at the intersection of software, data and finance.

<p>
  <a href="https://isaacmyj93.github.io/Landing_Page_Personal/">
    <img src="https://img.shields.io/badge/Explore%20the%20portfolio-Visit%20website-79e0c3?style=for-the-badge&logo=github&logoColor=08111f" alt="Visit the live portfolio">
  </a>
</p>

**English and Spanish · Responsive design · Hosted on GitHub Pages**

</div>

---

## About

This repository contains my personal portfolio and digital CV. It introduces my interest in technology, data and financial analysis, and brings together selected projects from my studies in software development and data science.

I am Isaac Montero, from Cádiz, Spain, and I am currently studying Data Science at UNIR. I built this site as a simple, accessible place to present my background and the work I am developing.

## What you can explore

- **About** — a short introduction and the areas I am interested in.
- **Projects** — selected work in investment simulation, Java and JDBC, data visualization with R, and UML.
- **Contact** — a message form that sends submissions through Formspree without opening the visitor's email application.
- **Automatic language selection** — the site uses the browser's primary language: Spanish for `es` locales and English otherwise.
- **Responsive layout** — pages adapt to desktop, tablet and mobile screens.

## Featured projects

| Project | Focus | Link |
| --- | --- | --- |
| Call Inversion | Full-stack investment simulator using risk-parity algorithms and growth/drawdown projections | [Open project](https://call-inversion-frontend.vercel.app/) |
| Fuel Prices ETL | Java, JDBC, Apache POI and MariaDB pipeline for official fuel-price data | [View repository](https://github.com/IsaacMyJ93/gasolineras-etl-jdbc) |
| Data Visualization in R | Data cleaning, analysis and visualization | [View report](https://isaacmyj93.github.io/data-science-portfolio/estadistica/actividad-1_Visualizacion_datos_en_R/Limpieza_analisis_visualizacion.html) |
| eSports Tournament UML | UML design for an eSports tournament manager | [Open project](https://isaacmyj93.github.io/torneo-esports-uml/) |

## Built with

- **HTML5** for page structure and semantic content.
- **CSS3** for layout, responsive styling and visual design.
- **Vanilla JavaScript** for browser-language detection and asynchronous form submission.
- **Formspree** to deliver contact-form messages.
- **Ionicons** and **Google Fonts** for icons and typography.
- **GitHub Pages** for hosting.

There is no framework, package manager or build step required.

## Run locally

You can preview the site with the VS Code **Live Server** extension, or start a local HTTP server from the project directory.

### Python

```bash
python -m http.server 8000
```

On Windows, if `python` is not recognized, try:

```powershell
py -m http.server 8000
```

Then open [http://localhost:8000](http://localhost:8000) in your browser. Press `Ctrl+C` in the terminal to stop the server.

Serving the site over HTTP is recommended so the contact form can make its request to Formspree. No dependencies need to be installed.

## Contact form

The form in `formulario.html` posts to Formspree and uses JavaScript to show a success or error message without navigating away from the page. The destination email and submission settings are managed in the Formspree dashboard; make sure the recipient address is verified there.

The form can only be tested against the live service when the site is served over HTTP and the Formspree form is active.

## Project structure

```text
.
├── index.html       # Home and introduction
├── project.html     # Selected projects
├── formulario.html  # Contact form
├── style.css        # Shared styles and responsive layouts
├── language.js      # Browser-language detection and Spanish translations
├── img/             # Images and favicon
└── README.md
```

## Language behavior

The pages default to English. `language.js` checks `navigator.language` when each page loads; when the browser's primary language starts with `es`, it translates the page content and sets the document language to Spanish. Other browser languages keep the English content.

To edit a translation, update the matching `data-i18n` key in the HTML and its Spanish text in `language.js`.

## Deployment

The site is published with GitHub Pages at [isaacmyj93.github.io/Landing_Page_Personal](https://isaacmyj93.github.io/Landing_Page_Personal/). To publish an update:

1. Commit and push the changes to the repository's publishing branch.
2. Check the repository's **Settings → Pages** configuration if the update does not appear.
3. Allow GitHub Pages a short time to rebuild, then refresh the live site.

## Connect

- **Portfolio:** [isaacmyj93.github.io/Landing_Page_Personal](https://isaacmyj93.github.io/Landing_Page_Personal/)
- **GitHub:** [github.com/IsaacMyJ93](https://github.com/IsaacMyJ93)
- **LinkedIn:** [Isaac Montero](https://www.linkedin.com/in/isaac-montero-jimenez-14989b172/)

---

<div align="center">

Made with care in Cádiz, Spain.

</div>
