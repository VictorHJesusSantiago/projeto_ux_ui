<div align="center">

**🌐 Choose Language / Selecione o Idioma / Elija el Idioma**

[![🇺🇸 English](https://img.shields.io/badge/🇺🇸%20English-README.md-005CA5?style=for-the-badge)](README.md)&nbsp;&nbsp;&nbsp;[![🇧🇷 Português](https://img.shields.io/badge/🇧🇷%20Português-README__PT.md-009C3B?style=for-the-badge)](README_PT.md)&nbsp;&nbsp;&nbsp;[![🇪🇸 Español](https://img.shields.io/badge/🇪🇸%20Español-Actual-C60B1E?style=for-the-badge)](README_ES.md)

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
        Un Prototipo de UX/UI de Turismo Accesible Centrado en el Usuario
```

---

[![HTML5](https://img.shields.io/badge/HTML5-Semántico-E34F26?style=for-the-badge&logo=html5&logoColor=white)](https://developer.mozilla.org/docs/Web/HTML)
[![CSS3](https://img.shields.io/badge/CSS3-Custom%20Properties-1572B6?style=for-the-badge&logo=css3&logoColor=white)](https://developer.mozilla.org/docs/Web/CSS)
[![JavaScript](https://img.shields.io/badge/JavaScript-ES6+%20(Vanilla)-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)](https://developer.mozilla.org/docs/Web/JavaScript)
[![Mapbox GL JS](https://img.shields.io/badge/Mapbox%20GL%20JS-v2.14.1-000000?style=for-the-badge&logo=mapbox&logoColor=white)](https://docs.mapbox.com/mapbox-gl-js/)
[![Sin Build](https://img.shields.io/badge/Paso%20de%20Build-Ninguno-8B5CF6?style=for-the-badge)]()
[![Estado](https://img.shields.io/badge/Estado-Prototipo%20Funcional-10B981?style=for-the-badge)]()
[![Accesibilidad](https://img.shields.io/badge/Enfoque-WCAG%202.1-005A9C?style=for-the-badge)]()

<br/>

> **Un prototipo de turismo accesible, mobile-first, donde personas con discapacidad planifican, filtran y valoran**
> destinos de viaje según criterios de accesibilidad física, visual, auditiva y cognitiva.

<br/>

![Pantallas](https://img.shields.io/badge/Pantallas-5-3DDC84?style=flat-square)
![Líneas JS](https://img.shields.io/badge/JavaScript-772%20líneas-F7DF1E?style=flat-square)
![Líneas CSS](https://img.shields.io/badge/CSS-1199%20líneas-1572B6?style=flat-square)
![Personas](https://img.shields.io/badge/Personas%20UX-3-8B5CF6?style=flat-square)
![Dependencias](https://img.shields.io/badge/Dependencias%20en%20Runtime-1%20(Mapbox%20CDN)-FF6B35?style=flat-square)

</div>

---

## 📑 Tabla de Contenidos

<details>
<summary>▶️ <strong>Haga clic para expandir / contraer esta sección</strong></summary>

<table>
<tr>
<td valign="top" width="50%">

**🏗️ Sistema**
- [Visión General](#-visión-general)
- [Arquitectura del Sistema](#️-arquitectura-del-sistema)
- [Stack Tecnológico](#️-stack-tecnológico)
- [Patrones de Diseño](#-patrones-de-diseño-aplicados)
- [Estructura del Proyecto](#-estructura-del-proyecto)

**📦 Módulos**
- [Enrutador de Navegación](#-enrutador-de-navegación--tela-inicial--tela-comunidade--tela-perfil)
- [Pantalla de Inicio — Búsqueda & Filtros](#-pantalla-de-inicio--búsqueda--filtros-tela-inicial)
- [Pantalla de Resultados — Mapa & Lista](#️-pantalla-de-resultados--alternancia-mapalista-tela-resultados)
- [Detalle del Lugar & Valoración](#-detalle-del-lugar--valoración-tela-local)
- [Feed de Comunidad](#-feed-de-comunidad-tela-comunidade)
- [Perfil & Preferencias](#-perfil--preferencias-tela-perfil)
- [Asistente de Accesibilidad](#️-asistente-de-accesibilidad-modal)

</td>
<td valign="top" width="50%">

**💼 Negocio**
- [Reglas de Negocio](#-reglas-de-negocio)
- [Requisitos Funcionales](#-requisitos-funcionales)
- [Requisitos No Funcionales](#-requisitos-no-funcionales)

**📐 Diseño**
- [Modelo de Datos](#️-modelo-de-datos)
- [Flujos del Sistema](#-flujos-del-sistema)
- [Flujo Búsqueda → Detalle → Valoración](#flujo-búsqueda--resultados--detalle--valoración)
- [Flujo de Publicación en la Comunidad](#flujo-de-creación-de-publicación-en-la-comunidad)
- [Flujo del Asistente de Accesibilidad](#flujo-del-asistente-de-accesibilidad)

**🔐 Seguridad & Operaciones**
- [Seguridad](#-seguridad)
- [Instalación & Ejecución](#-instalación--ejecución)
- [Pruebas Automatizadas](#-pruebas-automatizadas)
- [Métricas & Monitoreo](#-métricas--monitoreo)
- [Limitaciones Conocidas](#️-limitaciones-conocidas)

</td>
</tr>
</table>

---

</details>

## 🌟 Visión General

<details>
<summary>▶️ <strong>Haga clic para expandir / contraer esta sección</strong></summary>

**AcessoTrip** es un prototipo de UX/UI de alta fidelidad, solo de front-end, para turismo accesible. Aborda un problema real y bien documentado: las personas con discapacidad se encuentran habitualmente con "rampas falsas", baños etiquetados incorrectamente como adaptados, sitios de reserva hostiles a los lectores de pantalla y contenido de viaje sin subtítulos. AcessoTrip es un prototipo de página única (`index.html`, `css/style.css`, `js/scripts.js`) que demuestra cómo podría estructurarse una app de viajes colaborativa y accesible desde su concepción, sin backend y sin herramientas de build.

El proyecto se construyó siguiendo un proceso de **Diseño Centrado en el Usuario (DCU)**. Antes de escribir cualquier línea de código, el equipo de diseño produjo tres personas y sus recorridos de usuario (`Persona1.png`–`Persona3.png`, `Jornada1.png`–`Jornada3.png`, presentes en la raíz del repositorio) para fundamentar cada decisión de interfaz en una necesidad de accesibilidad real y no genérica. El prototipo resultante implementa cinco pantallas simuladas, un mapa colaborativo de Mapbox con pines de accesibilidad codificados por color, una valoración accesible de cinco estrellas construida con inputs de radio, y un asistente de accesibilidad flotante que alterna en tiempo real los modos de alto contraste, fuente ampliada y lectura simplificada.

A nivel arquitectónico, toda la aplicación vive dentro de una única IIFE en `js/scripts.js`. La navegación entre pantallas se simula (sin enrutamiento real, sin recargas de página) alternando el atributo `aria-hidden` en cinco elementos `<main class="screen">`, y un backend simulado, `simularChamadaAPI()`, devuelve resultados filtrados de forma asíncrona con un retraso artificial de 1,2 segundos y una protección de tiempo de espera de 5 segundos construida sobre `Promise.race`.

### 🎯 Objetivos del Sistema

| Objetivo | Descripción |
|-----------|-------------|
| ♿ **Filtrado Centrado en Accesibilidad** | Permitir filtrar lugares por valoraciones de accesibilidad física, visual, auditiva y cognitiva |
| 🌈 **Filtrado de Inclusión** | Superponer filtros sociales/alimentarios (vegano, sin gluten, LGBTQ+ friendly) a los filtros de accesibilidad |
| 🗺️ **Mapa Colaborativo** | Mostrar lugares valorados como pines codificados por color (verde/amarillo/rojo) en un mapa de Mapbox |
| ⭐ **Valoraciones Confiables y Accesibles** | Recopilar valoraciones por estrellas mediante un widget basado en radio, accesible por teclado y lector de pantalla |
| 🤝 **Red de Confianza Comunitaria** | Permitir publicar y dar "me gusta" a publicaciones de la comunidad que describen experiencias reales de accesibilidad |
| 🛠️ **Asistente de Accesibilidad en Tiempo Real** | Ofrecer bajo demanda los modos alto contraste, fuente ampliada y lectura simplificada mediante un botón flotante |
| 📱 **Diseño Híbrido Responsivo** | Presentar una única "tarjeta de app" móvil que se reorganiza en un diseño de escritorio lado a lado a partir de 1024px |
| 🧪 **Capa de Datos Simulada y Resiliente** | Simular una API asíncrona con latencia realista y un tiempo de espera estricto, para que la interfaz nunca se congele |

---

</details>

## 🏗️ Arquitectura del Sistema

<details>
<summary>▶️ <strong>Haga clic para expandir / contraer esta sección</strong></summary>

### Diagrama de Módulos

```mermaid
flowchart TB
    subgraph UI["📱  CAPA DE INTERFAZ"]
        direction LR
        HTML["🪟 index.html\n─────────────\n.app-container\nmain-nav (3 botones)\n5x main.screen\nmodal-assistente"]
        CSS["🎨 css/style.css\n─────────────\nCustom properties :root\ndiseño mobile-first\nsobrescrituras high-contrast/\nlarge-font/reading-mode"]
    end

    subgraph CORE["🏛️  IIFE DE LA APLICACIÓN  (js/scripts.js)"]
        ROUTER["🧭 showScreen()\n─────────────────────\nAlterna aria-hidden\nActualiza document.title\nMueve el foco a h1/h2"]
        STATE["📦 Estado en memoria\n─────────────\nfiltrosAtuais\npreferenciasUsuario\ngamificationStats\ncurrentLocalRating"]
        API["🔌 simularChamadaAPI()\n────────────\nPromise.race\nRetraso simulado de 1.2s\nProtección de timeout 5s"]
        RENDER["🖼️ renderizar*()\n────────────\nrenderizarLista\nrenderizarMapa\nrenderizarDetalheLocal\nrenderizarComunidade"]
    end

    subgraph DATA["🗄️  DATOS SIMULADOS  (en el archivo)"]
        LOCAIS[("dbLocais[]\n3 lugares de ejemplo\nvaloraciones por tipo de discapacidad")]
        POSTS[("dbPosts[]\n4 publicaciones de ejemplo")]
        LS[("localStorage\nacessoTripPreferencias\nacessoTripGamification")]
    end

    subgraph EXT["🌐  EXTERNO"]
        MAPBOX["🗺️ Mapbox GL JS v2.14.1\n─────────────\nScript + stylesheet vía CDN\nToken de demostración fijo"]
    end

    HTML -->|"event listeners"| ROUTER
    CSS -.->|"alternancia de clases"| HTML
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

### Capas de Arquitectura

```mermaid
flowchart LR
    subgraph L1["📱 Estructura"]
        A1["index.html\n5 pantallas + nav + modal"]
    end
    subgraph L2["🎨 Tematización"]
        B1["style.css\nVariables CSS + media queries"]
    end
    subgraph L3["🧭 Enrutador SPA + API Simulada"]
        C1["scripts.js\nshowScreen + simularChamadaAPI"]
    end
    subgraph L4["🗺️ Integración de Mapa"]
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

## 🛠️ Stack Tecnológico

<details>
<summary>▶️ <strong>Haga clic para expandir / contraer esta sección</strong></summary>

<table>
<thead>
<tr>
<th>Capa</th>
<th>Tecnología</th>
<th>Versión</th>
<th>Propósito</th>
</tr>
</thead>
<tbody>
<tr>
<td rowspan="2"><strong>🧱 Estructura</strong></td>
<td>HTML5</td>
<td>Living Standard</td>
<td>Marcado semántico: <code>&lt;main&gt;</code>, <code>&lt;nav&gt;</code>, <code>&lt;section&gt;</code>, <code>&lt;fieldset&gt;</code>, roles ARIA</td>
</tr>
<tr>
<td>index.html</td>
<td>246 líneas</td>
<td>Shell de archivo único que aloja las 5 pantallas simuladas</td>
</tr>
<tr>
<td rowspan="3"><strong>🎨 Presentación</strong></td>
<td>CSS3 (vanilla)</td>
<td>—</td>
<td>Diseño mobile-first, sin preprocesador, sin framework</td>
</tr>
<tr>
<td>CSS Custom Properties</td>
<td><code>:root</code></td>
<td>Tokens de tema: <code>--cor-primaria</code>, <code>--cor-sucesso</code>, <code>--cor-alerta</code>, <code>--cor-erro</code>, <code>--cor-inclusao</code></td>
</tr>
<tr>
<td>css/style.css</td>
<td>1199 líneas</td>
<td>Incluye los breakpoints <code>@media (min-width: 768px)</code> y <code>@media (min-width: 1024px)</code>, además de las sobrescrituras <code>.high-contrast</code> / <code>.large-font</code> / <code>.reading-mode</code></td>
</tr>
<tr>
<td rowspan="3"><strong>🧠 Lógica</strong></td>
<td>JavaScript (ES6+, vanilla)</td>
<td>—</td>
<td>Sin transpilador, sin bundler, sin framework</td>
</tr>
<tr>
<td>js/scripts.js</td>
<td>772 líneas</td>
<td>Una única IIFE: enrutador SPA, API simulada, renderizado del DOM, cableado de eventos</td>
</tr>
<tr>
<td>Web Storage API</td>
<td>—</td>
<td>Claves de <code>localStorage</code> <code>acessoTripPreferencias</code> y <code>acessoTripGamification</code></td>
</tr>
<tr>
<td rowspan="2"><strong>🗺️ Mapas</strong></td>
<td>Mapbox GL JS</td>
<td>v2.14.1</td>
<td>Mapa interactivo, elementos de marcador personalizados, popups — cargado vía CDN `&lt;script&gt;`/`&lt;link&gt;` en <code>index.html</code></td>
</tr>
<tr>
<td>Token de acceso Mapbox</td>
<td>—</td>
<td>Token público de demostración fijo en <code>scripts.js</code> (<code>mapboxgl.accessToken = 'pk.eyJ1...'</code>) — ver sección de Seguridad</td>
</tr>
<tr>
<td><strong>📦 Herramientas de build</strong></td>
<td>Ninguna</td>
<td>—</td>
<td>Sin <code>package.json</code>, sin bundler, sin paso de transpilación; la app se ejecuta al abrir <code>index.html</code> directamente</td>
</tr>
</tbody>
</table>

---

</details>

## 🎨 Patrones de Diseño Aplicados

<details>
<summary>▶️ <strong>Haga clic para expandir / contraer esta sección</strong></summary>

| Patrón | Dónde | Justificación |
|---------|-------|-----------|
| 🧳 **Encapsulación Módulo / IIFE** | Todo el archivo `js/scripts.js` está envuelto en `(() => { 'use strict'; ... })();` | Mantiene toda variable y función fuera del ámbito global; ninguna fuga de globales |
| 🧭 **Enrutamiento SPA vía `aria-hidden`** | `showScreen(screenId, title)` | Simula la navegación sin recargar la página, alternando `aria-hidden` en elementos `.screen`, ocultando el contenido visualmente (vía CSS) y semánticamente para la tecnología asistiva |
| 🚦 **Llamada Asíncrona con Guardia de Carrera** | `simularChamadaAPI()` usando `Promise.race([fetchPromise, timeoutPromise])` | Garantiza que quien llama nunca espere indefinidamente; un `timeoutPromise` de 5s siempre gana si `fetchPromise` se estanca |
| 🛡️ **Guardia Try/Catch/Finally del Loader** | `abrirResultados()`, `abrirComunidade()` | `finally { hideLoader(...) }` asegura que el spinner se cierre incluso cuando la API simulada rechaza |
| ⭐ **Valoración Accesible Basada en Radio** | `<fieldset>` `#star-rating-input` + radios ocultos + `<label>` estilizados | La selección de estrellas funciona con teclado y lector de pantalla, a diferencia de los widgets de estrellas guiados por clic en `<div>`/`<span>` |
| 🗂️ **Almacén de Datos Simulados Declarativo** | `dbLocais[]`, `dbPosts[]` (`let`/`const` en el ámbito del módulo) | Actúa como una "base de datos" en memoria que `simularChamadaAPI()` filtra y muta, sustituyendo a un backend real |
| 🎚️ **Alternancia de Clase CSS Guiada por Estado** | `body.classList.toggle('high-contrast'|'large-font'|'reading-mode', checked)` | Los toggles del Asistente de Accesibilidad aplican una clase a nivel de `body`; todas las sobrescrituras están en `style.css`, sin estilos inline |
| 🧩 **Patrón de Panel de Pestañas** | `.accessibility-tabs` + `.tab-content` en `tela-local` | Un `role="tabpanel"` por categoría de discapacidad (física/auditiva/visual/cognitiva), solo uno visible a la vez |
| 🔁 **Renderizado Delegado de Lista de Tarjetas** | `renderizarLista()`, `renderizarComunidade()` | Reconstruye el `innerHTML`/hijos de un contenedor a partir del array de datos actual en cada cambio de estado, en lugar de aplicar parches a nodos individuales |
| 💾 **Estado de Vista Persistido vía Web Storage** | `salvarPreferencias()`, `carregarPreferencias()`, `salvarGamification()` | Las preferencias del usuario (última vista mapa/lista, toggles de accesibilidad, prioridades) y los contadores de gamificación sobreviven a las recargas vía `localStorage` |

---

</details>

## 📁 Estructura del Proyecto

<details>
<summary>▶️ <strong>Haga clic para expandir / contraer esta sección</strong></summary>

```
projeto_ux_ui/
│
├── 📄 index.html                # 🏠 Shell de archivo único — nav, 5 pantallas, FAB, modal del asistente (246 líneas)
│
├── 📂 css/
│   └── 📄 style.css             # 🎨 Todo el estilo — tokens :root, diseño, breakpoints, sobrescrituras de a11y (1199 líneas)
│
├── 📂 js/
│   └── 📄 scripts.js            # 🧠 Toda la lógica de la aplicación en una IIFE — enrutador, API simulada, renderizado (772 líneas)
│
├── 🖼️ Persona1.png              # 👩‍🦽 Investigación UX: persona Mariana (usuaria de silla de ruedas)
├── 🖼️ Persona2.png              # 👨‍🦯 Investigación UX: persona Eduardo (discapacidad visual)
├── 🖼️ Persona3.png              # 👩‍🦻 Investigación UX: persona Ana Luiza (discapacidad auditiva)
├── 🖼️ Jornada1.png              # 🗺️ Investigación UX: mapa de recorrido de Mariana
├── 🖼️ Jornada2.png              # 🗺️ Investigación UX: mapa de recorrido de Eduardo
├── 🖼️ Jornada3.png              # 🗺️ Investigación UX: mapa de recorrido de Ana Luiza
│
├── 📂 root/
│   └── 📄 README.md             # ⚠️ Borrador duplicado remanente — no forma parte de la app servida, se dejó intacto
│
├── 📄 .gitignore                # Reglas de exclusión de Git
│
├── 📄 README.md                 # 🇺🇸 Inglés (primario)
├── 📄 README_PT.md              # 🇧🇷 Português
└── 📄 README_ES.md              # 🇪🇸 Español
```

> [!NOTE]
> No existe `package.json`, `node_modules/`, configuración de bundler ni configuración de test runner en ningún lugar del repositorio. La única dependencia externa en tiempo de ejecución es el paquete de Mapbox GL JS vía CDN, referenciado directamente desde `index.html`.

---

</details>

## 📦 Módulos del Sistema

<details>
<summary>▶️ <strong>Haga clic para expandir / contraer esta sección</strong></summary>

### 🧭 Enrutador de Navegación — `tela-inicial` / `tela-comunidade` / `tela-perfil`

El `<nav class="main-nav">` inferior contiene tres botones (`data-target="tela-inicial|tela-comunidade|tela-perfil"`). El manejador compartido enruta a través de `showScreen()`, y `tela-comunidade` y `tela-perfil` pasan primero por sus propios cargadores asíncronos.

| Responsabilidad | Implementación |
|-----------------|----------------|
| Visibilidad de pantalla | `showScreen(screenId, title)` establece `aria-hidden="true"` en todos los nodos `.screen`, luego `"false"` en el objetivo |
| Gestión de foco | Mueve el foco al primer `h1`/`h2` de la pantalla objetivo vía `tabindex="-1"` + `.focus()` |
| Sincronización de título | Actualiza `document.title` a `AcessoTrip - ${title}` |
| Resaltado de nav activo | Alterna `.active` en el `.nav-btn` correspondiente comparando `dataset.target` |
| Enrutamiento del botón de volver | Los elementos `.back-btn` enrutan vía `data-target`; `tela-resultados` usa `retornarParaResultados()` para redibujar en lugar de volver a consultar |

---

### 🏠 Pantalla de Inicio — Búsqueda & Filtros (`tela-inicial`)

La pantalla de inicio combina búsqueda en texto libre, búsqueda por voz simulada, cuatro filtros de accesibilidad y tres filtros de inclusión.

| Elemento | Selector | Comportamiento |
|---------|----------|----------|
| Campo de búsqueda | `#search-bar` | `keyup` en `Enter` dispara `abrirResultados()` |
| Botón de búsqueda | `#search-btn` | El clic dispara `abrirResultados()` |
| Búsqueda por voz | `#speech-btn` | Simulada: muestra un `alert`, espera 1s, inyecta `"hotel acessível em gramado"` en la barra de búsqueda, luego llama a `abrirResultados()` |
| Filtros de accesibilidad | `.filter-btn[data-filter]` | Alternancia de selección única entre `fisica`/`visual`/`auditiva`/`cognitiva`; define `filtrosAtuais.deficiencia` y limpia categoría/término/otros filtros |
| Filtros de inclusión | `.filter-btn-other[data-filter]` | Alternancia de selección múltiple entre `vegano`/`glutenFree`/`lgbtFriendly`; se apilan en `filtrosAtuais.outras[]` |
| Atajos de categoría | `.category-btn[data-categoria]` | `hotel`/`restaurante`/`transporte`/`turismo`; reinicia los demás filtros y define `filtrosAtuais.categoria` |

---

### 🗺️ Pantalla de Resultados — Alternancia Mapa/Lista (`tela-resultados`)

Renderiza la salida de `simularChamadaAPI()` de dos maneras preparadas simultáneamente, una visible a la vez en móvil.

| Elemento | Función | Comportamiento |
|---------|----------|----------|
| `#btn-mapa` / `#btn-lista` | `alternarView(view)` | En viewports < 1024px, muestra exactamente uno de `#map-view` / `#list-view`; en ≥ 1024px ambos se muestran lado a lado y el toggle se convierte solo en un guardado de estado de vista |
| `#mapbox-map` | `renderizarMapa(locais)` | Crea de forma perezosa una instancia de `mapboxgl.Map`, limpia/reconstruye `Marker`s por resultado, colorea cada pin vía `var(--cor-sucesso|alerta|erro)` mapeado a partir de `local.pin`, y llama a `map.fitBounds()` |
| `#list-view-container` | `renderizarLista(locais)` | Construye tarjetas `<li role="button" tabindex="0">` con valoración promedio en estrellas, resumen truncado de accesibilidad física y una etiqueta de categoría; admite activación con la tecla `Enter` |
| `#resultados-loading` | `showLoader`/`hideLoader` | Spinner `aria-live="polite"` mostrado durante los ~1,2s de latencia simulada |

---

### 📍 Detalle del Lugar & Valoración (`tela-local`)

Muestra por completo un elemento de `dbLocais`: galería de fotos, valoración agregada, etiquetas de inclusión, cuatro pestañas de accesibilidad, un contador de "confirmar accesibilidad" y el formulario de valoración.

| Elemento | Función | Comportamiento |
|---------|----------|----------|
| `.accessibility-tabs` / `.tab-content` | Manejadores de clic inline en las pestañas | Solo una entre `tab-fisica`/`tab-auditiva`/`tab-visual`/`tab-cognitiva` queda visible a la vez |
| `#confirm-access-btn` | Manejador de clic inline | Incrementa `local.verificacoes`, se deshabilita a sí mismo y actualiza su propia etiqueta a `✅ Confirmado! (N confirmações)` |
| `#star-rating-input` (5 radios) | `resetStarRating()`, listener de `change` | Widget de estrellas accesible; `currentLocalRating` sigue el `value` del radio marcado |
| `#submit-avaliacao-btn` | Manejador de clic inline | Valida valoración > 0 y texto no vacío, apila `{ nota, texto }` en `local.avaliacoes[]`, incrementa `gamificationStats.avaliacoes`, persiste vía `salvarGamification()`, y vuelve a renderizar la pantalla |
| `renderizarDetalheLocal(id)` | — | Reconstruye toda la pantalla de detalle a partir de `dbLocais.find(l => l.id === id)`, incluyendo fotos enviadas por la comunidad en la pestaña física |

---

### 💬 Feed de Comunidad (`tela-comunidade`)

Un feed social respaldado por el array en memoria `dbPosts[]`, cargado mediante un retraso simulado de 500ms (`fakeDelay`).

| Elemento | Función | Comportamiento |
|---------|----------|----------|
| `#btn-novo-post` / `#form-novo-post` | Manejador de clic inline | Alterna la visibilidad del formulario de composición y `aria-expanded` |
| Envío de publicación | Listener de `submit` de `formNovoPost` | Previene el comportamiento por defecto, valida texto no vacío, hace `unshift()` de un nuevo objeto de publicación (`id: post${Date.now()}`, autor `@Você (Colaborador)`, marca temporal `Agora mesmo`) en `dbPosts`, luego renderiza de nuevo y reinicia el formulario |
| `.like-btn` | `handleLikePost(e)` | Alterna `post.liked` e incrementa/decrementa `post.likes`, actualizando la clase `.liked` del botón y el contador visible |
| `renderizarComunidade()` | — | Ordena las publicaciones (con sesgo de recencia comprobando `'Agora'` en `data`) y reconstruye `#community-feed` |

---

### 👤 Perfil & Preferencias (`tela-perfil`)

Muestra los toggles de prioridad de accesibilidad, una lista estática de rutas guardadas y los contadores de gamificación.

| Elemento | Función | Comportamiento |
|---------|----------|----------|
| `.profile-settings .toggle-switch` | Listener de `change` por toggle | Persiste `preferenciasUsuario[dataset.pref]` vía `salvarPreferencias()` para `fisica`/`visual`/`auditiva`/`cognitiva` |
| `#saved-routes-list` | Marcado estático | Dos rutas de ejemplo fijas ("Fim de Semana em Gramado", "Museus do Rio de Janeiro") — no generadas dinámicamente |
| `#conquista-avaliacoes` / `#conquista-roteiros` | `renderizarPerfil()` | Lee `gamificationStats.avaliacoes` / `.roteiros` del estado en memoria (cargado desde `localStorage` al arrancar) |

---

### 🛠️ Asistente de Accesibilidad (Modal)

Un botón de acción flotante (`#fab-assistente`) abre un modal (`#modal-assistente`, `role="dialog"`, `aria-modal="true"`) con cuatro toggles.

| Toggle | Efecto | ¿Persistido? |
|--------|--------|------------|
| `#toggle-contraste` | Añade/quita `body.high-contrast` (sobrescribe colores, bordes y estados de foco en nav, tarjetas, formularios) | Sí — `preferenciasUsuario.altoContraste` |
| `#toggle-fonte` | Añade/quita `body.large-font` (amplía títulos, botones de filtro y etiquetas de navegación) | Sí — `preferenciasUsuario.fonteGrande` |
| `#toggle-leitura` | Añade/quita `body.reading-mode` (simplifica el espaciado/tipografía en publicaciones del feed, elementos de lista y secciones de perfil) | Sí — `preferenciasUsuario.modoLeitura` |
| `#toggle-voz` | Muestra un `alert()` confirmando el cambio de estado | No — puramente simulado, sin estado persistido ni efecto de comportamiento |
| `#close-modal` / clic en el fondo | Establece `aria-hidden="true"` en el modal | — |

---

</details>

## 💼 Reglas de Negocio

<details>
<summary>▶️ <strong>Haga clic para expandir / contraer esta sección</strong></summary>

### 🔍 Reglas de Búsqueda & Filtrado

| # | Regla | Aplicación |
|---|------|-------------|
| RN-01 | Los filtros de accesibilidad (`fisica`/`visual`/`auditiva`/`cognitiva`) son mutuamente excluyentes | Seleccionar uno nuevo limpia el anterior vía `filterButtons.forEach(btn => btn.classList.remove('active'))` |
| RN-02 | Los filtros de inclusión (`vegano`/`glutenFree`/`lgbtFriendly`) son alternables y combinables de forma independiente | Cada push/splice en `filtrosAtuais.outras[]` es independiente |
| RN-03 | Seleccionar cualquier filtro o categoría reinicia el término de búsqueda en texto libre | `searchBar.value = ''` en cada manejador de clic de filtro/categoría |
| RN-04 | Un lugar coincide con un filtro de discapacidad solo si su valoración en esa categoría supera 2 | `local.acessibilidade[filtro].nota > 2` dentro de `simularChamadaAPI` |
| RN-05 | Un lugar coincide con los filtros de inclusión solo si satisface **todos** los seleccionados | `filtros.outras.every(f => local.inclusao[f])` |

### ⭐ Reglas de Valoración & Reseña

| # | Regla | Aplicación |
|---|------|-------------|
| RN-06 | No se puede enviar una reseña sin una valoración en estrellas | `if (currentLocalRating === 0) { alert(...); return; }` |
| RN-07 | No se puede enviar una reseña con texto vacío | `if (!texto.trim()) { alert(...); return; }` |
| RN-08 | Enviar una reseña incrementa el contador de gamificación "lugares valorados" del usuario | `gamificationStats.avaliacoes++` en el manejador de envío |
| RN-09 | La acción "confirmar accesibilidad" solo puede realizarse una vez por visita a la pantalla | `btnConfirmar.disabled = true` tras el primer clic |

### 🔄 Reglas de Actualización de Datos

| # | Regla | Aplicación |
|---|------|-------------|
| RN-10 | Una llamada a la API simulada que exceda 5 segundos debe fallar con un error de tiempo de espera | `Promise.race([fetchPromise, timeoutPromise])` en `simularChamadaAPI` |
| RN-11 | La pantalla de resultados debe mostrar siempre un indicador de carga durante la búsqueda simulada, y ocultarlo sin importar el resultado | `showLoader`/`hideLoader` envueltos en `try/catch/finally` |
| RN-12 | Volver a los resultados desde el detalle de un lugar debe redibujar el último conjunto obtenido sin volver a consultar la API simulada | `retornarParaResultados()` reutiliza `ultimosResultadosFiltrados` |

---

</details>

## ✅ Requisitos Funcionales

<details>
<summary>▶️ <strong>Haga clic para expandir / contraer esta sección</strong></summary>

| ID | Requisito | Prioridad | Estado |
|----|-------------|----------|--------|
| **RF-01** | El sistema debe presentar una barra de navegación inferior con destinos Inicio, Comunidad y Perfil | 🔴 Alta | ✅ Implementado |
| **RF-02** | El sistema debe permitir a los usuarios buscar lugares por texto libre | 🔴 Alta | ✅ Implementado |
| **RF-03** | El sistema debe simular la entrada de búsqueda por voz | 🟢 Baja | ✅ Implementado |
| **RF-04** | El sistema debe permitir filtrar por accesibilidad física, visual, auditiva o cognitiva | 🔴 Alta | ✅ Implementado |
| **RF-05** | El sistema debe permitir filtrar por etiquetas de inclusión vegano, sin gluten y LGBTQ+ friendly | 🟡 Media | ✅ Implementado |
| **RF-06** | El sistema debe permitir navegar por atajo de categoría (hotel, restaurante, transporte, atracción) | 🟡 Media | ✅ Implementado |
| **RF-07** | El sistema debe mostrar los resultados filtrados en un mapa interactivo con pines codificados por color | 🔴 Alta | ✅ Implementado |
| **RF-08** | El sistema debe mostrar los resultados filtrados como una lista accesible | 🔴 Alta | ✅ Implementado |
| **RF-09** | El sistema debe permitir alternar entre vista de mapa y lista en móvil, y mostrar ambas en escritorio | 🟡 Media | ✅ Implementado |
| **RF-10** | El sistema debe mostrar un indicador de carga mientras se obtienen los resultados | 🟡 Media | ✅ Implementado |
| **RF-11** | El sistema debe mostrar una pantalla de detalle por lugar con pestañas de accesibilidad por categoría | 🔴 Alta | ✅ Implementado |
| **RF-12** | El sistema debe mostrar fotos de verificación enviadas por la comunidad en la pestaña de accesibilidad física | 🟡 Media | ✅ Implementado |
| **RF-13** | El sistema debe permitir enviar una valoración de 1 a 5 estrellas y una reseña en texto libre | 🔴 Alta | ✅ Implementado |
| **RF-14** | El sistema debe permitir confirmar la visita a un lugar e incrementar su contador de confirmaciones | 🟡 Media | ✅ Implementado |
| **RF-15** | El sistema debe mostrar un feed de comunidad y permitir crear publicaciones con etiquetas opcionales | 🔴 Alta | ✅ Implementado |
| **RF-16** | El sistema debe permitir dar/quitar "me gusta" a una publicación de la comunidad | 🟢 Baja | ✅ Implementado |
| **RF-17** | El sistema debe permitir definir preferencias de prioridad de accesibilidad en el perfil | 🟡 Media | ✅ Implementado |
| **RF-18** | El sistema debe rastrear y mostrar contadores de gamificación (lugares valorados, rutas creadas) | 🟢 Baja | ✅ Implementado |
| **RF-19** | El sistema debe ofrecer un asistente de accesibilidad flotante con toggles de alto contraste, fuente ampliada y modo lectura | 🔴 Alta | ✅ Implementado |
| **RF-20** | El sistema debe ofrecer un toggle de modo voz simulado en el asistente | 🟢 Baja | ⚠️ Parcial (solo interfaz, sin comportamiento) |
| **RF-21** | El sistema debe persistir las preferencias del usuario y las estadísticas de gamificación entre recargas | 🟡 Media | ✅ Implementado |
| **RF-22** | El sistema debe permitir guardar y mostrar rutas de viaje | 🟢 Baja | ⚠️ Parcial (lista estática de ejemplo, sin flujo de crear/eliminar) |
| **RF-23** | El sistema debe mover el foco de teclado al encabezado de la pantalla activa al navegar | 🔴 Alta | ✅ Implementado |

---

</details>

## ⚡ Requisitos No Funcionales

<details>
<summary>▶️ <strong>Haga clic para expandir / contraer esta sección</strong></summary>

| ID | Categoría | Requisito | Objetivo |
|----|----------|-------------|--------|
| **RNF-01** | ⚡ Rendimiento | Latencia de respuesta de la API simulada | ~1,2 s de retraso simulado, tiempo de espera estricto de 5 s vía `Promise.race` |
| **RNF-02** | ♿ Accesibilidad | Objetivos táctiles interactivos | ≥ 44×44px (`min-width`/`min-height: 44px` en botones, toggles, elementos de nav) |
| **RNF-03** | ♿ Accesibilidad | Operabilidad de la valoración por estrellas | Totalmente operable por teclado y lector de pantalla vía `<input type="radio">` + `<label>` nativos |
| **RNF-04** | ♿ Accesibilidad | Transiciones de pantalla | Anuncia los cambios de contenido mediante la alternancia de `aria-hidden` y el movimiento explícito de foco |
| **RNF-05** | ♿ Accesibilidad | Retroalimentación en región viva | `aria-live="polite"` en resultados de lista, feed de comunidad y ambos overlays de carga |
| **RNF-06** | ♿ Accesibilidad | Controles solo con ícono | Todos los botones-ícono llevan `aria-label` (nav, búsqueda, filtros, FAB, cerrar modal) |
| **RNF-07** | ♿ Accesibilidad | Semántica de modal | El modal del asistente usa `role="dialog"` + `aria-modal="true"` + `aria-labelledby` |
| **RNF-08** | ♿ Accesibilidad | Adaptabilidad visual y cognitiva | Clases en tiempo real de alto contraste, fuente ampliada y modo lectura en el `body` |
| **RNF-09** | 📱 Responsividad | Puntos de quiebre de diseño | Mobile-first con `@media (min-width: 768px)` y `@media (min-width: 1024px)` en `style.css` |
| **RNF-10** | 🎨 Usabilidad | Estado de accesibilidad visual | Pines codificados por color (verde/amarillo/rojo) mapeados directamente a los niveles de valoración de accesibilidad física |
| **RNF-11** | 🧱 Mantenibilidad | Tamaño del código | JS en archivo único (772 líneas) y CSS (1199 líneas), sin herramientas de build que mantener |
| **RNF-12** | 🔐 Privacidad | Recolección de datos | Cero llamadas de red más allá del CDN y las solicitudes de tiles de Mapbox; sin analítica, sin telemetría |
| **RNF-13** | 💾 Persistencia | Durabilidad del estado del lado del cliente | Las preferencias del usuario y los contadores de gamificación sobreviven a las recargas vía `localStorage` |

---

</details>

## 🗄️ Modelo de Datos

<details>
<summary>▶️ <strong>Haga clic para expandir / contraer esta sección</strong></summary>

> [!NOTE]
> AcessoTrip **no tiene base de datos ni backend**. Todos los "registros" a continuación son objetos JavaScript simples mantenidos en variables de ámbito de módulo dentro de la IIFE de `js/scripts.js`, sembrados una vez al cargar y mutados en memoria durante la sesión de la página. Solo dos porciones de estado — preferencias del usuario y contadores de gamificación — se reflejan también en `localStorage` para sobrevivir a una recarga; todo lo demás (reseñas, nuevas publicaciones, conteos de verificación, "me gusta") se reinicia al actualizar.

### Diagrama Entidad-Relación

```mermaid
erDiagram
    LOCAL ||--o{ AVALIACAO : "tiene"
    LOCAL ||--o{ FOTO_USUARIO : "tiene"
    LOCAL ||--|| ACESSIBILIDADE : "valorado por categoría"
    LOCAL ||--o| INCLUSAO : "etiquetado con"
    USUARIO ||--o{ POST : "autora"
    USUARIO ||--|| PREFERENCIAS : "define"
    USUARIO ||--|| GAMIFICATION : "acumula"
    POST }o--o{ USUARIO : "con me gusta de (solo flag booleana)"

    LOCAL {
        string id "ej.: hotel1, museu1, restaurante1"
        string nome "nombre de visualización"
        string categoria "hotel | restaurante | transporte | turismo"
        string pin "green | yellow | red, define el color del marcador"
        string_array tags "palabras clave de búsqueda"
        float_array coords "[lng, lat] para Mapbox"
        int verificacoes "contador de confirmación de la comunidad, solo en memoria"
    }

    ACESSIBILIDADE {
        int nota_fisica "1-5"
        int nota_auditiva "1-5"
        int nota_visual "1-5"
        int nota_cognitiva "1-5"
        string resumo "resumen del usuario entre comillas por categoría"
        string_array itens "checklist de hechos concretos de accesibilidad"
    }

    AVALIACAO {
        int nota "1-5 estrellas"
        string texto "reseña en texto libre"
    }

    FOTO_USUARIO {
        string img "URL de la imagen (placeholder de Unsplash)"
        string legenda "leyenda de verificación, ej.: Rampa Verificada"
        string alt "texto alternativo accesible"
    }

    INCLUSAO {
        boolean vegano
        boolean glutenFree
        boolean lgbtFriendly
    }

    POST {
        string id "post<timestamp> para nuevas publicaciones"
        string autor "@handle"
        string data "cadena de marca temporal relativa"
        string texto "cuerpo de la publicación"
        string tags "cadena de hashtags sin procesar"
        int likes "contador"
        boolean liked "estado de me gusta de la sesión actual"
    }

    PREFERENCIAS {
        boolean altoContraste
        boolean fonteGrande
        boolean modoLeitura
        boolean fisica "flag de prioridad"
        boolean visual "flag de prioridad"
        boolean auditiva "flag de prioridad"
        boolean cognitiva "flag de prioridad"
        string ultimaView "mapa | lista"
    }

    GAMIFICATION {
        int avaliacoes "conteo de lugares valorados"
        int roteiros "conteo de rutas creadas"
    }
```

### Forma del Estado en Memoria

| Variable | Ámbito | Forma | Notas |
|----------|-------|-------|-------|
| `dbLocais` | array `const` de módulo | `Local[]`, 3 registros semilla (`hotel1`, `museu1`, `restaurante1`) | Lo más parecido a una "tabla"; filtrado en el sitio por `simularChamadaAPI` |
| `dbPosts` | array `let` de módulo | `Post[]`, 4 registros semilla | Mutado vía `unshift()` en nuevas publicaciones y mutación en el sitio en "me gusta" |
| `filtrosAtuais` | objeto `let` de módulo | `{ categoria, deficiencia, termo, outras: [] }` | La consulta activa pasada a `simularChamadaAPI` |
| `preferenciasUsuario` | objeto `let` de módulo | ver `PREFERENCIAS` arriba | Cargado/guardado vía `localStorage.getItem/setItem('acessoTripPreferencias', ...)` |
| `gamificationStats` | objeto `let` de módulo | `{ avaliacoes, roteiros }` | Cargado/guardado vía `localStorage.getItem/setItem('acessoTripGamification', ...)` |
| `ultimosResultadosFiltrados` | array `let` de módulo | `Local[]` | Caché del último conjunto de resultados obtenido, reutilizado por `retornarParaResultados()` |
| `currentLocalRating` | número `let` de módulo | `0-5` | Selección transitoria del widget de estrellas, reiniciada por `resetStarRating()` en cada visita al detalle |

### Claves de localStorage

| Clave | Escrita por | Contiene |
|-----|-----------|----------|
| `acessoTripPreferencias` | `salvarPreferencias()` | Objeto `preferenciasUsuario` serializado |
| `acessoTripGamification` | `salvarGamification()` | Objeto `gamificationStats` serializado |

---

</details>

## 🔄 Flujos del Sistema

<details>
<summary>▶️ <strong>Haga clic para expandir / contraer esta sección</strong></summary>

### Flujo Búsqueda → Resultados → Detalle → Valoración

```mermaid
sequenceDiagram
    autonumber
    participant U as 👤 Usuario
    participant UI as 📱 tela-inicial
    participant R as 🧭 abrirResultados
    participant API as 🔌 simularChamadaAPI
    participant DET as 📍 tela-local

    U->>UI: Escribe búsqueda / elige filtro
    UI->>R: clic en searchBtn o tecla Enter
    R->>R: showScreen('tela-resultados') + showLoader
    R->>API: simularChamadaAPI(filtrosAtuais)
    Note over API: setTimeout 1200ms de retraso simulado<br/>compite contra timeout de 5000ms
    API-->>R: resolve(locaisFiltrados)
    R->>R: renderizarLista + renderizarMapa
    R-->>U: hideLoader, resultados visibles
    U->>DET: Hace clic en un elemento de la lista o popup "Ver detalhes"
    DET->>DET: renderizarDetalheLocal(id) + showScreen('tela-local')
    U->>DET: Selecciona estrellas + escribe reseña + envía
    DET->>DET: apila avaliacoes, gamificationStats.avaliacoes++
    DET-->>U: alert "Avaliação enviada com sucesso!"
```

### Flujo de Creación de Publicación en la Comunidad

```mermaid
flowchart TD
    START([Usuario en tela-comunidade]) --> CLICK[Hace clic en "Criar novo post"]
    CLICK --> TOGGLE[formNovoPost.classList.toggle hidden]
    TOGGLE --> FILL[Usuario completa texto + etiquetas]
    FILL --> SUBMIT{Envía el formulario}
    SUBMIT -->|texto vacío| BLOCK([preventDefault, retorno sin acción])
    SUBMIT -->|texto presente| PUSH[dbPosts.unshift nuevo objeto de publicación]
    PUSH --> RENDER[renderizarComunidade reconstruye el feed]
    RENDER --> RESET[formNovoPost.reset + oculta + aria-expanded=false]
    RESET --> DONE([Nueva publicación visible en la parte superior del feed])

    style START fill:#1565C0,color:#fff
    style DONE fill:#2E7D32,color:#fff
    style BLOCK fill:#B71C1C,color:#fff
```

### Flujo del Asistente de Accesibilidad

```mermaid
stateDiagram-v2
    [*] --> Cerrado: carga de la página
    Cerrado --> Abierto: clic en fab-assistente
    Abierto --> Cerrado: clic en close-modal / clic en el fondo
    Abierto --> Abierto: toggle-contraste change → body.high-contrast + guarda
    Abierto --> Abierto: toggle-fonte change → body.large-font + guarda
    Abierto --> Abierto: toggle-leitura change → body.reading-mode + guarda
    Abierto --> Abierto: toggle-voz change → solo alert, no persistido
```

---

</details>

## 🔐 Seguridad

<details>
<summary>▶️ <strong>Haga clic para expandir / contraer esta sección</strong></summary>

### Controles Implementados

| Control | Implementación | Efecto |
|---------|---------------|--------|
| 🧳 **Aislamiento de ámbito** | Toda la aplicación envuelta en una IIFE | Evita la contaminación accidental del ámbito global o la colisión con otros scripts incrustados |
| 🧾 **Validación de formulario antes de mutar** | Los manejadores de envío de valoración y publicación comprueban entrada vacía antes de mutar `dbLocais`/`dbPosts` | Bloquea reseñas vacías/con valoración cero y publicaciones vacías de entrar en el estado |
| 🔒 **Sin manejo de credenciales** | Ningún formulario de login, campo de contraseña ni token de autenticación de ningún tipo en todo el código | Nada que filtrar — no hay superficie de autenticación que atacar |
| 🌐 **Superficie externa mínima** | Solo se contacta un origen de terceros: los servidores de CDN y tile/API de Mapbox | Huella de red pequeña y auditable |
| 🧼 **Sin uso de `eval`/constructor `Function`** | Confirmado ausente de `scripts.js` | Ningún vector de ejecución de código dinámico |

### Limitaciones de Seguridad Conocidas

> [!WARNING]
> Este es un prototipo de UX/UI, no una aplicación de producción. Los puntos siguientes son reales, no teóricos.

| Limitación | Riesgo | Camino de mitigación |
|------------|------|-----------------|
| 🔑 **Token de acceso Mapbox fijo en el código** | `mapboxgl.accessToken` es un token público literal confirmado directamente en `scripts.js` | Moverlo a una variable de entorno/archivo de configuración en tiempo de build, y rotar el token antes de cualquier uso en producción |
| 🌐 **Sin backend, sin autenticación** | Cada "usuario" es anónimo e indistinguible; cualquiera que abra el archivo puede publicar, valorar o confirmar como si fuera cualquier usuario | Requeriría un backend real con sesión/autenticación antes de ir más allá de un prototipo |
| 🧬 **Inyección de HTML no escapado vía template literal** | `renderizarLista`, `renderizarComunidade`, `renderizarDetalheLocal` interpolan datos (incluido el texto libre `post.texto` del formulario de nueva publicación) directamente en `innerHTML` | Sanitizar/escapar el texto proporcionado por el usuario o cambiar a asignación vía `textContent` antes de aceptar entradas de usuarios reales |
| 💾 **Lectura de `localStorage` no validada** | `carregarPreferencias()` llama a `JSON.parse(localStorage.getItem(...))` sin try/catch | Un valor corrupto o manipulado lanza una excepción no controlada y puede romper el arranque de la app; envolver en `try/catch` con un valor de reserva seguro |
| 📛 **Sin Política de Seguridad de Contenido** | `index.html` no define ninguna meta etiqueta de CSP | Añadir una CSP que restrinja las fuentes de script/style/connect a self + Mapbox para reducir el radio de impacto de las inyecciones |
| 🗺️ **Dependencia de mapa de terceros sin SRI** | Las etiquetas `<script>`/`<link>` de Mapbox no tienen atributos `integrity`/`crossorigin` | Añadir hashes de Subresource Integrity, o alojar localmente una build fija de Mapbox |
| 🧪 **Sin límites de longitud de entrada** | El texto de reseña, el texto de publicación y las etiquetas aceptan longitud arbitraria | Añadir límites de longitud en el cliente para reducir el riesgo de abuso/hinchazón del DOM antes de cualquier despliegue real |

---

</details>

## 🚀 Instalación & Ejecución

<details>
<summary>▶️ <strong>Haga clic para expandir / contraer esta sección</strong></summary>

### Prerrequisitos

```bash
# Cualquier navegador moderno (Chrome, Firefox, Edge, Safari) — no requiere instalación de runtime
# Opcional, solo si desea un servidor HTTP local en lugar de acceso vía file://:
node --version     # cualquier LTS reciente, necesario solo para `npx serve`
python3 --version  # cualquier Python 3.x, necesario solo para la opción http.server
```

No existe `package.json`, así que no hay nada que instalar con `npm install`.

### Build

```bash
# No hay paso de build. index.html, css/style.css y js/scripts.js
# se sirven tal cual; no ocurre transpilación, empaquetado ni minificación.
```

### Ejecución

```bash
# Opción A — abrir directamente (más simple, funciona para la mayoría de funciones)
# Doble clic en index.html, o:
start index.html          # Windows
open index.html            # macOS
xdg-open index.html        # Linux

# Opción B — servir vía HTTP (recomendado; algunos navegadores restringen
# el comportamiento de fetch/localStorage/module bajo orígenes file://)
npx serve .
# luego visite la URL http://localhost:3000 que se imprime

# Opción C — servidor estático incorporado de Python
python3 -m http.server 8000
# luego visite http://localhost:8000
```

> [!IMPORTANT]
> El mapa interactivo requiere un token de acceso Mapbox válido. La línea 5 de `js/scripts.js` establece `mapboxgl.accessToken` con un token público de demostración **fijo en el código**. Si el mapa no se renderiza o los tiles de Mapbox dejan de cargar, reemplace este valor por su propio token desde [account.mapbox.com](https://account.mapbox.com/) antes de ejecutar la aplicación.

### Recorrido de Uso

| Paso | Acción | Resultado |
|------|--------|--------|
| 1 | Cargar la aplicación | Aparece `tela-inicial`, el foco se mueve al `h1` |
| 2 | Escribir una búsqueda o tocar un filtro | Se dispara `abrirResultados()` |
| 3 | Esperar ~1,2s | La pantalla de resultados llena mapa + lista |
| 4 | Tocar un resultado | `tela-local` muestra el desglose completo de accesibilidad |
| 5 | Valorar y reseñar | La alerta confirma, el contador de gamificación se incrementa |
| 6 | Abrir la pestaña Comunidad | El feed carga tras un breve retraso simulado |
| 7 | Tocar el FAB 🤖 | El modal del asistente se abre con 4 toggles |

### Objetivos / Scripts

| Objetivo | Propósito |
|--------|---------|
| *(ninguno — sin `package.json`)* | Este proyecto no define scripts npm; use los comandos crudos anteriores |

### Configuración de Build

| Ajuste | Valor | Declarado en |
|---------|-------|-------------|
| Idioma del documento | `pt-BR` | `<html lang="pt-BR">` en `index.html` |
| Codificación de caracteres | `UTF-8` | `<meta charset="UTF-8">` |
| Viewport | `width=device-width, initial-scale=1.0` | `<meta name="viewport">` |
| Script/stylesheet de Mapbox | v2.14.1 fijado vía URL de CDN | `<head>` de `index.html` |

---

</details>

## 🧪 Pruebas Automatizadas

<details>
<summary>▶️ <strong>Haga clic para expandir / contraer esta sección</strong></summary>

> [!IMPORTANT]
> No existe **ninguna herramienta de prueba, test runner ni archivo de prueba en ningún lugar de este repositorio**. Sin `package.json`, sin `jest.config`, sin `playwright.config`, sin `cypress.json`, nada bajo un directorio `test/` o `__tests__/`. Esta sección documenta ese hecho con claridad y propone la suite que este proyecto debería tener.

### Arquitectura de Pruebas (Propuesta)

```mermaid
flowchart TB
    subgraph A11Y["♿ Auditorías de Accesibilidad (propuesto)"]
        AXE["axe-core\n─────────────\nEscaneo automatizado WCAG 2.1 AA\npor pantalla (aria-hidden=false)"]
    end
    subgraph E2E["🧭 Extremo a Extremo (propuesto)"]
        PW["Playwright / Cypress\n─────────────\nTransiciones de pantalla SPA\nflujos de filtro + búsqueda\nnavegación por teclado en la valoración"]
    end
    subgraph UNIT["🧩 Unitario (propuesto)"]
        JEST["Jest / Vitest\n─────────────\nlógica de filtro de simularChamadaAPI\nhelpers de persistencia en localStorage"]
    end

    UNIT --> E2E --> A11Y

    style A11Y fill:#1e3a5f,color:#fff
    style E2E fill:#1a3a1a,color:#fff
    style UNIT fill:#3a2a1a,color:#fff
```

### Archivos de Prueba Existentes

| Archivo | Estado |
|------|--------|
| *(ninguno encontrado)* | ⬜ Ausente |

### Ejecutando las Pruebas (Configuración Propuesta)

```bash
# Nada de esto existe todavía — esta es la configuración que habría que añadir:

# 1. Añadir un package.json e instalar las herramientas
npm init -y
npm install --save-dev @axe-core/playwright playwright vitest

# 2. Auditoría de accesibilidad por pantalla (ejemplo)
npx playwright test tests/a11y.spec.js

# 3. Pruebas unitarias para la lógica de filtro de la API simulada
npx vitest run tests/simularChamadaAPI.test.js
```

### Lista de Verificación de Aceptación Manual

| # | Escenario | Resultado esperado |
|---|----------|-----------------|
| 1 | Cargar `index.html` | `tela-inicial` es la única pantalla con `aria-hidden="false"` |
| 2 | Escribir un término de búsqueda, presionar Enter | La pantalla de resultados aparece tras el retraso simulado, solo lugares coincidentes |
| 3 | Tocar dos veces un único filtro de accesibilidad | El filtro se activa, luego se desactiva; la pantalla de resultados vuelve a consultar cada vez |
| 4 | Seleccionar dos filtros de inclusión | Solo aparecen lugares que satisfacen **ambos** |
| 5 | Abrir un lugar, enviar una reseña con 0 estrellas | La alerta bloquea el envío, ningún estado se muta |
| 6 | Enviar una reseña válida | `gamificationStats.avaliacoes` se incrementa, visible en `tela-perfil` |
| 7 | Tocar "confirmar accesibilidad" dos veces | El segundo toque no tiene efecto (el botón se deshabilita tras el primero) |
| 8 | Crear una publicación de comunidad con texto vacío | El formulario no se envía, el feed no cambia |
| 9 | Crear una publicación de comunidad con texto | La nueva publicación aparece en la parte superior con autor `@Você (Colaborador)` |
| 10 | Activar alto contraste, recargar la página | El estado del toggle se restaura desde `localStorage` |
| 11 | Redimensionar por debajo/encima de 1024px en la pantalla de resultados | El diseño alterna entre vista única alternable y lado a lado |
| 12 | Navegar por la valoración en estrellas solo con teclado | Cada estrella es enfocable y seleccionable sin ratón |

---

</details>

## 📊 Métricas & Monitoreo

<details>
<summary>▶️ <strong>Haga clic para expandir / contraer esta sección</strong></summary>

### Métricas del Código

| Métrica | Valor |
|--------|-------|
| Archivos HTML | 1 (`index.html`, 246 líneas) |
| Archivos CSS | 1 (`css/style.css`, 1199 líneas) |
| Archivos JavaScript | 1 (`js/scripts.js`, 772 líneas) |
| Pantallas simuladas | 5 (`tela-inicial`, `tela-resultados`, `tela-local`, `tela-comunidade`, `tela-perfil`) |
| Lugares simulados de ejemplo | 3 (`hotel1`, `museu1`, `restaurante1`) |
| Publicaciones de comunidad de ejemplo | 4 |
| Custom properties CSS (`:root`) | 12 |
| Puntos de quiebre responsivos CSS | 2 (768px, 1024px) |
| Artefactos de investigación UX | 6 PNGs (3 personas, 3 mapas de recorrido) |
| Dependencias externas en runtime | 1 (Mapbox GL JS v2.14.1, vía CDN) |
| Dependencias de build | 0 (sin `package.json`) |

### Señales de Runtime

| Señal | Origen | Dónde observar |
|--------|--------|-------------------|
| Solicitud/respuesta de la API simulada | `console.log` en `simularChamadaAPI` | Consola de DevTools del navegador |
| Errores de la API simulada | `console.error` en `simularChamadaAPI` y en los bloques catch de `abrirResultados`/`abrirComunidade` | Consola de DevTools del navegador |
| Errores de pantalla no encontrada | `console.error` en `showScreen` | Consola de DevTools (solo si un `data-target` no coincide con un id de elemento) |
| Preferencias persistidas | Inspección de `localStorage` | DevTools → Application → Local Storage → `acessoTripPreferencias` / `acessoTripGamification` |
| Ciclo de vida de renderizado del mapa | Eventos internos propios de Mapbox GL | Pestaña Network de DevTools (solicitudes de tiles a `api.mapbox.com`) |

### Comandos de Diagnóstico Útiles

```bash
# Contar líneas por archivo de código fuente
wc -l index.html css/style.css js/scripts.js

# Buscar todo id de DOM referenciado en scripts.js (comprobación de cableado)
grep -oE "getElementById\('[^']+'\)" js/scripts.js | sort -u

# Confirmar que no existen herramientas de build
ls package.json 2>/dev/null || echo "package.json no presente"
```

### Tabla de Estado Estandarizada

| Código | Significado | Dónde se usa |
|------|---------|------------|
| `RESULT_OK` (implícito, `resolve`) | La API simulada devolvió un array filtrado | Rama de fetch de `simularChamadaAPI` |
| `TIMEOUT_ERROR` (implícito, `reject`) | La API simulada superó 5000ms | Rama de timeout de `simularChamadaAPI` |
| `aria-hidden="false"` | Pantalla activa/visible | Cualquier elemento `.screen` |
| `aria-hidden="true"` | Pantalla inactiva/oculta o modal cerrado | Cualquier `.screen` o `#modal-assistente` |
| Guardia `RESULT_OK` de reseña | `currentLocalRating > 0 && texto.trim()` | Manejador de envío de la valoración por estrellas |

---

</details>

## ⚠️ Limitaciones Conocidas

<details>
<summary>▶️ <strong>Haga clic para expandir / contraer esta sección</strong></summary>

> [!IMPORTANT]
> Este proyecto es un prototipo didáctico de UX/UI construido para demostrar un proceso de Diseño Centrado en el Usuario y patrones de front-end accesibles. Intencionalmente no tiene backend, no tiene capa de persistencia más allá de `localStorage`, y no tiene suite de pruebas automatizadas.

| Categoría | Problema | Estado |
|----------|-------|--------|
| 🔌 **Sin backend real** | `simularChamadaAPI()` es un mock fijo en memoria; no hay servidor, base de datos ni API de red para los datos de la aplicación | ➕ Intencional |
| 💾 **Persistencia parcial** | Solo las preferencias y los contadores de gamificación sobreviven a una recarga; las reseñas, nuevas publicaciones, "me gusta" y conteos de confirmación se reinician al actualizar | ⚠️ Abierto |
| 🔑 **Token de Mapbox fijo en el código** | Un token público de demostración está confirmado directamente en `scripts.js` | ⚠️ Abierto |
| 🧪 **Sin pruebas automatizadas** | Ningún test runner, archivo de prueba o configuración de CI en ningún lugar del repositorio | ⚠️ Abierto |
| 🌍 **Sin internacionalización** | Todo el texto de la interfaz es portugués brasileño fijo; los tres archivos README son la única superficie multilingüe | ➕ Intencional (alcance de prototipo) |
| 🎙️ **Búsqueda/modo de voz simulados** | Tanto `#speech-btn` como `#toggle-voz` solo simulan el comportamiento vía `alert()` y una cadena fija; no se usa ninguna API real de reconocimiento de voz | ➕ Intencional |
| 🗺️ **Datos de lugares solo de muestra** | Solo existen 3 lugares semilla, todos con fotos de marcador de posición de Unsplash | ➕ Intencional (alcance de prototipo) |
| 📁 **Lista estática de "rutas guardadas"** | `#saved-routes-list` muestra dos elementos `<li>` fijos; no hay flujo de crear/editar/eliminar | ⚠️ Abierto |
| 🧬 **Interpolación de HTML no escapado** | Varias funciones `renderizar*()` inyectan datos en `innerHTML` sin sanitización | ⚠️ Abierto |
| 📄 **README duplicado remanente** | `root/README.md` es un borrador remanente en estilo HTML de la visión general del proyecto, no referenciado por la aplicación y fuera del conjunto de documentación estandarizado | ➕ Intencional (dejado intacto según la política de documentación) |
| 🌐 **Sin soporte offline/PWA** | Ningún service worker, ningún manifest; la aplicación requiere acceso a la red para que los tiles de Mapbox rendericen la vista de mapa | ⚠️ Abierto |
| ⌨️ **Sin verificación automatizada de a11y** | Las afirmaciones de accesibilidad (uso de ARIA, objetivos táctiles, operabilidad por teclado) están implementadas pero nunca se verifican automáticamente (p. ej. vía axe-core) | ⚠️ Abierto |

> [!TIP]
> El siguiente paso de mayor valor es añadir una **suite de pruebas de accesibilidad con axe-core** ejecutada contra cada una de las 5 pantallas (alternando `aria-hidden` para simular la navegación) — la propuesta de valor completa de este proyecto es la accesibilidad, pero hoy solo se verifica mediante inspección manual.

</details>

---

<div align="center">

---

### ♿ AcessoTrip

*Diseñe con la persona que más lo necesita, no para ella.*

![HTML5](https://img.shields.io/badge/Construido%20con-HTML5-E34F26?style=flat-square&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/Estilizado%20con-CSS3-1572B6?style=flat-square&logo=css3&logoColor=white)
![Vanilla JS](https://img.shields.io/badge/Impulsado%20por-Vanilla%20JS-F7DF1E?style=flat-square&logo=javascript&logoColor=black)
![Mapbox](https://img.shields.io/badge/Mapeado%20con-Mapbox%20GL%20JS-000000?style=flat-square&logo=mapbox&logoColor=white)
![DCU](https://img.shields.io/badge/Método-Diseño%20Centrado%20en%20el%20Usuario-8B5CF6?style=flat-square)

<br/>

```
"La accesibilidad no es una función para añadir después.
 Es la pregunta que toda decisión de diseño debe responder primero."
```

</div>
