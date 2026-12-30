# Phoenix Kitchen Appliances website

A static site: no build step. Open `index.html`, or host the folder anywhere (GitHub Pages works as is).

- `index.html`: page and English text
- `site.js`: Hindi and Marathi text, WhatsApp messages, filter and form
- `style.css`: look and layout
- `assets/`: logo (redrawn as vector from the original image), fonts, icons and 3D-rendered pictures

To change text, edit the English in `index.html` and the same `data-t` key under `hi` and `mr` in `site.js`.
Opening hours are in `index.html` (text and structured data) and in `showNow()` in `site.js`.
The phone number, address and map link appear in `index.html`; the WhatsApp number is also at the top of `site.js`.
Link straight to a language with `?lang=hi` or `?lang=mr`.
