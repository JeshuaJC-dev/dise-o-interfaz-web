# YE_ARCHIVE — Projecte RA2: Del disseny a la interfície

**Autor:** Jeshua Jamanca Coronel (`JeshuaJC-dev`)  
**Assignatura:** 0615 Disseny d'Interfícies Web — 2n DAW (26/27)  
**Web publicada (GitHub Pages):** [https://jeshuajc-dev.github.io/dise-o-interfaz-web/](https://jeshuajc-dev.github.io/dise-o-interfaz-web/)  
**Disseny a Figma (Desktop + Mòbil 390 px + Estats de components):** [DAW_JeshuaJamancaCoronel](https://www.figma.com/design/VEAhBQfUi8uLinUOdF8d7z/DAW_JeshuaJamancaCoronel?node-id=0-1)  
**Exportació original del MCP (sense modificar):** [`mcp-export/`](./mcp-export/)

### Com executar el projecte en local
Aquest lloc és **100 % estàtic** (HTML, CSS i JS mínim, sense processos de build):
```bash
# Opció 1: servidor local amb Python
python -m http.server 8000
# Obre http://localhost:8000/index.html al navegador
```
També es pot obrir amb l'extensió **Live Server** de VS Code fent clic dret a `index.html`.

---

## 1. Usuari i context

**YE_ARCHIVE** és un arxiu editorial independent adreçat a fans de la música, el disseny i la moda urbana que busquen consultar la discografia seleccionada de Ye, revisar les dates europees de la gira d'estadis 2026 i reservar peces d'edició limitada.

L'objectiu del RA2 és passar del prototip creat a Figma durant el RA1 (rol de dissenyador UI) a una interfície web real, responsive des de **360 px** fins a pantalles grans, 100 % operable amb teclat i mantenible mitjançant tokens de disseny (rol de desenvolupador front-end).

---

## 2. Informe de revisió crítica del codi generat pel Figma MCP

A partir de l'exportació original conservada intacta al primer commit dins [`mcp-export/`](./mcp-export/) (`musica.jsx`, `giras.jsx`, `tienda.jsx`), s'ha fet una auditoria completa i s'ha reescrit el codi des de zero. A continuació es detallen **8 problemes concrets** detectats i com s'han resolt:

| # | Què va generar el MCP (ubicació exacta) | Quin problema tenia | Com ho he corregit | Per què (impacte en usuari i mantenibilitat) |
|---|---|---|---|---|
| **1** | **Codi React/JSX amb `<div>` genèrics per a tota l'estructura** (`mcp-export/musica.jsx` L10–317, `giras.jsx` L9–303, `tienda.jsx` L12–272). | Sense cap etiqueta semàntica (`<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, `<footer>`, `<button>`, `<a>`, `<form>`). Fins i tot els botons i inputs eren `<div>` amb `<p>` dins. | Reescrit a HTML5 semàntic en [`index.html`](./index.html), [`giras.html`](./giras.html) i [`tienda.html`](./tienda.html), amb un únic `<h1>` per pàgina, jerarquia `h1 → h2 → h3` sense salts, `<time>` per a dates i `<form>` reals amb `<label>`. | Els lectors de pantalla i la navegació amb `Tab` no podien interactuar amb enllaços, botons ni formularis; amb HTML semàntic la web és navegable només amb teclat i indexable. |
| **2** | **Valors decimals arbitraris en tipografia, vores i espaiats** (`musica.jsx` L11 `border-b-[0.8px]`, L17 `text-[29.333px]`, L42 `px-[12.8px] py-[4.8px]`, L52 `pt-[7.01px] pb-[15.99px]`). | Mides heretades de l'escala del canvas sense cap sistema; impossible de mantenir i provoca salts visuals entre pàgines. | Normalitzat tot a una escala tipogràfica coherent (`--text-xs` a `--text-display`) i una escala d'espaiat base 4/8 px (`--space-1` a `--space-12`) a [`css/tokens.css`](./css/tokens.css). | Garanteix ritme vertical consistent a les 3 pàgines i permet ajustar el sistema sencer tocant un sol fitxer de tokens. |
| **3** | **Amplades mínimes fixes i `whitespace-nowrap` que trenquen el mòbil** (`giras.jsx` L126 `min-w-[1100px]`, `tienda.jsx` L83 `min-w-[340px]`, `musica.jsx` L53 `whitespace-nowrap` en paràgrafs). | A 360 px provocava **scroll horitzontal massiu** (més de 1100 px a Gires) i tallava textos fora de la pantalla. | Eliminades totes les amplades fixes del MCP. Substituït per `overflow-x: clip`, galeria `repeat(auto-fit, minmax(min(100%, 280px), 1fr))` i graelles 2D mobile-first a [`css/styles.css`](./css/styles.css). | S'assegura **0 scroll horitzontal a 360 px** a les 3 pàgines i una lectura còmoda en qualsevol dispositiu. |
| **4** | **URLs temporals d'imatges de Figma i `alt=""` en totes les fotos** (`musica.jsx` L1–6 `https://www.figma.com/api/mcp/asset/...`, L82 `alt=""`, `tienda.jsx` L86 `alt=""`). | Els enllaços del MCP caduquen al cap de 7 dies (les imatges deixarien de carregar a GitHub Pages) i totes les fotografies de producte/àlbum tenien `alt=""`. | Descarregats els 12 assets locals dins [`img/`](./img/) amb noms descriptius en minúscules; afegits `alt` descriptius a les imatges de contingut i `alt=""` + `aria-hidden="true"` només a icones decoratives. | Evita imatges trencades en producció i ofereix context real a usuaris amb lector de pantalla. |
| **5** | **Colors hexadecimals hardcodejats repetits i contrast insuficient** (`musica.jsx` L11 `bg-[#070707] border-[#2a2a2a]`, L64 `text-[#888]`, `giras.jsx` L220 `text-[#555]`). | Colors repetits arreu fora de variables, i textos grisos (`#888`, `#555`) amb contrast just o insuficient en mides petites. | Centralitzats tots els colors per rol a [`css/tokens.css`](./css/tokens.css) (`--color-fons`, `--color-superficie`, `--color-primari`, etc.) i ajustat `--color-text-suau` a `#999999` i `--color-error` a `#ff5c5c`. | Zero colors fora de tokens (requisit mínim) i compliment de contrast **WCAG AA** en tots els textos. |
| **6** | **Estils inline generats pel MCP** (`musica.jsx` L17, `giras.jsx` L17, `tienda.jsx` L20: `style={{ fontVariationSettings: '"wdth" 100' }}`). | Incompleix el requisit mínim d'evitar estils inline i embruta el marcatge. | Eliminats tots els atributs `style` del codi HTML i gestionada la font `Archivo` des de Google Fonts + `css/tokens.css`. | Codi HTML net, separació estricta entre estructura i presentació. |
| **7** | **Formularis falsos sense camps `<input>`, `<label>` ni validació** (`musica.jsx` L291–304, `tienda.jsx` L201–235). | Els camps de formulari eren simples caixes `<div>` amb text estàtic; no es podia escriure, enviar ni rebre feedback d'error. | Implementats `<form>` reals amb `<label for="...">`, atributs `required`/`type="email"`/`autocomplete`, i validació accessible a [`js/main.js`](./js/main.js) (`aria-invalid`, `role="alert"`, icona `⚠` + missatge). | Els usuaris poden completar i enviar els formularis tant amb ratolí com només amb teclat, amb errors clars que no depenen només del color. |
| **8** | **Absència total d'estats interactius i menú mòbil** (`giras.jsx` L22–39, `tienda.jsx` L224–231). | Cap `:hover`, `:focus-visible`, `:active`, `:disabled` ni menú desplegable per a pantalles petites. | Dissenyats els 4 conjunts de variants a Figma (`Estados de componentes — RA2`) i programats a [`css/styles.css`](./css/styles.css) + botó hamburguesa accessible a [`js/main.js`](./js/main.js) amb tancament per tecla `Escape`. | Interfície responsive usable amb una sola mà en mòbil i amb feedback clar en cada interacció. |

---

## 3. Sistema de disseny (`css/tokens.css`)

Tots els valors visuals es defineixen mitjançant custom properties a [`css/tokens.css`](./css/tokens.css) anomenades per **rol** (mai per nom de color).

### Colors i verificació de contrast

| Token CSS | Valor | Rol | Variable Figma | Contrast verificat |
|---|---|---|---|---|
| `--color-fons` | `#070707` | Fons principal del lloc | `bg-main` | Base |
| `--color-superficie` | `#121212` | Fons de targetes i panells | `bg-card` | Base targetes |
| `--color-primari` | `#d92323` | Acció principal, indicador actiu i badges | `accent-red` | **4.6:1** amb `#ffffff` (AA normal/gran) |
| `--color-text` | `#ffffff` | Text principal i títols | `text-primary` | **20.1:1** sobre `#070707` (AAA) |
| `--color-text-secundari` | `#b8b8b8` | Descripcions d'hero | — | **10.1:1** sobre `#070707` (AAA) |
| `--color-text-suau` | `#999999` | Metadades, peu i etiquetes | `text-muted` *(millorat des de `#888`)* | **6.9:1** sobre `#070707` / **6.3:1** sobre `#121212` (AA/AAA) |
| `--color-vora` | `#2a2a2a` | Divisors i vores de targetes/inputs | — | Separació subtil coherent amb l'estètica fosca |
| `--color-error` | `#ff5c5c` | Missatges i vora d'error en formularis | — | **6.2:1** sobre `#121212` (AA) |
| `--color-focus` | `#ffffff` | Anell de focus `:focus-visible` | — | **20.1:1** sobre `#070707` (AAA) |

### Tipografia i espaiat
* **Famílies:** `--font-display` (`Anton`), `--font-marca` (`Archivo`), `--font-cos` (`Inter`).
* **Escala tipogràfica:** `--text-xs` (12 px), `--text-sm` (14 px), `--text-base` (16 px), `--text-lg` (18 px), `--text-xl` (24 px), `--text-2xl` (32 px), `--text-3xl` (48 px), `--text-display` (`clamp(3rem, 7vw, 6.5rem)`).
* **Escala d'espaiat (base 4/8 px):** `--space-1` (4 px) fins a `--space-12` (96 px). Cap número solt en `margin`, `padding` ni `gap`.

---

## 4. Arquitectura HTML i CSS (i ús de Tailwind)

```text
ra2-jeshua-jamanca/
├── index.html              # Pàgina principal (Música i Discografia)
├── giras.html              # Pàgina de Giras en directo 2026
├── tienda.html             # Pàgina de Tienda oficial i reserves
├── css/
│   ├── tokens.css          # Només custom properties (:root)
│   └── styles.css          # Layout mobile-first, Grid, Flexbox, estats i animacions
├── js/
│   ├── tailwind-config.js  # Tematització de Tailwind apuntant als tokens CSS
│   └── main.js             # Menú mòbil accessible + validació de formularis
├── img/                    # 12 assets locals (PNG i SVG)
├── mcp-export/             # Exportació original del Figma MCP (intacta al 1r commit)
├── docs/captures/          # Captures comparatives Figma vs. navegador
└── README.md               # Memòria de disseny
```

### Ús justificat i mínim de Tailwind (en lloc de Bootstrap)
Amb l'autorització del professor per fer servir **Tailwind** en comptes de Bootstrap, s'ha enllaçat via CDN i s'ha tematitzat a [`js/tailwind-config.js`](./js/tailwind-config.js) amb dues mesures clau:
1. **`corePlugins: { preflight: false }`**: evita que Tailwind sobreescrigui el reset ni les regles de [`css/styles.css`](./css/styles.css).
2. **`theme.colors` substituït íntegrament pels nostres tokens** (`bg-fons`, `bg-superficie`, `border-vora`, `text-text`, etc.): fa tècnicament impossible que es coli cap color per defecte de Tailwind fora del sistema de disseny.
3. **Àmbit acotat:** Tailwind s'utilitza només per a l'estructura interna i estilitzat dels **formularis** (`index.html` i `tienda.html`). Tot el layout principal, la navegació, les graelles 2D, les targetes i les animacions estan escrits en CSS propi.

---

## 5. Decisions de layout (Grid i Flexbox)

* **CSS Grid 2D amb `grid-template-areas`** per a l'estructura de seccions reals:
  * `.hero-grid` (`index.html`): separa `copy`, `stats` i `avatar` en dues columnes asimètriques a escriptori.
  * `.tour-hero-grid` (`giras.html`): organitza `meta`, `copy`, `media` i `stats`.
  * `.tour-row` (`giras.html`): defineix les 4 àrees `date`, `city`, `venue` i `action`.
  * `.preorder-panel` (`tienda.html`): separa `intro` i `form` en 2 columnes.
* **Galeria responsive automàtica:** `.card-grid` usa `grid-template-columns: repeat(auto-fit, minmax(min(100%, 280px), 1fr))` tant a *Discografia Seleccionada* com a *La Colección*.
* **Flexbox per a components:** navbar (`.header-inner`, `.brand`, `.nav-list`), botons amb icona (`.btn`), metadades de targetes (`.album-meta`, `.product-footer`) i peu de pàgina (`.footer-top`, `.footer-bottom`).

---

## 6. Decisions responsive (Mobile-first)

El CSS parteix de pantalles de **360 px / 390 px** i escala amb **2 breakpoints justificats pel contingut**:
1. **`@media (min-width: 768px)` (Tablet):** apareix prou amplada per mostrar els 3 enllaços de la navbar en horitzontal sense menú desplegable, alinear les files d'esdeveniments i desplegar els dos inputs del formulari de reserves en dues columnes.
2. **`@media (min-width: 1024px)` (Escriptori):** s'activen les graelles 2D completes (`grid-template-areas`), la capçalera de 4 columnes de la taula de gires, l'etiqueta lateral de marca a la navbar i els marges amplis de 80 px (`--space-11`).

### Reorganització real de `grid-template-areas` en mòbil (no apilat pla)
* **Hero Música (`.hero-grid`):** en mòbil l'àrea `avatar` puja a dalt com a punt focal visual compacte (`220×220px`), seguida de `copy` i `stats`; en escriptori passa a la dreta ocupant dues files (`"copy avatar" / "stats avatar"`).
* **Hero Gires (`.tour-hero-grid`):** en mòbil la fotografia de l'estadi (`media`) es prioritza abans del text per context immediat (`"meta" / "media" / "copy" / "stats"`).
* **Files de Gires (`.tour-row`):** en mòbil es manté una composició 2D (`"date city" / "venue venue" / "action action"`) que agrupa dia i ciutat en una primera línia fàcil d'escanejar, en lloc d'apilar 4 blocs en una columna interminable.

### Captures comparatives (Figma vs. Navegador)

| Disseny a Figma (Desktop — Música) | Implementació al navegador (Desktop — Música) |
|---|---|
| ![Figma Música Desktop](./docs/captures/figma-musica-desktop.png) | ![Web Música Desktop](./docs/captures/web-musica-desktop.png) |

| Disseny a Figma (Mòbil 390 px) | Prova en mòbil real (Música — iOS Safari) |
|---|---|
| ![Figma Música Mòbil](./docs/captures/figma-musica-mobile.png) | ![Web Música Mòbil Real](./docs/captures/web-musica-mobile.jpg) |

| Menú mòbil desplegat (mòbil real) | Giras 2026 i Formulari de reserves (mòbil real) |
|---|---|
| ![Menú mòbil desplegat](./docs/captures/web-menu-mobile.jpg) | ![Giras mòbil real](./docs/captures/web-giras-mobile.jpg) |

| Tienda oficial (mòbil real) | Formulari de reserves (mòbil real) |
|---|---|
| ![Tienda mòbil real](./docs/captures/web-tienda-mobile.jpg) | ![Formulari mòbil real](./docs/captures/web-formulario-mobile.jpg) |

---

## 7. Estats, interacció i moviment

S'han dissenyat a Figma els **4 Component Sets amb variants** (`Button`, `NavLink`, `Card` i `FormField` amb `Default`, `Hover`, `Focus`, `Active`, `Disabled` i `Error`) i s'han traslladat a [`css/styles.css`](./css/styles.css):

![Tablero d'estats de components a Figma](./docs/captures/figma-estados.png)

* **Transicions amb propòsit (150–300 ms):** canvis de color, elevació subtil de targetes (`translateY(-4px)`), zoom lleu d'imatges (`scale(1.03)`) i desplegament del menú mòbil animat amb `grid-template-rows`.
* **Entrada escalonada (`@keyframes cardFadeIn`):** les targetes i files de concerts apareixen amb un retard progressiu (`80 ms`, `160 ms`, `240 ms`).
* **`@media (prefers-reduced-motion: reduce)`:** desactiva les animacions i el desplaçament suau per a usuaris amb sensibilitat al moviment.

---

## 8. Accessibilitat

* **100 % operable amb teclat:** enllaç `Saltar al contenido principal` (`.skip-link`), ordre lògic de `Tab`, `:focus-visible` blanc d'alt contrast (2 px + `outline-offset: 3px`), menú mòbil que es tanca amb `Escape` retornant el focus al botó.
* **Objectius tàctils:** tots els botons, enllaços de navegació, icones i enllaços legals tenen `min-height: 44px` (`--touch-target`).
* **Formularis accessibles:** `<label>` associats per `for`/`id`, `aria-invalid="true"`, `aria-describedby` enllaçat a missatges `role="alert"` amb icona `⚠` (no depèn només del color) i confirmació d'enviament en `role="status" aria-live="polite"`.

---

## 9. Canvis justificats respecte al Figma original

1. **Unificació de navbar i footer a `index.html`:** al Figma d'RA1, `CAPA 2` (Música) tenia una amplada de `1520.8 px` i una barra de navegació i peu diferents respecte a *Giras* i *Tienda* (`1440 px`). En el codi s'ha unificat la `Sticky navigation` (amb indicador vermell actiu i marca coherent) i l'`Archive footer` a les 3 pàgines per complir el criteri de coherència visual.
2. **Millora de contrast del text suau (`#888888` → `#999999`):** s'ha aclarit lleugerament el gris secundari per superar WCAG AA en textos de 12 px sobre `#121212` sense alterar l'estètica monocroma.
3. **Normalització d'escales:** s'han arrodonit mides decimals heretades del prototip (`14.4px`, `19.2px`, `29.333px`, `0.8px`) a una escala neta de múltiples de 4/8 px.

---

## 10. Autocrítica (3 millores tècniques concretes)

1. **Componentització sense duplicació HTML:** actualment el `<header>` i el `<footer>` estan repetits als 3 fitxers HTML (perquè el projecte és estàtic sense build). En un entorn de producció amb generador estàtic (com Astro o Eleventy) o Web Components lleugers, s'evitaria duplicar aquest marcatge i reduir risc d'incoherències.
2. **Optimització d'imatges modernes (`WebP`/`AVIF` + `srcset`):** els assets de [`img/`](./img/) estan en PNG (entre 70 KB i 180 KB). Convertir-los a WebP amb mides `srcset` reduiria el pes de la càrrega inicial en xarxes mòbils i milloraria el LCP.
3. **Focus trap complet al menú mòbil:** encara que el menú mòbil gestiona `aria-expanded`, `Escape` i retorn del focus, en obrir-lo a pantalla completa seria ideal atrapar el cicle de `Tab` dins el menú mentre estigui obert i bloquejar el scroll del fons.

---

## 11. Ús d'eines d'IA

S'ha utilitzat **Figma MCP** com a punt de partida per extreure l'estructura base dins [`mcp-export/`](./mcp-export/), i un assistent d'IA (Antigravity) com a suport per auditar les mancances d'accessibilitat/responsive del codi generat, estructurar la tematització de Tailwind amb tokens CSS i validar el lloc a 360 px i escriptori. Totes les decisions d'arquitectura, tokens, breakpoints, reorganització de Grid i revisió del codi han estat verificades i provades al navegador.
