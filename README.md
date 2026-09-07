<div align="center">

**🌐 Choose Language / Selecione o Idioma / Elija el Idioma**

[![🇺🇸 English](https://img.shields.io/badge/🇺🇸%20English-Current-005CA5?style=for-the-badge)](README.md)&nbsp;&nbsp;&nbsp;[![🇧🇷 Português](https://img.shields.io/badge/🇧🇷%20Português-README__PT.md-009C3B?style=for-the-badge)](README_PT.md)&nbsp;&nbsp;&nbsp;[![🇪🇸 Español](https://img.shields.io/badge/🇪🇸%20Español-README__ES.md-C60B1E?style=for-the-badge)](README_ES.md)

</div>

---

<div align="center">

```
 █████╗  ██████╗███████╗███████╗███████╗ ██████╗ ████████╗██████╗ ██╗██████╗
██╔══██╗██╔════╝██╔════╝██╔════╝██╔════╝██╔═══██╗╚══██╔══╝██╔══██╗██║██╔══██╗
███████║██║     █████╗  ███████╗███████╗██║   ██║   ██║   ██████╔╝██║██████╔╝
██╔══██║██║     ██╔══╝  ╚════██║╚════██║██║   ██║   ██║   ██╔══██╗██║██╔═══╝
██║  ██║╚██████╗███████╗███████║███████║╚██████╔╝   ██║   ██║  ██║██║██║
╚═╝  ╚═╝ ╚═════╝╚══════╝╚══════╝╚══════╝ ╚═════╝    ╚═╝   ╚═╝  ╚═╝╚═╝╚═╝
                 A User-Centered, Accessible Tourism UX/UI Prototype
```

---

[![HTML5](https://img.shields.io/badge/HTML5-Semantic-E34F26?style=for-the-badge&logo=html5&logoColor=white)](https://developer.mozilla.org/docs/Web/HTML)
[![CSS3](https://img.shields.io/badge/CSS3-Custom%20Properties-1572B6?style=for-the-badge&logo=css3&logoColor=white)](https://developer.mozilla.org/docs/Web/CSS)
[![JavaScript](https://img.shields.io/badge/JavaScript-ES6+%20(Vanilla)-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)](https://developer.mozilla.org/docs/Web/JavaScript)
[![Mapbox GL JS](https://img.shields.io/badge/Mapbox%20GL%20JS-v2.14.1-000000?style=for-the-badge&logo=mapbox&logoColor=white)](https://docs.mapbox.com/mapbox-gl-js/)
[![No Build Step](https://img.shields.io/badge/Build%20Step-None-8B5CF6?style=for-the-badge)]()
[![Status](https://img.shields.io/badge/Status-Functional%20Prototype-10B981?style=for-the-badge)]()
[![Accessibility](https://img.shields.io/badge/Focus-WCAG%202.1-005A9C?style=for-the-badge)]()

<br/>

> **A mobile-first accessible-tourism prototype where people with disabilities plan, filter and review**
> travel destinations by physical, visual, auditory and cognitive accessibility criteria.

<br/>

![Screens](https://img.shields.io/badge/Screens-5-3DDC84?style=flat-square)
![JS Lines](https://img.shields.io/badge/JavaScript-772%20lines-F7DF1E?style=flat-square)
![CSS Lines](https://img.shields.io/badge/CSS-1199%20lines-1572B6?style=flat-square)
![Personas](https://img.shields.io/badge/UX%20Personas-3-8B5CF6?style=flat-square)
![Dependencies](https://img.shields.io/badge/Runtime%20Dependencies-1%20(Mapbox%20CDN)-FF6B35?style=flat-square)

</div>

---

## 📑 Table of Contents

<details>
<summary>▶️ <strong>Click to expand / collapse this section</strong></summary>

<table>
<tr>
<td valign="top" width="50%">

**🏗️ System**
- [Overview](#-overview)
- [System Architecture](#️-system-architecture)
- [Technology Stack](#️-technology-stack)
- [Design Patterns](#-design-patterns-applied)
- [Project Structure](#-project-structure)

**📦 Modules**
- [Navigation Router](#-navigation-router--tela-inicial--tela-comunidade--tela-perfil)
- [Home Screen — Search & Filters](#-home-screen--search--filters-tela-inicial)
- [Results Screen — Map & List](#-results-screen--map--list-toggle-tela-resultados)
- [Location Detail & Rating](#-location-detail--rating-tela-local)
- [Community Feed](#-community-feed-tela-comunidade)
- [Profile & Preferences](#-profile--preferences-tela-perfil)
- [Accessibility Assistant](#-accessibility-assistant-modal)

</td>
<td valign="top" width="50%">

**💼 Business**
- [Business Rules](#-business-rules)
- [Functional Requirements](#-functional-requirements)
- [Non-Functional Requirements](#-non-functional-requirements)

**📐 Design**
- [Data Model](#️-data-model)
- [System Flows](#-system-flows)
- [Search → Detail → Rate Flow](#search-results-detail-rate-flow)
- [Community Post Flow](#community-post-creation-flow)
- [Assistant Toggle Flow](#accessibility-assistant-toggle-flow)

**🔐 Security & Ops**
- [Security](#-security)
- [Installation & Execution](#-installation--execution)
- [Automated Tests](#-automated-tests)
- [Metrics & Monitoring](#-metrics--monitoring)
- [Known Limitations](#️-known-limitations)

</td>
</tr>
</table>

---

</details>

## 🌟 Overview

<details>
<summary>▶️ <strong>Click to expand / collapse this section</strong></summary>

**AcessoTrip** is a high-fidelity, front-end-only UX/UI prototype for accessible tourism. It targets a real, well-documented problem: people with disabilities routinely encounter "fake ramps," bathrooms wrongly labeled as adapted, screen-reader-hostile booking sites, and captionless travel content. AcessoTrip is a single-page prototype (`index.html`, `css/style.css`, `js/scripts.js`) that demonstrates how a collaborative, accessibility-first travel app could be structured, with no backend and no build tooling.

The project was built using a **User-Centered Design (DCU — Design Centrado no Usuário)** process. Before any code was written, the design team produced three personas and their user journeys (`Persona1.png`–`Persona3.png`, `Jornada1.png`–`Jornada3.png`, present at the repository root) to ground every interface decision in a real accessibility need rather than a generic one. The resulting prototype implements five simulated screens, a collaborative Mapbox map with color-coded accessibility pins, an accessible five-star rating built from radio inputs, and a floating accessibility assistant that toggles high-contrast, large-font and simplified-reading modes at runtime.

Architecturally, the whole application lives inside one IIFE in `js/scripts.js`. Screen navigation is simulated (no real routing, no page reloads) by toggling the `aria-hidden` attribute on five `<main class="screen">` elements, and a mock backend, `simularChamadaAPI()`, returns filtered results asynchronously with an artificial 1.2-second delay and a 5-second timeout guard built on `Promise.race`.

### 🎯 System Objectives

| Objective | Description |
|-----------|-------------|
| ♿ **Accessibility-First Filtering** | Let users filter locations by physical, visual, auditory and cognitive accessibility ratings |
| 🌈 **Inclusion Filtering** | Layer social/dietary filters (vegan, gluten-free, LGBTQ+ friendly) on top of accessibility filters |
| 🗺️ **Collaborative Map** | Show accessibility-rated locations as color-coded pins (green/yellow/red) on a Mapbox map |
| ⭐ **Trustworthy, Accessible Reviews** | Collect star ratings via a keyboard- and screen-reader-accessible radio-based widget |
| 🤝 **Community Trust Network** | Let users publish and like community posts describing real accessibility experiences |
| 🛠️ **Runtime Accessibility Assistant** | Offer on-demand high-contrast, large-font and simplified-reading modes via a floating action button |
| 📱 **Responsive Hybrid Layout** | Present a single mobile "app card" that reflows into a side-by-side desktop layout at 1024px |
| 🧪 **Resilient Mock Data Layer** | Simulate an async API with realistic latency and a hard timeout, so the UI never hangs |

---

</details>

## 🏗️ System Architecture

<details>
<summary>▶️ <strong>Click to expand / collapse this section</strong></summary>

### Module Diagram

```mermaid
flowchart TB
    subgraph UI["📱  INTERFACE LAYER"]
        direction LR
        HTML["🪟 index.html\n─────────────\n.app-container\nmain-nav (3 buttons)\n5x main.screen\nmodal-assistente"]
        CSS["🎨 css/style.css\n─────────────\n:root custom properties\nmobile-first layout\nhigh-contrast/large-font/\nreading-mode overrides"]
    end

    subgraph CORE["🏛️  APPLICATION IIFE  (js/scripts.js)"]
        ROUTER["🧭 showScreen()\n─────────────────────\nToggles aria-hidden\nUpdates document.title\nMoves focus to h1/h2"]
        STATE["📦 In-memory state\n─────────────\nfiltrosAtuais\npreferenciasUsuario\ngamificationStats\ncurrentLocalRating"]
        API["🔌 simularChamadaAPI()\n────────────\nPromise.race\n1.2s mock delay\n5s timeout guard"]
        RENDER["🖼️ renderizar*()\n────────────\nrenderizarLista\nrenderizarMapa\nrenderizarDetalheLocal\nrenderizarComunidade"]
    end

    subgraph DATA["🗄️  MOCK DATA  (in-file)"]
        LOCAIS[("dbLocais[]\n3 sample locations\nratings by disability type")]
        POSTS[("dbPosts[]\n4 seed community posts")]
        LS[("localStorage\nacessoTripPreferencias\nacessoTripGamification")]
    end

    subgraph EXT["🌐  EXTERNAL"]
        MAPBOX["🗺️ Mapbox GL JS v2.14.1\n─────────────\nCDN script + stylesheet\nHardcoded demo token"]
    end

    HTML -->|"event listeners"| ROUTER
    CSS -.->|"class toggles"| HTML
    ROUTER --> STATE
    STATE --> API
    API --> LOCAIS
    API --> RENDER
    RENDER --> HTML
    RENDER -->|"new mapboxgl.Map"| MAPBOX
    STATE --> LS
    POSTS --> RENDER

    style UI fill:#1e3a5f,color:#fff,stroke:#4a90d9
    style CORE fill:#1a3a1a,color:#fff,stroke:#4caf50
    style DATA fill:#3a1a1a,color:#fff,stroke:#e57373
    style EXT fill:#3a2a1a,color:#fff,stroke:#ffb74d
```

### Architecture Layers

```mermaid
flowchart LR
    subgraph L1["📱 Structure"]
        A1["index.html\n5 screens + nav + modal"]
    end
    subgraph L2["🎨 Theming"]
        B1["style.css\nCSS vars + media queries"]
    end
    subgraph L3["🧭 SPA Router + Mock API"]
        C1["scripts.js\nshowScreen + simularChamadaAPI"]
    end
    subgraph L4["🗺️ Map Integration"]
        D1["Mapbox GL JS\nMarkers + Popups"]
    end

    L1 --> L2 --> L3 --> L4

    style L1 fill:#1565C0,color:#fff
    style L2 fill:#2E7D32,color:#fff
    style L3 fill:#6A1B9A,color:#fff
    style L4 fill:#BF360C,color:#fff
```

---

</details>

## 🛠️ Technology Stack

<details>
<summary>▶️ <strong>Click to expand / collapse this section</strong></summary>

<table>
<thead>
<tr>
<th>Layer</th>
<th>Technology</th>
<th>Version</th>
<th>Purpose</th>
</tr>
</thead>
<tbody>
<tr>
<td rowspan="2"><strong>🧱 Structure</strong></td>
<td>HTML5</td>
<td>Living Standard</td>
<td>Semantic markup: <code>&lt;main&gt;</code>, <code>&lt;nav&gt;</code>, <code>&lt;section&gt;</code>, <code>&lt;fieldset&gt;</code>, ARIA roles</td>
</tr>
<tr>
<td>index.html</td>
<td>246 lines</td>
<td>Single-file shell hosting all 5 simulated screens</td>
</tr>
<tr>
<td rowspan="3"><strong>🎨 Presentation</strong></td>
<td>CSS3 (vanilla)</td>
<td>—</td>
<td>Mobile-first layout, no preprocessor, no framework</td>
</tr>
<tr>
<td>CSS Custom Properties</td>
<td><code>:root</code></td>
<td>Theming tokens: <code>--cor-primaria</code>, <code>--cor-sucesso</code>, <code>--cor-alerta</code>, <code>--cor-erro</code>, <code>--cor-inclusao</code></td>
</tr>
<tr>
<td>css/style.css</td>
<td>1199 lines</td>
<td>Includes <code>@media (min-width: 768px)</code> and <code>@media (min-width: 1024px)</code> breakpoints, plus <code>.high-contrast</code> / <code>.large-font</code> / <code>.reading-mode</code> overrides</td>
</tr>
<tr>
<td rowspan="3"><strong>🧠 Logic</strong></td>
<td>JavaScript (ES6+, vanilla)</td>
<td>—</td>
<td>No transpiler, no bundler, no framework</td>
</tr>
<tr>
<td>js/scripts.js</td>
<td>772 lines</td>
<td>Single IIFE: SPA router, mock API, DOM rendering, event wiring</td>
</tr>
<tr>
<td>Web Storage API</td>
<td>—</td>
<td><code>localStorage</code> keys <code>acessoTripPreferencias</code> and <code>acessoTripGamification</code></td>
</tr>
<tr>
<td rowspan="2"><strong>🗺️ Mapping</strong></td>
<td>Mapbox GL JS</td>
<td>v2.14.1</td>
<td>Interactive map, custom marker elements, popups — loaded via CDN `&lt;script&gt;`/`&lt;link&gt;` in <code>index.html</code></td>
</tr>
<tr>
<td>Mapbox access token</td>
<td>—</td>
<td>Hardcoded public demo token in <code>scripts.js</code> (<code>mapboxgl.accessToken = 'pk.eyJ1...'</code>) — see Security section</td>
</tr>
<tr>
<td><strong>📦 Build tooling</strong></td>
<td>None</td>
<td>—</td>
<td>No <code>package.json</code>, no bundler, no transpilation step; the app runs by opening <code>index.html</code> directly</td>
</tr>
</tbody>
</table>

---

</details>

## 🎨 Design Patterns Applied

<details>
<summary>▶️ <strong>Click to expand / collapse this section</strong></summary>

| Pattern | Where | Rationale |
|---------|-------|-----------|
| 🧳 **Module / IIFE Encapsulation** | The entire file `js/scripts.js` is wrapped in `(() => { 'use strict'; ... })();` | Keeps every variable and function out of the global scope; no leaked globals |
| 🧭 **SPA-via-`aria-hidden` Routing** | `showScreen(screenId, title)` | Simulates page navigation without reloads by toggling `aria-hidden` on `.screen` elements, which both hides content visually (via CSS) and semantically from assistive tech |
| 🚦 **Race-Guarded Async Call** | `simularChamadaAPI()` using `Promise.race([fetchPromise, timeoutPromise])` | Guarantees the caller never waits indefinitely; a 5s `timeoutPromise` always wins if `fetchPromise` stalls |
| 🛡️ **Try/Catch/Finally Loader Guard** | `abrirResultados()`, `abrirComunidade()` | `finally { hideLoader(...) }` ensures the loading spinner is dismissed even when the mock API rejects |
| ⭐ **Accessible Radio-Based Rating** | `#star-rating-input` `<fieldset>` + hidden radios + styled `<label>` | Star selection works with keyboard and screen readers, unlike click-driven `<div>`/`<span>` star widgets |
| 🗂️ **Declarative Mock Data Store** | `dbLocais[]`, `dbPosts[]` (module-scoped `let`/`const`) | Acts as an in-memory "database" that `simularChamadaAPI()` filters and mutates, standing in for a real backend |
| 🎚️ **State-Driven CSS Class Toggling** | `body.classList.toggle('high-contrast'|'large-font'|'reading-mode', checked)` | Accessibility Assistant toggles apply a body-level class; all overrides live in `style.css`, no inline styles |
| 🧩 **Tab Panel Pattern** | `.accessibility-tabs` + `.tab-content` on `tela-local` | A single `role="tabpanel"` per disability category (física/auditiva/visual/cognitiva), one visible at a time |
| 🔁 **Delegated Card List Rendering** | `renderizarLista()`, `renderizarComunidade()` | Rebuilds a container's `innerHTML`/children from the current data array on every state change, rather than patching individual DOM nodes |
| 💾 **Persisted View-State via Web Storage** | `salvarPreferencias()`, `carregarPreferencias()`, `salvarGamification()` | User preferences (last map/list view, accessibility toggles, priorities) and gamification counters survive page reloads via `localStorage` |

---

</details>

## 📁 Project Structure

<details>
<summary>▶️ <strong>Click to expand / collapse this section</strong></summary>

```
projeto_ux_ui/
│
├── 📄 index.html                # 🏠 Single-file shell — nav, 5 screens, FAB, assistant modal (246 lines)
│
├── 📂 css/
│   └── 📄 style.css             # 🎨 All styling — :root tokens, layout, breakpoints, a11y overrides (1199 lines)
│
├── 📂 js/
│   └── 📄 scripts.js            # 🧠 Entire application logic in one IIFE — router, mock API, rendering (772 lines)
│
├── 🖼️ Persona1.png              # 👩‍🦽 UX research: Mariana (wheelchair user) persona
├── 🖼️ Persona2.png              # 👨‍🦯 UX research: Eduardo (visually impaired) persona
├── 🖼️ Persona3.png              # 👩‍🦻 UX research: Ana Luiza (hearing impaired) persona
├── 🖼️ Jornada1.png              # 🗺️ UX research: Mariana's user journey map
├── 🖼️ Jornada2.png              # 🗺️ UX research: Eduardo's user journey map
├── 🖼️ Jornada3.png              # 🗺️ UX research: Ana Luiza's user journey map
│
├── 📂 root/
│   └── 📄 README.md             # ⚠️ Legacy/stray duplicate draft — not part of the served app, left untouched
│
├── 📄 .gitignore                # Git ignore rules
│
├── 📄 README.md                 # 🇺🇸 English (primary)
├── 📄 README_PT.md              # 🇧🇷 Português
└── 📄 README_ES.md              # 🇪🇸 Español
```

> [!NOTE]
> There is no `package.json`, no `node_modules/`, no bundler config and no test-runner config anywhere in the repository. The only external runtime dependency is the Mapbox GL JS CDN bundle referenced directly from `index.html`.

---

</details>

## 📦 System Modules

<details>
<summary>▶️ <strong>Click to expand / collapse this section</strong></summary>

### 🧭 Navigation Router — `tela-inicial` / `tela-comunidade` / `tela-perfil`

The bottom `<nav class="main-nav">` holds three buttons (`data-target="tela-inicial|tela-comunidade|tela-perfil"`). Their shared handler routes through `showScreen()`, with `tela-comunidade` and `tela-perfil` first passing through their own async loaders.

| Responsibility | Implementation |
|-----------------|----------------|
| Screen visibility | `showScreen(screenId, title)` sets `aria-hidden="true"` on all `.screen` nodes, then `"false"` on the target |
| Focus management | Moves focus to the target screen's first `h1`/`h2` via `tabindex="-1"` + `.focus()` |
| Title sync | Updates `document.title` to `AcessoTrip - ${title}` |
| Active nav highlight | Toggles `.active` on the matching `.nav-btn` via `dataset.target` comparison |
| Back-button routing | `.back-btn` elements route via `data-target`; `tela-resultados` uses `retornarParaResultados()` to redraw instead of re-fetching |

---

### 🏠 Home Screen — Search & Filters (`tela-inicial`)

The landing screen combines free-text search, a simulated voice search, four accessibility filters and three inclusion filters.

| Element | Selector | Behavior |
|---------|----------|----------|
| Search input | `#search-bar` | `keyup` on `Enter` triggers `abrirResultados()` |
| Search button | `#search-btn` | Click triggers `abrirResultados()` |
| Voice search | `#speech-btn` | Simulated: shows an `alert`, waits 1s, injects `"hotel acessível em gramado"` into the search bar, then calls `abrirResultados()` |
| Accessibility filters | `.filter-btn[data-filter]` | Single-select toggle among `fisica`/`visual`/`auditiva`/`cognitiva`; sets `filtrosAtuais.deficiencia` and clears category/term/other filters |
| Inclusion filters | `.filter-btn-other[data-filter]` | Multi-select toggle among `vegano`/`glutenFree`/`lgbtFriendly`; pushed into `filtrosAtuais.outras[]` |
| Category shortcuts | `.category-btn[data-categoria]` | `hotel`/`restaurante`/`transporte`/`turismo`; resets all other filters and sets `filtrosAtuais.categoria` |

---

### 🗺️ Results Screen — Map & List Toggle (`tela-resultados`)

Renders the output of `simularChamadaAPI()` two ways simultaneously prepared, one visible at a time on mobile.

| Element | Function | Behavior |
|---------|----------|----------|
| `#btn-mapa` / `#btn-lista` | `alternarView(view)` | On viewports < 1024px, shows exactly one of `#map-view` / `#list-view`; on ≥ 1024px both are shown side by side and the toggle becomes a no-op view-state save |
| `#mapbox-map` | `renderizarMapa(locais)` | Lazily creates one `mapboxgl.Map` instance, clears/rebuilds `Marker`s per result, colors each pin via `var(--cor-sucesso|alerta|erro)` mapped from `local.pin`, and calls `map.fitBounds()` |
| `#list-view-container` | `renderizarLista(locais)` | Builds `<li role="button" tabindex="0">` cards with average star rating, truncated physical-accessibility summary, and a category tag; supports `Enter`-key activation |
| `#resultados-loading` | `showLoader`/`hideLoader` | `aria-live="polite"` spinner shown for the ~1.2s mock latency |

---

### 📍 Location Detail & Rating (`tela-local`)

Shows one `dbLocais` entry in full: photo gallery, aggregate rating, inclusion tags, four accessibility tabs, a "confirm accessibility" counter, and the review form.

| Element | Function | Behavior |
|---------|----------|----------|
| `.accessibility-tabs` / `.tab-content` | Inline tab click handlers | Only one of `tab-fisica`/`tab-auditiva`/`tab-visual`/`tab-cognitiva` is unhidden at a time |
| `#confirm-access-btn` | Inline click handler | Increments `local.verificacoes`, disables itself, and updates its own label to `✅ Confirmado! (N confirmações)` |
| `#star-rating-input` (5 radios) | `resetStarRating()`, `change` listener | Accessible star widget; `currentLocalRating` tracks the checked radio's `value` |
| `#submit-avaliacao-btn` | Inline click handler | Validates rating > 0 and non-empty text, pushes `{ nota, texto }` into `local.avaliacoes[]`, increments `gamificationStats.avaliacoes`, persists via `salvarGamification()`, and re-renders the screen |
| `renderizarDetalheLocal(id)` | — | Rebuilds the entire detail screen from `dbLocais.find(l => l.id === id)`, including community-submitted photos for the física tab |

---

### 💬 Community Feed (`tela-comunidade`)

A social feed backed by the in-memory `dbPosts[]` array, loaded through a simulated 500ms delay (`fakeDelay`).

| Element | Function | Behavior |
|---------|----------|----------|
| `#btn-novo-post` / `#form-novo-post` | Inline click handler | Toggles the post-composer form's visibility and `aria-expanded` |
| Post submission | `formNovoPost` `submit` listener | Prevents default, validates non-empty text, `unshift()`s a new post object (`id: post${Date.now()}`, author `@Você (Colaborador)`, timestamp `Agora mesmo`) onto `dbPosts`, then re-renders and resets the form |
| `.like-btn` | `handleLikePost(e)` | Toggles `post.liked` and increments/decrements `post.likes`, updating the button's `.liked` class and visible count |
| `renderizarComunidade()` | — | Sorts posts (recency-biased by checking for `'Agora'` in `data`) and rebuilds `#community-feed` |

---

### 👤 Profile & Preferences (`tela-perfil`)

Displays accessibility priority toggles, a static list of saved routes, and gamification counters.

| Element | Function | Behavior |
|---------|----------|----------|
| `.profile-settings .toggle-switch` | `change` listener per toggle | Persists `preferenciasUsuario[dataset.pref]` via `salvarPreferencias()` for `fisica`/`visual`/`auditiva`/`cognitiva` |
| `#saved-routes-list` | Static markup | Two hardcoded sample routes ("Fim de Semana em Gramado", "Museus do Rio de Janeiro") — not dynamically generated |
| `#conquista-avaliacoes` / `#conquista-roteiros` | `renderizarPerfil()` | Reads `gamificationStats.avaliacoes` / `.roteiros` from in-memory state (loaded from `localStorage` at boot) |

---

### 🛠️ Accessibility Assistant (Modal)

A floating action button (`#fab-assistente`) opens a modal (`#modal-assistente`, `role="dialog"`, `aria-modal="true"`) with four toggles.

| Toggle | Effect | Persisted? |
|--------|--------|------------|
| `#toggle-contraste` | Adds/removes `body.high-contrast` (overrides colors, borders and focus states across nav, cards, forms) | Yes — `preferenciasUsuario.altoContraste` |
| `#toggle-fonte` | Adds/removes `body.large-font` (scales headings, filter buttons and nav labels) | Yes — `preferenciasUsuario.fonteGrande` |
| `#toggle-leitura` | Adds/removes `body.reading-mode` (simplifies spacing/typography on feed posts, list items and profile sections) | Yes — `preferenciasUsuario.modoLeitura` |
| `#toggle-voz` | Shows an `alert()` confirming the state change | No — purely simulated, no persisted state or behavioral effect |
| `#close-modal` / backdrop click | Sets `aria-hidden="true"` on the modal | — |

---

</details>

## 💼 Business Rules

<details>
<summary>▶️ <strong>Click to expand / collapse this section</strong></summary>

### 🔍 Search & Filtering Rules

| # | Rule | Enforcement |
|---|------|-------------|
| BR-01 | Accessibility filters (`fisica`/`visual`/`auditiva`/`cognitiva`) are mutually exclusive | Selecting a new one clears the previous via `filterButtons.forEach(btn => btn.classList.remove('active'))` |
| BR-02 | Inclusion filters (`vegano`/`glutenFree`/`lgbtFriendly`) are independently toggleable and combinable | Each push/splice on `filtrosAtuais.outras[]` is independent |
| BR-03 | Selecting any filter or category resets the free-text search term | `searchBar.value = ''` on every filter/category click handler |
| BR-04 | A location matches a disability filter only if its rating for that category exceeds 2 | `local.acessibilidade[filtro].nota > 2` inside `simularChamadaAPI` |
| BR-05 | A location matches inclusion filters only if it satisfies **all** selected ones | `filtros.outras.every(f => local.inclusao[f])` |

### ⭐ Rating & Review Rules

| # | Rule | Enforcement |
|---|------|-------------|
| BR-06 | A review cannot be submitted without a star rating | `if (currentLocalRating === 0) { alert(...); return; }` |
| BR-07 | A review cannot be submitted with empty text | `if (!texto.trim()) { alert(...); return; }` |
| BR-08 | Submitting a review increments the user's gamification "locations rated" count | `gamificationStats.avaliacoes++` in the submit handler |
| BR-09 | The "confirm accessibility" action can only be performed once per screen visit | `btnConfirmar.disabled = true` after the first click |

### 🔄 Data Freshness Rules

| # | Rule | Enforcement |
|---|------|-------------|
| BR-10 | A mock API call that exceeds 5 seconds must fail with a timeout error | `Promise.race([fetchPromise, timeoutPromise])` in `simularChamadaAPI` |
| BR-11 | The results screen must always show a loading indicator during the mock fetch, and hide it regardless of outcome | `showLoader`/`hideLoader` wrapped in `try/catch/finally` |
| BR-12 | Returning to results from a location detail must redraw the last fetched set without re-querying the mock API | `retornarParaResultados()` reuses `ultimosResultadosFiltrados` |

---

</details>

## ✅ Functional Requirements

<details>
<summary>▶️ <strong>Click to expand / collapse this section</strong></summary>

| ID | Requirement | Priority | Status |
|----|-------------|----------|--------|
| **RF-01** | The system shall present a bottom navigation bar with Home, Community and Profile targets | 🔴 High | ✅ Implemented |
| **RF-02** | The system shall let users search locations by free text | 🔴 High | ✅ Implemented |
| **RF-03** | The system shall simulate voice search input | 🟢 Low | ✅ Implemented |
| **RF-04** | The system shall let users filter by physical, visual, auditory or cognitive accessibility | 🔴 High | ✅ Implemented |
| **RF-05** | The system shall let users filter by vegan, gluten-free and LGBTQ+ friendly inclusion tags | 🟡 Medium | ✅ Implemented |
| **RF-06** | The system shall let users browse by category shortcut (hotel, restaurant, transport, attraction) | 🟡 Medium | ✅ Implemented |
| **RF-07** | The system shall display filtered results on an interactive map with color-coded pins | 🔴 High | ✅ Implemented |
| **RF-08** | The system shall display filtered results as an accessible list | 🔴 High | ✅ Implemented |
| **RF-09** | The system shall let the user toggle between map and list view on mobile, and show both on desktop | 🟡 Medium | ✅ Implemented |
| **RF-10** | The system shall show a loading indicator while results are fetched | 🟡 Medium | ✅ Implemented |
| **RF-11** | The system shall show a detail screen per location with per-category accessibility tabs | 🔴 High | ✅ Implemented |
| **RF-12** | The system shall show community-submitted verification photos on the physical accessibility tab | 🟡 Medium | ✅ Implemented |
| **RF-13** | The system shall let users submit a 1–5 star rating and free-text review | 🔴 High | ✅ Implemented |
| **RF-14** | The system shall let users confirm they visited a location and increment its confirmation count | 🟡 Medium | ✅ Implemented |
| **RF-15** | The system shall display a community feed and let users create posts with optional tags | 🔴 High | ✅ Implemented |
| **RF-16** | The system shall let users like/unlike a community post | 🟢 Low | ✅ Implemented |
| **RF-17** | The system shall let users set accessibility priority preferences on their profile | 🟡 Medium | ✅ Implemented |
| **RF-18** | The system shall track and display gamification counters (locations rated, routes created) | 🟢 Low | ✅ Implemented |
| **RF-19** | The system shall offer a floating accessibility assistant with high-contrast, large-font and reading-mode toggles | 🔴 High | ✅ Implemented |
| **RF-20** | The system shall offer a simulated voice-mode toggle in the assistant | 🟢 Low | ⚠️ Partial (UI only, no behavior) |
| **RF-21** | The system shall persist user preferences and gamification stats across reloads | 🟡 Medium | ✅ Implemented |
| **RF-22** | The system shall let users save and display travel routes | 🟢 Low | ⚠️ Partial (static sample list, no create/delete flow) |
| **RF-23** | The system shall move keyboard focus to the active screen's heading on navigation | 🔴 High | ✅ Implemented |

---

</details>

## ⚡ Non-Functional Requirements

<details>
<summary>▶️ <strong>Click to expand / collapse this section</strong></summary>

| ID | Category | Requirement | Target |
|----|----------|-------------|--------|
| **RNF-01** | ⚡ Performance | Mock API response latency | ~1.2 s simulated delay, 5 s hard timeout via `Promise.race` |
| **RNF-02** | ♿ Accessibility | Interactive touch targets | ≥ 44×44px (`min-width`/`min-height: 44px` across buttons, toggles, nav items) |
| **RNF-03** | ♿ Accessibility | Star rating operability | Fully keyboard- and screen-reader-operable via native `<input type="radio">` + `<label>` |
| **RNF-04** | ♿ Accessibility | Screen transitions | Announce content changes via `aria-hidden` toggling and explicit focus movement |
| **RNF-05** | ♿ Accessibility | Live region feedback | `aria-live="polite"` on list results, community feed and both loading overlays |
| **RNF-06** | ♿ Accessibility | Icon-only controls | All icon buttons carry `aria-label` (nav, search, filters, FAB, modal close) |
| **RNF-07** | ♿ Accessibility | Modal semantics | Assistant modal uses `role="dialog"` + `aria-modal="true"` + `aria-labelledby` |
| **RNF-08** | ♿ Accessibility | Visual and cognitive adaptability | Runtime high-contrast, large-font and reading-mode classes on `body` |
| **RNF-09** | 📱 Responsiveness | Layout breakpoints | Mobile-first with `@media (min-width: 768px)` and `@media (min-width: 1024px)` in `style.css` |
| **RNF-10** | 🎨 Usability | Visual accessibility status | Color-coded pins (green/yellow/red) map directly to physical accessibility rating tiers |
| **RNF-11** | 🧱 Maintainability | Codebase size | Single-file JS (772 lines) and CSS (1199 lines), no build tooling to maintain |
| **RNF-12** | 🔐 Privacy | Data collection | Zero network calls beyond the Mapbox CDN and tile requests; no analytics, no telemetry |
| **RNF-13** | 💾 Persistence | Client-side state durability | User preferences and gamification counters survive reloads via `localStorage` |

---

</details>

## 🗄️ Data Model

<details>
<summary>▶️ <strong>Click to expand / collapse this section</strong></summary>

> [!NOTE]
> AcessoTrip has **no database and no backend**. All "records" below are plain JavaScript objects held in module-scoped variables inside the `js/scripts.js` IIFE, seeded once at load time and mutated in memory for the duration of the page session. Only two slices of state — user preferences and gamification counters — are additionally mirrored into `localStorage` so they survive a reload; everything else (reviews, new posts, verification counts, likes) resets on refresh.

### Entity-Relationship Diagram

```mermaid
erDiagram
    LOCAL ||--o{ AVALIACAO : "has"
    LOCAL ||--o{ FOTO_USUARIO : "has"
    LOCAL ||--|| ACESSIBILIDADE : "rated by category"
    LOCAL ||--o| INCLUSAO : "tagged with"
    USUARIO ||--o{ POST : "authors"
    USUARIO ||--|| PREFERENCIAS : "sets"
    USUARIO ||--|| GAMIFICATION : "accrues"
    POST }o--o{ USUARIO : "liked by (boolean flag only)"

    LOCAL {
        string id "e.g. hotel1, museu1, restaurante1"
        string nome "display name"
        string categoria "hotel | restaurante | transporte | turismo"
        string pin "green | yellow | red, drives map marker color"
        string_array tags "search keywords"
        float_array coords "[lng, lat] for Mapbox"
        int verificacoes "community confirmation counter, in-memory only"
    }

    ACESSIBILIDADE {
        int nota_fisica "1-5"
        int nota_auditiva "1-5"
        int nota_visual "1-5"
        int nota_cognitiva "1-5"
        string resumo "quoted user summary per category"
        string_array itens "checklist of concrete accessibility facts"
    }

    AVALIACAO {
        int nota "1-5 stars"
        string texto "free-text review"
    }

    FOTO_USUARIO {
        string img "image URL (Unsplash placeholder)"
        string legenda "verification caption, e.g. Rampa Verificada"
        string alt "accessible alt text"
    }

    INCLUSAO {
        boolean vegano
        boolean glutenFree
        boolean lgbtFriendly
    }

    POST {
        string id "post<timestamp> for new posts"
        string autor "@handle"
        string data "relative timestamp string"
        string texto "post body"
        string tags "raw hashtag string"
        int likes "counter"
        boolean liked "current-session like state"
    }

    PREFERENCIAS {
        boolean altoContraste
        boolean fonteGrande
        boolean modoLeitura
        boolean fisica "priority flag"
        boolean visual "priority flag"
        boolean auditiva "priority flag"
        boolean cognitiva "priority flag"
        string ultimaView "mapa | lista"
    }

    GAMIFICATION {
        int avaliacoes "locations rated count"
        int roteiros "routes created count"
    }
```

### In-Memory State Shape

| Variable | Scope | Shape | Notes |
|----------|-------|-------|-------|
| `dbLocais` | module `const` array | `Local[]`, 3 seed entries (`hotel1`, `museu1`, `restaurante1`) | The closest thing to a "table"; filtered in place by `simularChamadaAPI` |
| `dbPosts` | module `let` array | `Post[]`, 4 seed entries | Mutated via `unshift()` on new posts and in-place mutation on likes |
| `filtrosAtuais` | module `let` object | `{ categoria, deficiencia, termo, outras: [] }` | The active query passed into `simularChamadaAPI` |
| `preferenciasUsuario` | module `let` object | see `PREFERENCIAS` above | Loaded/saved via `localStorage.getItem/setItem('acessoTripPreferencias', ...)` |
| `gamificationStats` | module `let` object | `{ avaliacoes, roteiros }` | Loaded/saved via `localStorage.getItem/setItem('acessoTripGamification', ...)` |
| `ultimosResultadosFiltrados` | module `let` array | `Local[]` | Cache of the last fetched result set, reused by `retornarParaResultados()` |
| `currentLocalRating` | module `let` number | `0-5` | Transient star-widget selection, reset by `resetStarRating()` per detail view |

### localStorage Keys

| Key | Written by | Contains |
|-----|-----------|----------|
| `acessoTripPreferencias` | `salvarPreferencias()` | Serialized `preferenciasUsuario` object |
| `acessoTripGamification` | `salvarGamification()` | Serialized `gamificationStats` object |

---

</details>

## 🔄 System Flows

<details>
<summary>▶️ <strong>Click to expand / collapse this section</strong></summary>

### Search → Results → Detail → Rate Flow

```mermaid
sequenceDiagram
    autonumber
    participant U as 👤 User
    participant UI as 📱 tela-inicial
    participant R as 🧭 abrirResultados
    participant API as 🔌 simularChamadaAPI
    participant DET as 📍 tela-local

    U->>UI: Type query / pick filter
    UI->>R: searchBtn click or Enter key
    R->>R: showScreen('tela-resultados') + showLoader
    R->>API: simularChamadaAPI(filtrosAtuais)
    Note over API: setTimeout 1200ms mock delay<br/>races against 5000ms timeout
    API-->>R: resolve(locaisFiltrados)
    R->>R: renderizarLista + renderizarMapa
    R-->>U: hideLoader, results visible
    U->>DET: Click a list item or map popup "Ver detalhes"
    DET->>DET: renderizarDetalheLocal(id) + showScreen('tela-local')
    U->>DET: Select stars + write review + submit
    DET->>DET: push avaliacoes, gamificationStats.avaliacoes++
    DET-->>U: alert "Avaliação enviada com sucesso!"
```

### Community Post Creation Flow

```mermaid
flowchart TD
    START([User on tela-comunidade]) --> CLICK[Click "Criar novo post"]
    CLICK --> TOGGLE[formNovoPost.classList.toggle hidden]
    TOGGLE --> FILL[User fills texto + tags]
    FILL --> SUBMIT{Submit form}
    SUBMIT -->|texto empty| BLOCK([preventDefault, no-op return])
    SUBMIT -->|texto present| PUSH[dbPosts.unshift new post object]
    PUSH --> RENDER[renderizarComunidade rebuilds feed]
    RENDER --> RESET[formNovoPost.reset + hide + aria-expanded=false]
    RESET --> DONE([New post visible at top of feed])

    style START fill:#1565C0,color:#fff
    style DONE fill:#2E7D32,color:#fff
    style BLOCK fill:#B71C1C,color:#fff
```

### Accessibility Assistant Toggle Flow

```mermaid
stateDiagram-v2
    [*] --> Closed: page load
    Closed --> Open: fab-assistente click
    Open --> Closed: close-modal click / backdrop click
    Open --> Open: toggle-contraste change → body.high-contrast + save
    Open --> Open: toggle-fonte change → body.large-font + save
    Open --> Open: toggle-leitura change → body.reading-mode + save
    Open --> Open: toggle-voz change → alert only, not persisted
```

---

</details>

## 🔐 Security

<details>
<summary>▶️ <strong>Click to expand / collapse this section</strong></summary>

### Implemented Controls

| Control | Implementation | Effect |
|---------|---------------|--------|
| 🧳 **Scope isolation** | Entire application wrapped in an IIFE | Prevents accidental global-scope pollution or collision with other embedded scripts |
| 🧾 **Form validation before mutation** | Rating and post submit handlers check for empty input before mutating `dbLocais`/`dbPosts` | Blocks empty or zero-rating reviews and empty posts from entering state |
| 🔒 **No credential handling** | No login form, no password field, no auth token of any kind anywhere in the codebase | Nothing to leak — there is no authentication surface to attack |
| 🌐 **Minimal external surface** | Only one third-party origin is contacted: Mapbox's CDN and tile/API servers | Small, auditable network footprint |
| 🧼 **No `eval`/`Function` constructor usage** | Confirmed absent from `scripts.js` | No dynamic code execution vector |

### Known Security Limitations

> [!WARNING]
> This is a UX/UI prototype, not a production application. The items below are real, not theoretical.

| Limitation | Risk | Mitigation path |
|------------|------|-----------------|
| 🔑 **Hardcoded Mapbox access token** | `mapboxgl.accessToken` is a literal public token committed directly in `scripts.js` | Move to a build-time environment variable / config file, and rotate the token before any production use |
| 🌐 **No backend, no authentication** | Every "user" is anonymous and indistinguishable; anyone opening the file can post, rate or confirm as if they were any user | Would require a real backend with session/auth before this could go beyond a prototype |
| 🧬 **Unescaped template-literal HTML injection** | `renderizarLista`, `renderizarComunidade`, `renderizarDetalheLocal` interpolate data (including free-text `post.texto` from the new-post form) directly into `innerHTML` | Sanitize/escape user-supplied text or switch to `textContent` assignment before accepting real user input |
| 💾 **Unvalidated `localStorage` read** | `carregarPreferencias()` calls `JSON.parse(localStorage.getItem(...))` with no try/catch | A corrupted or tampered value throws uncaught and can break app boot; wrap in `try/catch` with a safe fallback |
| 📛 **No Content Security Policy** | `index.html` sets no CSP meta tag | Add a CSP restricting script/style/connect sources to self + Mapbox to reduce injection blast radius |
| 🗺️ **Third-party map dependency with no SRI** | The Mapbox `<script>`/`<link>` tags have no `integrity`/`crossorigin` attributes | Add Subresource Integrity hashes, or self-host a pinned Mapbox build |
| 🧪 **No input length limits** | Review text, post text and tags accept arbitrary length | Add client-side length caps to reduce abuse/DOM-bloat risk before any real deployment |

---

</details>

## 🚀 Installation & Execution

<details>
<summary>▶️ <strong>Click to expand / collapse this section</strong></summary>

### Prerequisites

```bash
# Any modern browser (Chrome, Firefox, Edge, Safari) — no runtime installation required
# Optional, only if you want a local HTTP server instead of file:// access:
node --version     # any recent LTS, only needed for `npx serve`
python3 --version  # any Python 3.x, only needed for the http.server option
```

There is no `package.json`, so there is nothing to `npm install`.

### Build

```bash
# There is no build step. index.html, css/style.css and js/scripts.js
# are served as-is; no transpilation, bundling or minification occurs.
```

### Execution

```bash
# Option A — open directly (simplest, works for most features)
# Double-click index.html, or:
start index.html          # Windows
open index.html            # macOS
xdg-open index.html        # Linux

# Option B — serve over HTTP (recommended; some browsers restrict
# fetch/localStorage/module behavior under file:// origins)
npx serve .
# then visit the printed http://localhost:3000 URL

# Option C — Python's built-in static server
python3 -m http.server 8000
# then visit http://localhost:8000
```

> [!IMPORTANT]
> The interactive map requires a valid Mapbox access token. `js/scripts.js` line 5 sets `mapboxgl.accessToken` to a **hardcoded** public demo token. If the map fails to render or Mapbox tiles stop loading, replace this value with your own token from [account.mapbox.com](https://account.mapbox.com/) before running the app.

### Usage Walkthrough

| Step | Action | Result |
|------|--------|--------|
| 1 | Load the app | `tela-inicial` shows, focus moves to the `h1` |
| 2 | Type a query or tap a filter | `abrirResultados()` fires |
| 3 | Wait ~1.2s | Results screen populates map + list |
| 4 | Tap a result | `tela-local` shows full accessibility breakdown |
| 5 | Rate and review | Alert confirms, gamification counter increments |
| 6 | Open Community tab | Feed loads after a short simulated delay |
| 7 | Tap the 🤖 FAB | Assistant modal opens with 4 toggles |

### Targets / Scripts

| Target | Purpose |
|--------|---------|
| *(none — no `package.json`)* | This project defines no npm scripts; use the raw commands above |

### Build Configuration

| Setting | Value | Declared in |
|---------|-------|-------------|
| Document language | `pt-BR` | `<html lang="pt-BR">` in `index.html` |
| Character set | `UTF-8` | `<meta charset="UTF-8">` |
| Viewport | `width=device-width, initial-scale=1.0` | `<meta name="viewport">` |
| Mapbox script/stylesheet | v2.14.1 pinned via CDN URL | `index.html` `<head>` |

---

</details>

## 🧪 Automated Tests

<details>
<summary>▶️ <strong>Click to expand / collapse this section</strong></summary>

> [!IMPORTANT]
> There is **no test tooling, test runner, or test file anywhere in this repository**. No `package.json`, no `jest.config`, no `playwright.config`, no `cypress.json`, nothing under a `test/` or `__tests__/` directory. This section documents that fact plainly and proposes the suite this project should have.

### Test Architecture (Proposed)

```mermaid
flowchart TB
    subgraph A11Y["♿ Accessibility Audits (proposed)"]
        AXE["axe-core\n─────────────\nAutomated WCAG 2.1 AA scan\nper screen (aria-hidden=false)"]
    end
    subgraph E2E["🧭 End-to-End (proposed)"]
        PW["Playwright / Cypress\n─────────────\nSPA screen transitions\nfilter + search flows\nstar rating keyboard nav"]
    end
    subgraph UNIT["🧩 Unit (proposed)"]
        JEST["Jest / Vitest\n─────────────\nsimularChamadaAPI filter logic\nlocalStorage persistence helpers"]
    end

    UNIT --> E2E --> A11Y

    style A11Y fill:#1e3a5f,color:#fff
    style E2E fill:#1a3a1a,color:#fff
    style UNIT fill:#3a2a1a,color:#fff
```

### Existing Test Files

| File | Status |
|------|--------|
| *(none found)* | ⬜ Not present |

### Running the Tests (Proposed Setup)

```bash
# None of this exists yet — this is the setup that would need to be added:

# 1. Add a package.json and install tooling
npm init -y
npm install --save-dev @axe-core/playwright playwright vitest

# 2. Accessibility audit per screen (example)
npx playwright test tests/a11y.spec.js

# 3. Unit tests for the mock API filter logic
npx vitest run tests/simularChamadaAPI.test.js
```

### Manual Acceptance Checklist

| # | Scenario | Expected result |
|---|----------|-----------------|
| 1 | Load `index.html` | `tela-inicial` is the only screen with `aria-hidden="false"` |
| 2 | Type a search term, press Enter | Results screen shows after the mock delay, matching locations only |
| 3 | Tap a single accessibility filter twice | Filter toggles on, then off; results screen re-queries each time |
| 4 | Select two inclusion filters | Only locations satisfying **both** appear |
| 5 | Open a location, submit a review with 0 stars | Alert blocks submission, no state mutated |
| 6 | Submit a valid review | `gamificationStats.avaliacoes` increments, visible on `tela-perfil` |
| 7 | Tap "confirm accessibility" twice | Second tap is a no-op (button disabled after first) |
| 8 | Create a community post with empty text | Form does not submit, feed unchanged |
| 9 | Create a community post with text | New post appears at top with author `@Você (Colaborador)` |
| 10 | Toggle high-contrast, reload the page | Toggle state is restored from `localStorage` |
| 11 | Resize below/above 1024px on results screen | Layout switches between toggled single view and side-by-side |
| 12 | Tab through the star rating with keyboard only | Each star is focusable and selectable without a mouse |

---

</details>

## 📊 Metrics & Monitoring

<details>
<summary>▶️ <strong>Click to expand / collapse this section</strong></summary>

### Codebase Metrics

| Metric | Value |
|--------|-------|
| HTML files | 1 (`index.html`, 246 lines) |
| CSS files | 1 (`css/style.css`, 1199 lines) |
| JavaScript files | 1 (`js/scripts.js`, 772 lines) |
| Simulated screens | 5 (`tela-inicial`, `tela-resultados`, `tela-local`, `tela-comunidade`, `tela-perfil`) |
| Seed mock locations | 3 (`hotel1`, `museu1`, `restaurante1`) |
| Seed mock community posts | 4 |
| CSS custom properties (`:root`) | 12 |
| CSS responsive breakpoints | 2 (768px, 1024px) |
| UX research artifacts | 6 PNGs (3 personas, 3 journey maps) |
| External runtime dependencies | 1 (Mapbox GL JS v2.14.1, via CDN) |
| Build dependencies | 0 (no `package.json`) |

### Runtime Signals

| Signal | Source | Where to observe |
|--------|--------|-------------------|
| Mock API request/response | `console.log` in `simularChamadaAPI` | Browser DevTools console |
| Mock API errors | `console.error` in `simularChamadaAPI` and `abrirResultados`/`abrirComunidade` catch blocks | Browser DevTools console |
| Screen-not-found errors | `console.error` in `showScreen` | Browser DevTools console (only if a `data-target` doesn't match an element id) |
| Persisted preferences | `localStorage` inspection | DevTools → Application → Local Storage → `acessoTripPreferencias` / `acessoTripGamification` |
| Map render lifecycle | Mapbox GL's own internal events | DevTools Network tab (tile requests to `api.mapbox.com`) |

### Useful Diagnostic Commands

```bash
# Count lines per source file
wc -l index.html css/style.css js/scripts.js

# Search for every DOM id referenced from scripts.js (sanity-check wiring)
grep -oE "getElementById\('[^']+'\)" js/scripts.js | sort -u

# Confirm no build tooling exists
ls package.json 2>/dev/null || echo "no package.json present"
```

### Standardized Status Table

| Code | Meaning | Where used |
|------|---------|------------|
| `RESULT_OK` (implicit, `resolve`) | Mock API returned a filtered array | `simularChamadaAPI` fetch branch |
| `TIMEOUT_ERROR` (implicit, `reject`) | Mock API exceeded 5000ms | `simularChamadaAPI` timeout branch |
| `aria-hidden="false"` | Active/visible screen | Any `.screen` element |
| `aria-hidden="true"` | Inactive/hidden screen or closed modal | Any `.screen` or `#modal-assistente` |
| `RESULT_OK` review guard | `currentLocalRating > 0 && texto.trim()` | Star-rating submit handler |

---

</details>

## ⚠️ Known Limitations

<details>
<summary>▶️ <strong>Click to expand / collapse this section</strong></summary>

> [!IMPORTANT]
> This project is a UX/UI teaching prototype built to demonstrate a Design-Centered-User process and accessible front-end patterns. It intentionally has no backend, no persistence layer beyond `localStorage`, and no automated test suite.

| Category | Issue | Status |
|----------|-------|--------|
| 🔌 **No real backend** | `simularChamadaAPI()` is a hardcoded, in-memory mock; there is no server, no database, no network API for app data | ➕ Intentional |
| 💾 **Partial persistence** | Only preferences and gamification counters survive a reload; reviews, new posts, likes and confirmation counts reset on refresh | ⚠️ Open |
| 🔑 **Hardcoded Mapbox token** | A public demo token is committed directly in `scripts.js` | ⚠️ Open |
| 🧪 **No automated tests** | No test runner, no test files, no CI configuration anywhere in the repo | ⚠️ Open |
| 🌍 **No internationalization** | All UI text is hardcoded Brazilian Portuguese; the three README files are the only multilingual surface | ➕ Intentional (prototype scope) |
| 🎙️ **Simulated voice search/mode** | Both `#speech-btn` and `#toggle-voz` only fake the behavior via `alert()` and a hardcoded string; no real Speech Recognition API is used | ➕ Intentional |
| 🗺️ **Sample-only location data** | Only 3 seed locations exist, all with placeholder Unsplash photos | ➕ Intentional (prototype scope) |
| 📁 **Static "saved routes" list** | `#saved-routes-list` shows two hardcoded `<li>` items; there is no create/edit/delete flow | ⚠️ Open |
| 🧬 **Unescaped HTML interpolation** | Several `renderizar*()` functions inject data into `innerHTML` without sanitization | ⚠️ Open |
| 📄 **Stray duplicate README** | `root/README.md` is a leftover HTML-styled draft of the project overview, not referenced by the app and not part of the standardized documentation set | ➕ Intentional (left untouched per documentation policy) |
| 🌐 **No offline/PWA support** | No service worker, no manifest; the app requires network access for Mapbox tiles to render the map view | ⚠️ Open |
| ⌨️ **No automated a11y verification** | Accessibility claims (ARIA usage, touch targets, keyboard operability) are implemented but never automatically checked (e.g. via axe-core) | ⚠️ Open |

> [!TIP]
> The single highest-value next step is adding an **axe-core accessibility test suite** run against each of the 5 screens (toggling `aria-hidden` to simulate navigation) — this project's entire value proposition is accessibility, yet accessibility is currently verified only by manual inspection.

</details>

---

<div align="center">

---

### ♿ AcessoTrip

*Design with the person who needs it most, not for them.*

![HTML5](https://img.shields.io/badge/Built%20with-HTML5-E34F26?style=flat-square&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/Styled%20with-CSS3-1572B6?style=flat-square&logo=css3&logoColor=white)
![Vanilla JS](https://img.shields.io/badge/Powered%20by-Vanilla%20JS-F7DF1E?style=flat-square&logo=javascript&logoColor=black)
![Mapbox](https://img.shields.io/badge/Mapped%20with-Mapbox%20GL%20JS-000000?style=flat-square&logo=mapbox&logoColor=white)
![DCU](https://img.shields.io/badge/Method-User--Centered%20Design-8B5CF6?style=flat-square)

<br/>

```
"Accessibility is not a feature to add later.
 It is the question every design decision must first answer."
```

</div>
