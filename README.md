# amrhanydev.github.io

الموقع الشخصي لعمرو هاني فوزي — أنظمة ومواقع صغيرة، دفاتر عمل Excel، ومحتوى عربي.

Personal site for Amr Hany Fawzy — small systems and websites, Excel workbooks, and Arabic content.

## How it is built

Plain HTML, CSS and a little JavaScript. No framework, no build step, no dependencies.

```
index.html      the page
styles.css      all styles
script.js       language toggle, lightbox, small scroll effects
fonts.css       @font-face rules for the self-hosted fonts
fonts/          IBM Plex Sans Arabic and IBM Plex Sans (woff2)
assets/         project images and the social preview image
```

Open `index.html` in a browser, or serve the folder with any static server.

## Language

Arabic is the default, right to left. The toggle in the header switches the whole page to English
(and back) and remembers the choice in `localStorage`. `?lang=en` also opens the English version
directly.

## Editing

Copy lives in the `data-ar` and `data-en` attributes in `index.html`. Change both, and the page
stays complete in either language.
