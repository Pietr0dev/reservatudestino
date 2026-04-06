<!-- Repo-specific Copilot instructions for AI coding agents -->
# Copilot instructions — ReservaTuDestino

This file contains concise, actionable guidance for AI coding agents working on this repository.

1) Big picture
- Purpose: a small static website for hotel listings and contact via WhatsApp. Main runtime is the browser (no backend API). The UI is driven by `index.html`, styled in `style.css`, and behavior lives in `script.js` (see `hotelesData` array as the canonical data source).
- Data flow: `hotelesData` (in `script.js`) → UI generation functions (`generarFichaHotel`, `abrirDetalleHotel`, `buscarHoteles`) → user actions → WhatsApp deep link (`enviarConsultaHotel`). There is no server-side form processing.

2) Key files and examples
- `index.html`: single-page layout, containers and IDs expected by JS (`fichaHotelGrid`, `detalleImgPrincipal`, `checkin`, `main-destiny`, etc.). Example: buttons call `abrirFichaDesdeCard('Argentino Hotel de Piriápolis')`.
- `script.js`: contains `hotelesData` and all UI functions. Example usage: call `abrirDetalleHotel(1)` from the console to open the modal for hotel id 1.
- `style.css`: project-wide variables and conventions (CSS variables at `:root`, mobile-first responsive rules). Note: `style.css?v=2.0` is used in `index.html` for cache-busting.
- `default.php`: Hostinger default page — safe to ignore for feature work; it's not part of the app logic.

3) Project-specific conventions and patterns
- Language: Spanish (UI text, variable labels). Keep new copy in Spanish unless instructed.
- DOM contract: JS expects specific element IDs and class names. When renaming an element, update `script.js` accordingly.
- Data-as-code: hotel data is embedded in `script.js` as `hotelesData` (array of objects). For data changes prefer keeping the same shape: {id, nombre, destino, imagen, galeria, rating, estrellas, distancia, ubicacion, descripcion, servicios, noches, personas, precioOriginal, precioFinal, descuento, fechaRef}.
- Modals: shown/hidden by toggling `style.display` (`'flex'` or `'none'`) and setting `document.body.style.overflow`. Respect existing modal backdrop click behavior (`cerrarDetalleHotelBackdrop`).
- Date pickers: site uses Flatpickr via CDN. Guard usage with `if (typeof flatpickr !== 'undefined')` as in current code.
- External assets: many images are remote (Unsplash) and some local `images/` files — prefer external URLs only if necessary for quick prototyping.

4) Developer workflows (how to test & debug)
- No build step: open `index.html` in a browser or run a simple static server:
  - Windows (PowerShell):
    ```powershell
    cd "c:\Users\santi\OneDrive\Documentos\web viajes"
    python -m http.server 8000
    ```
  - Or use VS Code Live Server extension.
- Quick checks:
  - Open DevTools console and run `abrirDetalleHotel(1)` or `buscarHoteles()` to exercise behavior.
  - Inspect network panel to ensure Flatpickr CDN and images load (site relies on internet connectivity).
  - Validate WhatsApp links: `enviarConsultaHotel` assembles a prefilled message and opens `https://api.whatsapp.com/send?phone=...`.

5) Integrations and external dependencies
- Flatpickr (CSS + JS) loaded from CDN in `index.html` — integrity attribute present.
- WhatsApp deep links are hard-coded (`5491151238287` and others) in HTML and `script.js` — be careful when changing phone numbers.
- External image hosts: Unsplash and assets host; offline testing may require replacing images with local files in `images/`.

6) Safe change guidance
- When modifying UI IDs/classes, update `script.js` selectors and tests that call those functions.
- Preserve `hotelesData` shape; if you move data to JSON, update `buscarHoteles`/`generarFichaHotel` accordingly.
- Keep `style.css?v=2.0` cache-bust query in `index.html` when bumping CSS versions.

7) Small agent tasks examples
- Add a hotel: append an object to `hotelesData` following existing structure and update `fechaRef` format.
- Replace Flatpickr: update CDN link in `index.html` and check for `flatpickr` guards in `script.js`.
- Extract data to JSON: create `data/hoteles.json`, fetch it on load, and fallback to existing `hotelesData` if fetch fails.

If anything above is unclear or you want additional examples (e.g., example patch to extract `hotelesData` to JSON), tell me which section to expand and I will iterate.
