<div align="center">

**🌐 Choose Language / Selecione o Idioma / Elija el Idioma**

[![🇺🇸 English](https://img.shields.io/badge/🇺🇸%20English-README.md-005CA5?style=for-the-badge)](README.md)&nbsp;&nbsp;&nbsp;[![🇧🇷 Português](https://img.shields.io/badge/🇧🇷%20Português-Atual-009C3B?style=for-the-badge)](README_PT.md)&nbsp;&nbsp;&nbsp;[![🇪🇸 Español](https://img.shields.io/badge/🇪🇸%20Español-README__ES.md-C60B1E?style=for-the-badge)](README_ES.md)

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
             Um Protótipo de UX/UI de Turismo Acessível Centrado no Usuário
```

---

[![HTML5](https://img.shields.io/badge/HTML5-Semântico-E34F26?style=for-the-badge&logo=html5&logoColor=white)](https://developer.mozilla.org/docs/Web/HTML)
[![CSS3](https://img.shields.io/badge/CSS3-Custom%20Properties-1572B6?style=for-the-badge&logo=css3&logoColor=white)](https://developer.mozilla.org/docs/Web/CSS)
[![JavaScript](https://img.shields.io/badge/JavaScript-ES6+%20(Vanilla)-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)](https://developer.mozilla.org/docs/Web/JavaScript)
[![Mapbox GL JS](https://img.shields.io/badge/Mapbox%20GL%20JS-v2.14.1-000000?style=for-the-badge&logo=mapbox&logoColor=white)](https://docs.mapbox.com/mapbox-gl-js/)
[![Sem Build](https://img.shields.io/badge/Etapa%20de%20Build-Nenhuma-8B5CF6?style=for-the-badge)]()
[![Status](https://img.shields.io/badge/Status-Protótipo%20Funcional-10B981?style=for-the-badge)]()
[![Acessibilidade](https://img.shields.io/badge/Foco-WCAG%202.1-005A9C?style=for-the-badge)]()

<br/>

> **Um protótipo de turismo acessível, mobile-first, onde pessoas com deficiência planejam, filtram e avaliam**
> destinos de viagem por critérios de acessibilidade física, visual, auditiva e cognitiva.

<br/>

![Telas](https://img.shields.io/badge/Telas-5-3DDC84?style=flat-square)
![Linhas JS](https://img.shields.io/badge/JavaScript-772%20linhas-F7DF1E?style=flat-square)
![Linhas CSS](https://img.shields.io/badge/CSS-1199%20linhas-1572B6?style=flat-square)
![Personas](https://img.shields.io/badge/Personas%20UX-3-8B5CF6?style=flat-square)
![Dependências](https://img.shields.io/badge/Dependências%20em%20Runtime-1%20(Mapbox%20CDN)-FF6B35?style=flat-square)

</div>

---

## 📑 Índice

<details>
<summary>▶️ <strong>Clique para expandir / recolher esta seção</strong></summary>

<table>
<tr>
<td valign="top" width="50%">

**🏗️ Sistema**
- [Visão Geral](#-visão-geral)
- [Arquitetura do Sistema](#️-arquitetura-do-sistema)
- [Stack Tecnológica](#️-stack-tecnológica)
- [Padrões de Projeto](#-padrões-de-projeto-aplicados)
- [Estrutura do Projeto](#-estrutura-do-projeto)

**📦 Módulos**
- [Roteador de Navegação](#-roteador-de-navegação--tela-inicial--tela-comunidade--tela-perfil)
- [Tela Inicial — Busca & Filtros](#-tela-inicial--busca--filtros-tela-inicial)
- [Tela de Resultados — Mapa & Lista](#️-tela-de-resultados--alternância-mapalista-tela-resultados)
- [Detalhe do Local & Avaliação](#-detalhe-do-local--avaliação-tela-local)
- [Feed de Comunidade](#-feed-de-comunidade-tela-comunidade)
- [Perfil & Preferências](#-perfil--preferências-tela-perfil)
- [Assistente de Acessibilidade](#️-assistente-de-acessibilidade-modal)

</td>
<td valign="top" width="50%">

**💼 Negócio**
- [Regras de Negócio](#-regras-de-negócio)
- [Requisitos Funcionais](#-requisitos-funcionais)
- [Requisitos Não Funcionais](#-requisitos-não-funcionais)

**📐 Design**
- [Modelo de Dados](#️-modelo-de-dados)
- [Fluxos do Sistema](#-fluxos-do-sistema)
- [Fluxo Busca → Detalhe → Avaliação](#fluxo-busca--resultados--detalhe--avaliação)
- [Fluxo de Post na Comunidade](#fluxo-de-criação-de-post-na-comunidade)
- [Fluxo do Assistente de Acessibilidade](#fluxo-do-assistente-de-acessibilidade)

**🔐 Segurança & Operação**
- [Segurança](#-segurança)
- [Instalação & Execução](#-instalação--execução)
- [Testes Automatizados](#-testes-automatizados)
- [Métricas & Monitoramento](#-métricas--monitoramento)
- [Limitações Conhecidas](#️-limitações-conhecidas)

</td>
</tr>
</table>

---

</details>

## 🌟 Visão Geral

<details>
<summary>▶️ <strong>Clique para expandir / recolher esta seção</strong></summary>

**AcessoTrip** é um protótipo de UX/UI de alta fidelidade, somente front-end, para turismo acessível. Ele ataca um problema real e bem documentado: pessoas com deficiência frequentemente encontram "rampas falsas", banheiros indevidamente rotulados como adaptados, sites de reserva hostis a leitores de tela e conteúdo de viagem sem legendas. O AcessoTrip é um protótipo de página única (`index.html`, `css/style.css`, `js/scripts.js`) que demonstra como um aplicativo de viagem colaborativo, acessível por concepção, poderia ser estruturado, sem backend e sem ferramentas de build.

O projeto foi construído com um processo de **Design Centrado no Usuário (DCU)**. Antes de qualquer linha de código, a equipe de design produziu três personas e suas jornadas de usuário (`Persona1.png`–`Persona3.png`, `Jornada1.png`–`Jornada3.png`, presentes na raiz do repositório) para fundamentar cada decisão de interface em uma necessidade de acessibilidade real, e não genérica. O protótipo resultante implementa cinco telas simuladas, um mapa colaborativo Mapbox com pins de acessibilidade codificados por cor, uma avaliação por cinco estrelas acessível construída com inputs de rádio, e um assistente de acessibilidade flutuante que alterna, em tempo real, os modos alto contraste, fonte ampliada e leitura simplificada.

Do ponto de vista arquitetural, toda a aplicação vive dentro de uma única IIFE em `js/scripts.js`. A navegação entre telas é simulada (sem roteamento real, sem recarregamento de página) alternando o atributo `aria-hidden` em cinco elementos `<main class="screen">`, e um backend simulado, `simularChamadaAPI()`, devolve resultados filtrados de forma assíncrona com um atraso artificial de 1,2 segundo e uma proteção de timeout de 5 segundos construída sobre `Promise.race`.

### 🎯 Objetivos do Sistema

| Objetivo | Descrição |
|-----------|-------------|
| ♿ **Filtragem Centrada em Acessibilidade** | Permitir filtrar locais por avaliações de acessibilidade física, visual, auditiva e cognitiva |
| 🌈 **Filtragem de Inclusão** | Sobrepor filtros sociais/alimentares (vegano, sem glúten, LGBTQ+ friendly) aos filtros de acessibilidade |
| 🗺️ **Mapa Colaborativo** | Exibir locais avaliados como pins codificados por cor (verde/amarelo/vermelho) em um mapa Mapbox |
| ⭐ **Avaliações Confiáveis e Acessíveis** | Coletar avaliações por estrelas via um widget baseado em rádio, acessível por teclado e leitor de tela |
| 🤝 **Rede de Confiança Comunitária** | Permitir publicar e curtir posts da comunidade descrevendo experiências reais de acessibilidade |
| 🛠️ **Assistente de Acessibilidade em Tempo Real** | Oferecer sob demanda os modos alto contraste, fonte ampliada e leitura simplificada via botão flutuante |
| 📱 **Layout Híbrido Responsivo** | Apresentar um "cartão de app" mobile único que se reorganiza em layout desktop lado a lado a partir de 1024px |
| 🧪 **Camada de Dados Simulada e Resiliente** | Simular uma API assíncrona com latência realista e timeout rígido, para que a UI nunca trave |

---

</details>

## 🏗️ Arquitetura do Sistema

<details>
<summary>▶️ <strong>Clique para expandir / recolher esta seção</strong></summary>

### Diagrama de Módulos

```mermaid
flowchart TB
    subgraph UI["📱  CAMADA DE INTERFACE"]
        direction LR
        HTML["🪟 index.html\n─────────────\n.app-container\nmain-nav (3 botões)\n5x main.screen\nmodal-assistente"]
        CSS["🎨 css/style.css\n─────────────\nCustom properties :root\nlayout mobile-first\nsobrescritas high-contrast/\nlarge-font/reading-mode"]
    end

    subgraph CORE["🏛️  IIFE DA APLICAÇÃO  (js/scripts.js)"]
        ROUTER["🧭 showScreen()\n─────────────────────\nAlterna aria-hidden\nAtualiza document.title\nMove foco para h1/h2"]
        STATE["📦 Estado em memória\n─────────────\nfiltrosAtuais\npreferenciasUsuario\ngamificationStats\ncurrentLocalRating"]
        API["🔌 simularChamadaAPI()\n────────────\nPromise.race\nAtraso simulado de 1.2s\nProteção de timeout 5s"]
        RENDER["🖼️ renderizar*()\n────────────\nrenderizarLista\nrenderizarMapa\nrenderizarDetalheLocal\nrenderizarComunidade"]
    end

    subgraph DATA["🗄️  DADOS SIMULADOS  (no arquivo)"]
        LOCAIS[("dbLocais[]\n3 locais de exemplo\navaliações por tipo de deficiência")]
        POSTS[("dbPosts[]\n4 posts de exemplo")]
        LS[("localStorage\nacessoTripPreferencias\nacessoTripGamification")]
    end

    subgraph EXT["🌐  EXTERNO"]
        MAPBOX["🗺️ Mapbox GL JS v2.14.1\n─────────────\nScript + stylesheet via CDN\nToken de demonstração fixo"]
    end

    HTML -->|"event listeners"| ROUTER
    CSS -.->|"alternância de classes"| HTML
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

### Camadas de Arquitetura

```mermaid
flowchart LR
    subgraph L1["📱 Estrutura"]
        A1["index.html\n5 telas + nav + modal"]
    end
    subgraph L2["🎨 Tematização"]
        B1["style.css\nVariáveis CSS + media queries"]
    end
    subgraph L3["🧭 Roteador SPA + API Simulada"]
        C1["scripts.js\nshowScreen + simularChamadaAPI"]
    end
    subgraph L4["🗺️ Integração de Mapa"]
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

## 🛠️ Stack Tecnológica

<details>
<summary>▶️ <strong>Clique para expandir / recolher esta seção</strong></summary>

<table>
<thead>
<tr>
<th>Camada</th>
<th>Tecnologia</th>
<th>Versão</th>
<th>Propósito</th>
</tr>
</thead>
<tbody>
<tr>
<td rowspan="2"><strong>🧱 Estrutura</strong></td>
<td>HTML5</td>
<td>Living Standard</td>
<td>Marcação semântica: <code>&lt;main&gt;</code>, <code>&lt;nav&gt;</code>, <code>&lt;section&gt;</code>, <code>&lt;fieldset&gt;</code>, papéis ARIA</td>
</tr>
<tr>
<td>index.html</td>
<td>246 linhas</td>
<td>Shell de arquivo único hospedando as 5 telas simuladas</td>
</tr>
<tr>
<td rowspan="3"><strong>🎨 Apresentação</strong></td>
<td>CSS3 (vanilla)</td>
<td>—</td>
<td>Layout mobile-first, sem pré-processador, sem framework</td>
</tr>
<tr>
<td>CSS Custom Properties</td>
<td><code>:root</code></td>
<td>Tokens de tema: <code>--cor-primaria</code>, <code>--cor-sucesso</code>, <code>--cor-alerta</code>, <code>--cor-erro</code>, <code>--cor-inclusao</code></td>
</tr>
<tr>
<td>css/style.css</td>
<td>1199 linhas</td>
<td>Inclui breakpoints <code>@media (min-width: 768px)</code> e <code>@media (min-width: 1024px)</code>, além de sobrescritas <code>.high-contrast</code> / <code>.large-font</code> / <code>.reading-mode</code></td>
</tr>
<tr>
<td rowspan="3"><strong>🧠 Lógica</strong></td>
<td>JavaScript (ES6+, vanilla)</td>
<td>—</td>
<td>Sem transpilador, sem bundler, sem framework</td>
</tr>
<tr>
<td>js/scripts.js</td>
<td>772 linhas</td>
<td>Uma única IIFE: roteador SPA, API simulada, renderização DOM, wiring de eventos</td>
</tr>
<tr>
<td>Web Storage API</td>
<td>—</td>
<td>Chaves de <code>localStorage</code> <code>acessoTripPreferencias</code> e <code>acessoTripGamification</code></td>
</tr>
<tr>
<td rowspan="2"><strong>🗺️ Mapeamento</strong></td>
<td>Mapbox GL JS</td>
<td>v2.14.1</td>
<td>Mapa interativo, elementos de marcador customizados, popups — carregado via CDN `&lt;script&gt;`/`&lt;link&gt;` em <code>index.html</code></td>
</tr>
<tr>
<td>Token de acesso Mapbox</td>
<td>—</td>
<td>Token público de demonstração fixo em <code>scripts.js</code> (<code>mapboxgl.accessToken = 'pk.eyJ1...'</code>) — ver seção Segurança</td>
</tr>
<tr>
<td><strong>📦 Ferramental de build</strong></td>
<td>Nenhum</td>
<td>—</td>
<td>Sem <code>package.json</code>, sem bundler, sem etapa de transpilação; a aplicação roda ao abrir <code>index.html</code> diretamente</td>
</tr>
</tbody>
</table>

---

</details>

## 🎨 Padrões de Projeto Aplicados

<details>
<summary>▶️ <strong>Clique para expandir / recolher esta seção</strong></summary>

| Padrão | Onde | Justificativa |
|---------|-------|-----------|
| 🧳 **Encapsulamento Módulo / IIFE** | Todo o arquivo `js/scripts.js` é envolto em `(() => { 'use strict'; ... })();` | Mantém toda variável e função fora do escopo global; nenhum vazamento de globais |
| 🧭 **Roteamento SPA via `aria-hidden`** | `showScreen(screenId, title)` | Simula navegação sem recarregar a página, alternando `aria-hidden` em elementos `.screen`, ocultando conteúdo visualmente (via CSS) e semanticamente para tecnologia assistiva |
| 🚦 **Chamada Assíncrona com Guarda de Corrida** | `simularChamadaAPI()` usando `Promise.race([fetchPromise, timeoutPromise])` | Garante que quem chama nunca espere indefinidamente; um `timeoutPromise` de 5s sempre vence se `fetchPromise` travar |
| 🛡️ **Guarda Try/Catch/Finally do Loader** | `abrirResultados()`, `abrirComunidade()` | `finally { hideLoader(...) }` garante que o spinner seja fechado mesmo quando a API simulada rejeita |
| ⭐ **Avaliação Acessível Baseada em Rádio** | `<fieldset>` `#star-rating-input` + rádios ocultos + `<label>` estilizados | Seleção de estrelas funciona com teclado e leitor de tela, ao contrário de widgets de estrela guiados por clique em `<div>`/`<span>` |
| 🗂️ **Armazenamento Declarativo de Dados Simulados** | `dbLocais[]`, `dbPosts[]` (`let`/`const` no escopo do módulo) | Age como um "banco de dados" em memória que `simularChamadaAPI()` filtra e muta, substituindo um backend real |
| 🎚️ **Alternância de Classe CSS Guiada por Estado** | `body.classList.toggle('high-contrast'|'large-font'|'reading-mode', checked)` | Os toggles do Assistente de Acessibilidade aplicam uma classe no nível do `body`; todas as sobrescritas ficam em `style.css`, sem estilos inline |
| 🧩 **Padrão de Painel de Abas** | `.accessibility-tabs` + `.tab-content` em `tela-local` | Um `role="tabpanel"` por categoria de deficiência (física/auditiva/visual/cognitiva), apenas um visível por vez |
| 🔁 **Renderização Delegada de Lista de Cartões** | `renderizarLista()`, `renderizarComunidade()` | Reconstrói o `innerHTML`/filhos de um container a partir do array de dados atual a cada mudança de estado, em vez de aplicar patches em nós individuais |
| 💾 **Estado de Visualização Persistido via Web Storage** | `salvarPreferencias()`, `carregarPreferencias()`, `salvarGamification()` | Preferências do usuário (última visualização mapa/lista, toggles de acessibilidade, prioridades) e contadores de gamificação sobrevivem a recarregamentos via `localStorage` |

---

</details>

## 📁 Estrutura do Projeto

<details>
<summary>▶️ <strong>Clique para expandir / recolher esta seção</strong></summary>

```
projeto_ux_ui/
│
├── 📄 index.html                # 🏠 Shell de arquivo único — nav, 5 telas, FAB, modal do assistente (246 linhas)
│
├── 📂 css/
│   └── 📄 style.css             # 🎨 Toda a estilização — tokens :root, layout, breakpoints, sobrescritas de a11y (1199 linhas)
│
├── 📂 js/
│   └── 📄 scripts.js            # 🧠 Toda a lógica da aplicação em uma IIFE — roteador, API simulada, renderização (772 linhas)
│
├── 🖼️ Persona1.png              # 👩‍🦽 Pesquisa UX: persona Mariana (cadeirante)
├── 🖼️ Persona2.png              # 👨‍🦯 Pesquisa UX: persona Eduardo (deficiente visual)
├── 🖼️ Persona3.png              # 👩‍🦻 Pesquisa UX: persona Ana Luiza (deficiente auditiva)
├── 🖼️ Jornada1.png              # 🗺️ Pesquisa UX: mapa de jornada de Mariana
├── 🖼️ Jornada2.png              # 🗺️ Pesquisa UX: mapa de jornada de Eduardo
├── 🖼️ Jornada3.png              # 🗺️ Pesquisa UX: mapa de jornada de Ana Luiza
│
├── 📂 root/
│   └── 📄 README.md             # ⚠️ Rascunho duplicado remanescente — não faz parte da aplicação servida, deixado intacto
│
├── 📄 .gitignore                # Regras de exclusão do Git
│
├── 📄 README.md                 # 🇺🇸 Inglês (primário)
├── 📄 README_PT.md              # 🇧🇷 Português
└── 📄 README_ES.md              # 🇪🇸 Espanhol
```

> [!NOTE]
> Não existe `package.json`, `node_modules/`, configuração de bundler ou configuração de test runner em nenhum lugar do repositório. A única dependência externa em tempo de execução é o pacote Mapbox GL JS via CDN, referenciado diretamente em `index.html`.

---

</details>

## 📦 Módulos do Sistema

<details>
<summary>▶️ <strong>Clique para expandir / recolher esta seção</strong></summary>

### 🧭 Roteador de Navegação — `tela-inicial` / `tela-comunidade` / `tela-perfil`

O `<nav class="main-nav">` inferior contém três botões (`data-target="tela-inicial|tela-comunidade|tela-perfil"`). O manipulador compartilhado roteia via `showScreen()`, com `tela-comunidade` e `tela-perfil` passando primeiro por seus próprios carregadores assíncronos.

| Responsabilidade | Implementação |
|-----------------|----------------|
| Visibilidade de tela | `showScreen(screenId, title)` define `aria-hidden="true"` em todos os nós `.screen`, depois `"false"` no alvo |
| Gestão de foco | Move o foco para o primeiro `h1`/`h2` da tela alvo via `tabindex="-1"` + `.focus()` |
| Sincronização de título | Atualiza `document.title` para `AcessoTrip - ${title}` |
| Destaque de nav ativo | Alterna `.active` no `.nav-btn` correspondente via comparação de `dataset.target` |
| Roteamento de voltar | Elementos `.back-btn` roteiam via `data-target`; `tela-resultados` usa `retornarParaResultados()` para redesenhar em vez de refazer a busca |

---

### 🏠 Tela Inicial — Busca & Filtros (`tela-inicial`)

A tela inicial combina busca em texto livre, busca por voz simulada, quatro filtros de acessibilidade e três filtros de inclusão.

| Elemento | Seletor | Comportamento |
|---------|----------|----------|
| Campo de busca | `#search-bar` | `keyup` no `Enter` dispara `abrirResultados()` |
| Botão de busca | `#search-btn` | Clique dispara `abrirResultados()` |
| Busca por voz | `#speech-btn` | Simulada: mostra um `alert`, aguarda 1s, injeta `"hotel acessível em gramado"` na busca, depois chama `abrirResultados()` |
| Filtros de acessibilidade | `.filter-btn[data-filter]` | Alternância de seleção única entre `fisica`/`visual`/`auditiva`/`cognitiva`; define `filtrosAtuais.deficiencia` e limpa categoria/termo/outros filtros |
| Filtros de inclusão | `.filter-btn-other[data-filter]` | Alternância multi-seleção entre `vegano`/`glutenFree`/`lgbtFriendly`; empilhado em `filtrosAtuais.outras[]` |
| Atalhos de categoria | `.category-btn[data-categoria]` | `hotel`/`restaurante`/`transporte`/`turismo`; reseta os demais filtros e define `filtrosAtuais.categoria` |

---

### 🗺️ Tela de Resultados — Alternância Mapa/Lista (`tela-resultados`)

Renderiza a saída de `simularChamadaAPI()` de duas formas preparadas simultaneamente, uma visível por vez no mobile.

| Elemento | Função | Comportamento |
|---------|----------|----------|
| `#btn-mapa` / `#btn-lista` | `alternarView(view)` | Em viewports < 1024px, mostra exatamente um de `#map-view` / `#list-view`; em ≥ 1024px ambos aparecem lado a lado e o toggle vira apenas um salvamento de estado de view |
| `#mapbox-map` | `renderizarMapa(locais)` | Cria de forma preguiçosa uma instância `mapboxgl.Map`, limpa/reconstrói `Marker`s por resultado, colore cada pin via `var(--cor-sucesso|alerta|erro)` mapeado a partir de `local.pin`, e chama `map.fitBounds()` |
| `#list-view-container` | `renderizarLista(locais)` | Constrói cartões `<li role="button" tabindex="0">` com avaliação média em estrelas, resumo truncado de acessibilidade física e uma tag de categoria; suporta ativação via tecla `Enter` |
| `#resultados-loading` | `showLoader`/`hideLoader` | Spinner `aria-live="polite"` mostrado durante os ~1,2s de latência simulada |

---

### 📍 Detalhe do Local & Avaliação (`tela-local`)

Mostra por completo um item de `dbLocais`: galeria de fotos, avaliação agregada, tags de inclusão, quatro abas de acessibilidade, um contador de "confirmar acessibilidade" e o formulário de avaliação.

| Elemento | Função | Comportamento |
|---------|----------|----------|
| `.accessibility-tabs` / `.tab-content` | Manipuladores inline de clique nas abas | Apenas uma entre `tab-fisica`/`tab-auditiva`/`tab-visual`/`tab-cognitiva` fica visível por vez |
| `#confirm-access-btn` | Manipulador inline de clique | Incrementa `local.verificacoes`, desabilita a si mesmo e atualiza o próprio rótulo para `✅ Confirmado! (N confirmações)` |
| `#star-rating-input` (5 rádios) | `resetStarRating()`, listener de `change` | Widget de estrelas acessível; `currentLocalRating` acompanha o `value` do rádio marcado |
| `#submit-avaliacao-btn` | Manipulador inline de clique | Valida nota > 0 e texto não vazio, empilha `{ nota, texto }` em `local.avaliacoes[]`, incrementa `gamificationStats.avaliacoes`, persiste via `salvarGamification()`, e renderiza novamente a tela |
| `renderizarDetalheLocal(id)` | — | Reconstrói toda a tela de detalhe a partir de `dbLocais.find(l => l.id === id)`, incluindo fotos enviadas pela comunidade na aba física |

---

### 💬 Feed de Comunidade (`tela-comunidade`)

Um feed social apoiado no array em memória `dbPosts[]`, carregado por um atraso simulado de 500ms (`fakeDelay`).

| Elemento | Função | Comportamento |
|---------|----------|----------|
| `#btn-novo-post` / `#form-novo-post` | Manipulador inline de clique | Alterna a visibilidade do formulário de composição e `aria-expanded` |
| Envio de post | Listener de `submit` de `formNovoPost` | Previne o padrão, valida texto não vazio, faz `unshift()` de um novo objeto de post (`id: post${Date.now()}`, autor `@Você (Colaborador)`, timestamp `Agora mesmo`) em `dbPosts`, depois renderiza novamente e reseta o formulário |
| `.like-btn` | `handleLikePost(e)` | Alterna `post.liked` e incrementa/decrementa `post.likes`, atualizando a classe `.liked` do botão e a contagem visível |
| `renderizarComunidade()` | — | Ordena os posts (com viés de recência checando `'Agora'` em `data`) e reconstrói `#community-feed` |

---

### 👤 Perfil & Preferências (`tela-perfil`)

Exibe toggles de prioridade de acessibilidade, uma lista estática de rotas salvas e contadores de gamificação.

| Elemento | Função | Comportamento |
|---------|----------|----------|
| `.profile-settings .toggle-switch` | Listener de `change` por toggle | Persiste `preferenciasUsuario[dataset.pref]` via `salvarPreferencias()` para `fisica`/`visual`/`auditiva`/`cognitiva` |
| `#saved-routes-list` | Marcação estática | Duas rotas de exemplo fixas ("Fim de Semana em Gramado", "Museus do Rio de Janeiro") — não geradas dinamicamente |
| `#conquista-avaliacoes` / `#conquista-roteiros` | `renderizarPerfil()` | Lê `gamificationStats.avaliacoes` / `.roteiros` do estado em memória (carregado do `localStorage` na inicialização) |

---

### 🛠️ Assistente de Acessibilidade (Modal)

Um botão de ação flutuante (`#fab-assistente`) abre um modal (`#modal-assistente`, `role="dialog"`, `aria-modal="true"`) com quatro toggles.

| Toggle | Efeito | Persistido? |
|--------|--------|------------|
| `#toggle-contraste` | Adiciona/remove `body.high-contrast` (sobrescreve cores, bordas e estados de foco em nav, cartões, formulários) | Sim — `preferenciasUsuario.altoContraste` |
| `#toggle-fonte` | Adiciona/remove `body.large-font` (amplia títulos, botões de filtro e rótulos de navegação) | Sim — `preferenciasUsuario.fonteGrande` |
| `#toggle-leitura` | Adiciona/remove `body.reading-mode` (simplifica espaçamento/tipografia em posts do feed, itens de lista e seções de perfil) | Sim — `preferenciasUsuario.modoLeitura` |
| `#toggle-voz` | Mostra um `alert()` confirmando a mudança de estado | Não — puramente simulado, sem estado persistido ou efeito comportamental |
| `#close-modal` / clique no fundo | Define `aria-hidden="true"` no modal | — |

---

</details>

## 💼 Regras de Negócio

<details>
<summary>▶️ <strong>Clique para expandir / recolher esta seção</strong></summary>

### 🔍 Regras de Busca & Filtragem

| # | Regra | Aplicação |
|---|------|-------------|
| RN-01 | Filtros de acessibilidade (`fisica`/`visual`/`auditiva`/`cognitiva`) são mutuamente exclusivos | Selecionar um novo limpa o anterior via `filterButtons.forEach(btn => btn.classList.remove('active'))` |
| RN-02 | Filtros de inclusão (`vegano`/`glutenFree`/`lgbtFriendly`) são alternáveis e combináveis de forma independente | Cada push/splice em `filtrosAtuais.outras[]` é independente |
| RN-03 | Selecionar qualquer filtro ou categoria reseta o termo de busca em texto livre | `searchBar.value = ''` em todo manipulador de clique de filtro/categoria |
| RN-04 | Um local corresponde a um filtro de deficiência apenas se sua nota nessa categoria for maior que 2 | `local.acessibilidade[filtro].nota > 2` dentro de `simularChamadaAPI` |
| RN-05 | Um local corresponde aos filtros de inclusão apenas se satisfizer **todos** os selecionados | `filtros.outras.every(f => local.inclusao[f])` |

### ⭐ Regras de Avaliação & Review

| # | Regra | Aplicação |
|---|------|-------------|
| RN-06 | Uma avaliação não pode ser enviada sem uma nota em estrelas | `if (currentLocalRating === 0) { alert(...); return; }` |
| RN-07 | Uma avaliação não pode ser enviada com texto vazio | `if (!texto.trim()) { alert(...); return; }` |
| RN-08 | Enviar uma avaliação incrementa o contador de gamificação "locais avaliados" do usuário | `gamificationStats.avaliacoes++` no manipulador de envio |
| RN-09 | A ação "confirmar acessibilidade" só pode ser realizada uma vez por visita à tela | `btnConfirmar.disabled = true` após o primeiro clique |

### 🔄 Regras de Atualização de Dados

| # | Regra | Aplicação |
|---|------|-------------|
| RN-10 | Uma chamada à API simulada que exceder 5 segundos deve falhar com erro de timeout | `Promise.race([fetchPromise, timeoutPromise])` em `simularChamadaAPI` |
| RN-11 | A tela de resultados deve sempre mostrar um indicador de carregamento durante a busca simulada, e ocultá-lo independentemente do resultado | `showLoader`/`hideLoader` envolvidos em `try/catch/finally` |
| RN-12 | Retornar aos resultados a partir do detalhe de um local deve redesenhar o último conjunto buscado sem consultar novamente a API simulada | `retornarParaResultados()` reutiliza `ultimosResultadosFiltrados` |

---

</details>

## ✅ Requisitos Funcionais

<details>
<summary>▶️ <strong>Clique para expandir / recolher esta seção</strong></summary>

| ID | Requisito | Prioridade | Status |
|----|-------------|----------|--------|
| **RF-01** | O sistema deve apresentar uma barra de navegação inferior com destinos Início, Comunidade e Perfil | 🔴 Alta | ✅ Implementado |
| **RF-02** | O sistema deve permitir que usuários busquem locais por texto livre | 🔴 Alta | ✅ Implementado |
| **RF-03** | O sistema deve simular entrada de busca por voz | 🟢 Baixa | ✅ Implementado |
| **RF-04** | O sistema deve permitir filtrar por acessibilidade física, visual, auditiva ou cognitiva | 🔴 Alta | ✅ Implementado |
| **RF-05** | O sistema deve permitir filtrar por tags de inclusão vegano, sem glúten e LGBTQ+ friendly | 🟡 Média | ✅ Implementado |
| **RF-06** | O sistema deve permitir navegar por atalho de categoria (hotel, restaurante, transporte, atração) | 🟡 Média | ✅ Implementado |
| **RF-07** | O sistema deve exibir resultados filtrados em um mapa interativo com pins codificados por cor | 🔴 Alta | ✅ Implementado |
| **RF-08** | O sistema deve exibir resultados filtrados como uma lista acessível | 🔴 Alta | ✅ Implementado |
| **RF-09** | O sistema deve permitir alternar entre visão de mapa e lista no mobile, e mostrar ambas no desktop | 🟡 Média | ✅ Implementado |
| **RF-10** | O sistema deve mostrar um indicador de carregamento enquanto os resultados são buscados | 🟡 Média | ✅ Implementado |
| **RF-11** | O sistema deve mostrar uma tela de detalhe por local com abas de acessibilidade por categoria | 🔴 Alta | ✅ Implementado |
| **RF-12** | O sistema deve mostrar fotos de verificação enviadas pela comunidade na aba de acessibilidade física | 🟡 Média | ✅ Implementado |
| **RF-13** | O sistema deve permitir enviar uma nota de 1 a 5 estrelas e uma avaliação em texto livre | 🔴 Alta | ✅ Implementado |
| **RF-14** | O sistema deve permitir confirmar visita a um local e incrementar seu contador de confirmações | 🟡 Média | ✅ Implementado |
| **RF-15** | O sistema deve exibir um feed de comunidade e permitir criar posts com tags opcionais | 🔴 Alta | ✅ Implementado |
| **RF-16** | O sistema deve permitir curtir/descurtir um post da comunidade | 🟢 Baixa | ✅ Implementado |
| **RF-17** | O sistema deve permitir definir preferências de prioridade de acessibilidade no perfil | 🟡 Média | ✅ Implementado |
| **RF-18** | O sistema deve rastrear e exibir contadores de gamificação (locais avaliados, rotas criadas) | 🟢 Baixa | ✅ Implementado |
| **RF-19** | O sistema deve oferecer um assistente de acessibilidade flutuante com toggles de alto contraste, fonte ampliada e modo leitura | 🔴 Alta | ✅ Implementado |
| **RF-20** | O sistema deve oferecer um toggle de modo voz simulado no assistente | 🟢 Baixa | ⚠️ Parcial (apenas UI, sem comportamento) |
| **RF-21** | O sistema deve persistir preferências do usuário e estatísticas de gamificação entre recarregamentos | 🟡 Média | ✅ Implementado |
| **RF-22** | O sistema deve permitir salvar e exibir rotas de viagem | 🟢 Baixa | ⚠️ Parcial (lista estática de exemplo, sem fluxo de criar/excluir) |
| **RF-23** | O sistema deve mover o foco de teclado para o título da tela ativa na navegação | 🔴 Alta | ✅ Implementado |

---

</details>

## ⚡ Requisitos Não Funcionais

<details>
<summary>▶️ <strong>Clique para expandir / recolher esta seção</strong></summary>

| ID | Categoria | Requisito | Alvo |
|----|----------|-------------|--------|
| **RNF-01** | ⚡ Performance | Latência de resposta da API simulada | ~1,2 s de atraso simulado, timeout rígido de 5 s via `Promise.race` |
| **RNF-02** | ♿ Acessibilidade | Alvos de toque interativos | ≥ 44×44px (`min-width`/`min-height: 44px` em botões, toggles, itens de nav) |
| **RNF-03** | ♿ Acessibilidade | Operabilidade da avaliação por estrelas | Totalmente operável por teclado e leitor de tela via `<input type="radio">` + `<label>` nativos |
| **RNF-04** | ♿ Acessibilidade | Transições de tela | Anuncia mudanças de conteúdo via alternância de `aria-hidden` e movimento explícito de foco |
| **RNF-05** | ♿ Acessibilidade | Feedback em região viva | `aria-live="polite"` em resultados de lista, feed de comunidade e ambos os overlays de carregamento |
| **RNF-06** | ♿ Acessibilidade | Controles apenas com ícone | Todos os botões-ícone carregam `aria-label` (nav, busca, filtros, FAB, fechar modal) |
| **RNF-07** | ♿ Acessibilidade | Semântica de modal | Modal do assistente usa `role="dialog"` + `aria-modal="true"` + `aria-labelledby` |
| **RNF-08** | ♿ Acessibilidade | Adaptabilidade visual e cognitiva | Classes em tempo real de alto contraste, fonte ampliada e modo leitura no `body` |
| **RNF-09** | 📱 Responsividade | Breakpoints de layout | Mobile-first com `@media (min-width: 768px)` e `@media (min-width: 1024px)` em `style.css` |
| **RNF-10** | 🎨 Usabilidade | Status de acessibilidade visual | Pins codificados por cor (verde/amarelo/vermelho) mapeados diretamente às faixas de avaliação de acessibilidade física |
| **RNF-11** | 🧱 Manutenibilidade | Tamanho do código | JS em arquivo único (772 linhas) e CSS (1199 linhas), sem ferramental de build a manter |
| **RNF-12** | 🔐 Privacidade | Coleta de dados | Zero chamadas de rede além do CDN e requisições de tile do Mapbox; sem analytics, sem telemetria |
| **RNF-13** | 💾 Persistência | Durabilidade do estado do lado do cliente | Preferências do usuário e contadores de gamificação sobrevivem a recarregamentos via `localStorage` |

---

</details>

## 🗄️ Modelo de Dados

<details>
<summary>▶️ <strong>Clique para expandir / recolher esta seção</strong></summary>

> [!NOTE]
> O AcessoTrip **não tem banco de dados nem backend**. Todos os "registros" abaixo são objetos JavaScript simples mantidos em variáveis no escopo do módulo dentro da IIFE de `js/scripts.js`, semeados uma vez no carregamento e mutados em memória durante a sessão da página. Apenas duas fatias de estado — preferências do usuário e contadores de gamificação — são espelhadas também no `localStorage` para sobreviver a um recarregamento; tudo o mais (avaliações, novos posts, contagens de verificação, curtidas) reseta ao atualizar a página.

### Diagrama Entidade-Relacionamento

```mermaid
erDiagram
    LOCAL ||--o{ AVALIACAO : "possui"
    LOCAL ||--o{ FOTO_USUARIO : "possui"
    LOCAL ||--|| ACESSIBILIDADE : "avaliado por categoria"
    LOCAL ||--o| INCLUSAO : "marcado com"
    USUARIO ||--o{ POST : "autora"
    USUARIO ||--|| PREFERENCIAS : "define"
    USUARIO ||--|| GAMIFICATION : "acumula"
    POST }o--o{ USUARIO : "curtido por (apenas flag booleana)"

    LOCAL {
        string id "ex.: hotel1, museu1, restaurante1"
        string nome "nome de exibição"
        string categoria "hotel | restaurante | transporte | turismo"
        string pin "green | yellow | red, define a cor do marcador"
        string_array tags "palavras-chave de busca"
        float_array coords "[lng, lat] para o Mapbox"
        int verificacoes "contador de confirmação da comunidade, apenas em memória"
    }

    ACESSIBILIDADE {
        int nota_fisica "1-5"
        int nota_auditiva "1-5"
        int nota_visual "1-5"
        int nota_cognitiva "1-5"
        string resumo "resumo do usuário entre aspas por categoria"
        string_array itens "checklist de fatos concretos de acessibilidade"
    }

    AVALIACAO {
        int nota "1-5 estrelas"
        string texto "avaliação em texto livre"
    }

    FOTO_USUARIO {
        string img "URL da imagem (placeholder Unsplash)"
        string legenda "legenda de verificação, ex.: Rampa Verificada"
        string alt "texto alternativo acessível"
    }

    INCLUSAO {
        boolean vegano
        boolean glutenFree
        boolean lgbtFriendly
    }

    POST {
        string id "post<timestamp> para novos posts"
        string autor "@handle"
        string data "string de timestamp relativo"
        string texto "corpo do post"
        string tags "string de hashtags cru"
        int likes "contador"
        boolean liked "estado de curtida da sessão atual"
    }

    PREFERENCIAS {
        boolean altoContraste
        boolean fonteGrande
        boolean modoLeitura
        boolean fisica "flag de prioridade"
        boolean visual "flag de prioridade"
        boolean auditiva "flag de prioridade"
        boolean cognitiva "flag de prioridade"
        string ultimaView "mapa | lista"
    }

    GAMIFICATION {
        int avaliacoes "contagem de locais avaliados"
        int roteiros "contagem de rotas criadas"
    }
```

### Formato do Estado em Memória

| Variável | Escopo | Formato | Notas |
|----------|-------|-------|-------|
| `dbLocais` | array `const` do módulo | `Local[]`, 3 registros semente (`hotel1`, `museu1`, `restaurante1`) | O mais próximo de uma "tabela"; filtrado no local por `simularChamadaAPI` |
| `dbPosts` | array `let` do módulo | `Post[]`, 4 registros semente | Mutado via `unshift()` em novos posts e mutação no local em curtidas |
| `filtrosAtuais` | objeto `let` do módulo | `{ categoria, deficiencia, termo, outras: [] }` | A consulta ativa passada para `simularChamadaAPI` |
| `preferenciasUsuario` | objeto `let` do módulo | ver `PREFERENCIAS` acima | Carregado/salvo via `localStorage.getItem/setItem('acessoTripPreferencias', ...)` |
| `gamificationStats` | objeto `let` do módulo | `{ avaliacoes, roteiros }` | Carregado/salvo via `localStorage.getItem/setItem('acessoTripGamification', ...)` |
| `ultimosResultadosFiltrados` | array `let` do módulo | `Local[]` | Cache do último conjunto de resultados buscado, reutilizado por `retornarParaResultados()` |
| `currentLocalRating` | número `let` do módulo | `0-5` | Seleção transitória do widget de estrelas, resetada por `resetStarRating()` a cada visita ao detalhe |

### Chaves do localStorage

| Chave | Escrita por | Conteúdo |
|-----|-----------|----------|
| `acessoTripPreferencias` | `salvarPreferencias()` | Objeto `preferenciasUsuario` serializado |
| `acessoTripGamification` | `salvarGamification()` | Objeto `gamificationStats` serializado |

---

</details>

## 🔄 Fluxos do Sistema

<details>
<summary>▶️ <strong>Clique para expandir / recolher esta seção</strong></summary>

### Fluxo Busca → Resultados → Detalhe → Avaliação

```mermaid
sequenceDiagram
    autonumber
    participant U as 👤 Usuário
    participant UI as 📱 tela-inicial
    participant R as 🧭 abrirResultados
    participant API as 🔌 simularChamadaAPI
    participant DET as 📍 tela-local

    U->>UI: Digita busca / escolhe filtro
    UI->>R: clique em searchBtn ou tecla Enter
    R->>R: showScreen('tela-resultados') + showLoader
    R->>API: simularChamadaAPI(filtrosAtuais)
    Note over API: setTimeout 1200ms de atraso simulado<br/>disputa contra timeout de 5000ms
    API-->>R: resolve(locaisFiltrados)
    R->>R: renderizarLista + renderizarMapa
    R-->>U: hideLoader, resultados visíveis
    U->>DET: Clica em item da lista ou popup "Ver detalhes"
    DET->>DET: renderizarDetalheLocal(id) + showScreen('tela-local')
    U->>DET: Seleciona estrelas + escreve avaliação + envia
    DET->>DET: empilha avaliacoes, gamificationStats.avaliacoes++
    DET-->>U: alert "Avaliação enviada com sucesso!"
```

### Fluxo de Criação de Post na Comunidade

```mermaid
flowchart TD
    START([Usuário em tela-comunidade]) --> CLICK[Clica em "Criar novo post"]
    CLICK --> TOGGLE[formNovoPost.classList.toggle hidden]
    TOGGLE --> FILL[Usuário preenche texto + tags]
    FILL --> SUBMIT{Envia o formulário}
    SUBMIT -->|texto vazio| BLOCK([preventDefault, retorno sem ação])
    SUBMIT -->|texto presente| PUSH[dbPosts.unshift novo objeto de post]
    PUSH --> RENDER[renderizarComunidade reconstrói o feed]
    RENDER --> RESET[formNovoPost.reset + oculta + aria-expanded=false]
    RESET --> DONE([Novo post visível no topo do feed])

    style START fill:#1565C0,color:#fff
    style DONE fill:#2E7D32,color:#fff
    style BLOCK fill:#B71C1C,color:#fff
```

### Fluxo do Assistente de Acessibilidade

```mermaid
stateDiagram-v2
    [*] --> Fechado: carregamento da página
    Fechado --> Aberto: clique em fab-assistente
    Aberto --> Fechado: clique em close-modal / clique no fundo
    Aberto --> Aberto: toggle-contraste change → body.high-contrast + salva
    Aberto --> Aberto: toggle-fonte change → body.large-font + salva
    Aberto --> Aberto: toggle-leitura change → body.reading-mode + salva
    Aberto --> Aberto: toggle-voz change → apenas alert, não persistido
```

---

</details>

## 🔐 Segurança

<details>
<summary>▶️ <strong>Clique para expandir / recolher esta seção</strong></summary>

### Controles Implementados

| Controle | Implementação | Efeito |
|---------|---------------|--------|
| 🧳 **Isolamento de escopo** | Aplicação inteira envolta em uma IIFE | Evita poluição acidental do escopo global ou colisão com outros scripts embutidos |
| 🧾 **Validação de formulário antes da mutação** | Manipuladores de envio de avaliação e post checam entrada vazia antes de mutar `dbLocais`/`dbPosts` | Bloqueia avaliações vazias/nota zero e posts vazios de entrarem no estado |
| 🔒 **Sem tratamento de credenciais** | Nenhum formulário de login, campo de senha ou token de autenticação de qualquer tipo em todo o código | Nada a vazar — não há superfície de autenticação para atacar |
| 🌐 **Superfície externa mínima** | Apenas uma origem de terceiros é contatada: os servidores de CDN e tile/API da Mapbox | Pegada de rede pequena e auditável |
| 🧼 **Sem uso de `eval`/construtor `Function`** | Confirmado ausente de `scripts.js` | Nenhum vetor de execução de código dinâmico |

### Limitações de Segurança Conhecidas

> [!WARNING]
> Este é um protótipo de UX/UI, não uma aplicação de produção. Os itens abaixo são reais, não teóricos.

| Limitação | Risco | Caminho de mitigação |
|------------|------|-----------------|
| 🔑 **Token de acesso Mapbox fixo no código** | `mapboxgl.accessToken` é um token público literal versionado diretamente em `scripts.js` | Mover para uma variável de ambiente/arquivo de configuração em tempo de build, e rotacionar o token antes de qualquer uso em produção |
| 🌐 **Sem backend, sem autenticação** | Todo "usuário" é anônimo e indistinguível; qualquer pessoa que abrir o arquivo pode postar, avaliar ou confirmar como se fosse qualquer usuário | Exigiria um backend real com sessão/autenticação antes de ir além de um protótipo |
| 🧬 **Injeção de HTML não escapado via template literal** | `renderizarLista`, `renderizarComunidade`, `renderizarDetalheLocal` interpolam dados (incluindo o texto livre `post.texto` do formulário de novo post) diretamente em `innerHTML` | Sanitizar/escapar texto fornecido pelo usuário ou trocar para atribuição via `textContent` antes de aceitar entrada de usuários reais |
| 💾 **Leitura de `localStorage` não validada** | `carregarPreferencias()` chama `JSON.parse(localStorage.getItem(...))` sem try/catch | Um valor corrompido ou adulterado lança exceção não tratada e pode quebrar a inicialização; envolver em `try/catch` com fallback seguro |
| 📛 **Sem Content Security Policy** | `index.html` não define meta tag de CSP | Adicionar uma CSP restringindo fontes de script/style/connect a self + Mapbox para reduzir o raio de dano de injeções |
| 🗺️ **Dependência de mapa de terceiros sem SRI** | As tags `<script>`/`<link>` do Mapbox não têm atributos `integrity`/`crossorigin` | Adicionar hashes de Subresource Integrity, ou hospedar localmente uma build fixa do Mapbox |
| 🧪 **Sem limites de tamanho de entrada** | Texto de avaliação, texto de post e tags aceitam tamanho arbitrário | Adicionar limites de tamanho no cliente para reduzir risco de abuso/inchaço do DOM antes de qualquer deploy real |

---

</details>

## 🚀 Instalação & Execução

<details>
<summary>▶️ <strong>Clique para expandir / recolher esta seção</strong></summary>

### Pré-requisitos

```bash
# Qualquer navegador moderno (Chrome, Firefox, Edge, Safari) — nenhuma instalação de runtime necessária
# Opcional, apenas se quiser um servidor HTTP local em vez de acesso via file://:
node --version     # qualquer LTS recente, necessário apenas para `npx serve`
python3 --version  # qualquer Python 3.x, necessário apenas para a opção http.server
```

Não existe `package.json`, então não há nada para `npm install`.

### Build

```bash
# Não há etapa de build. index.html, css/style.css e js/scripts.js
# são servidos como estão; nenhuma transpilação, bundling ou minificação ocorre.
```

### Execução

```bash
# Opção A — abrir diretamente (mais simples, funciona para a maioria das funcionalidades)
# Clique duas vezes em index.html, ou:
start index.html          # Windows
open index.html            # macOS
xdg-open index.html        # Linux

# Opção B — servir via HTTP (recomendado; alguns navegadores restringem
# comportamento de fetch/localStorage/module sob origens file://)
npx serve .
# depois acesse a URL http://localhost:3000 impressa

# Opção C — servidor estático embutido do Python
python3 -m http.server 8000
# depois acesse http://localhost:8000
```

> [!IMPORTANT]
> O mapa interativo requer um token de acesso Mapbox válido. A linha 5 de `js/scripts.js` define `mapboxgl.accessToken` com um token público de demonstração **fixo no código**. Se o mapa falhar ao renderizar ou os tiles do Mapbox pararem de carregar, substitua esse valor pelo seu próprio token em [account.mapbox.com](https://account.mapbox.com/) antes de rodar a aplicação.

### Passo a Passo de Uso

| Etapa | Ação | Resultado |
|------|--------|--------|
| 1 | Carregar a aplicação | `tela-inicial` aparece, o foco vai para o `h1` |
| 2 | Digitar uma busca ou tocar em um filtro | `abrirResultados()` dispara |
| 3 | Aguardar ~1,2s | A tela de resultados popula mapa + lista |
| 4 | Tocar em um resultado | `tela-local` mostra o detalhamento completo de acessibilidade |
| 5 | Avaliar e enviar review | Alert confirma, contador de gamificação incrementa |
| 6 | Abrir a aba Comunidade | Feed carrega após um curto atraso simulado |
| 7 | Tocar no FAB 🤖 | Modal do assistente abre com 4 toggles |

### Alvos / Scripts

| Alvo | Propósito |
|--------|---------|
| *(nenhum — sem `package.json`)* | Este projeto não define scripts npm; use os comandos brutos acima |

### Configuração de Build

| Configuração | Valor | Declarado em |
|---------|-------|-------------|
| Idioma do documento | `pt-BR` | `<html lang="pt-BR">` em `index.html` |
| Codificação de caracteres | `UTF-8` | `<meta charset="UTF-8">` |
| Viewport | `width=device-width, initial-scale=1.0` | `<meta name="viewport">` |
| Script/stylesheet do Mapbox | v2.14.1 fixado via URL de CDN | `<head>` de `index.html` |

---

</details>

## 🧪 Testes Automatizados

<details>
<summary>▶️ <strong>Clique para expandir / recolher esta seção</strong></summary>

> [!IMPORTANT]
> Não existe **nenhum ferramental de teste, test runner ou arquivo de teste em nenhum lugar deste repositório**. Sem `package.json`, sem `jest.config`, sem `playwright.config`, sem `cypress.json`, nada sob um diretório `test/` ou `__tests__/`. Esta seção documenta esse fato com clareza e propõe a suíte que este projeto deveria ter.

### Arquitetura de Testes (Proposta)

```mermaid
flowchart TB
    subgraph A11Y["♿ Auditorias de Acessibilidade (proposto)"]
        AXE["axe-core\n─────────────\nVarredura automatizada WCAG 2.1 AA\npor tela (aria-hidden=false)"]
    end
    subgraph E2E["🧭 Ponta a Ponta (proposto)"]
        PW["Playwright / Cypress\n─────────────\nTransições de tela SPA\nfluxos de filtro + busca\nnavegação por teclado na avaliação"]
    end
    subgraph UNIT["🧩 Unitário (proposto)"]
        JEST["Jest / Vitest\n─────────────\nlógica de filtro de simularChamadaAPI\nhelpers de persistência em localStorage"]
    end

    UNIT --> E2E --> A11Y

    style A11Y fill:#1e3a5f,color:#fff
    style E2E fill:#1a3a1a,color:#fff
    style UNIT fill:#3a2a1a,color:#fff
```

### Arquivos de Teste Existentes

| Arquivo | Status |
|------|--------|
| *(nenhum encontrado)* | ⬜ Ausente |

### Executando os Testes (Configuração Proposta)

```bash
# Nada disso existe ainda — esta é a configuração que precisaria ser adicionada:

# 1. Adicionar um package.json e instalar o ferramental
npm init -y
npm install --save-dev @axe-core/playwright playwright vitest

# 2. Auditoria de acessibilidade por tela (exemplo)
npx playwright test tests/a11y.spec.js

# 3. Testes unitários para a lógica de filtro da API simulada
npx vitest run tests/simularChamadaAPI.test.js
```

### Checklist de Aceitação Manual

| # | Cenário | Resultado esperado |
|---|----------|-----------------|
| 1 | Carregar `index.html` | `tela-inicial` é a única tela com `aria-hidden="false"` |
| 2 | Digitar um termo de busca, pressionar Enter | Tela de resultados aparece após o atraso simulado, somente locais correspondentes |
| 3 | Tocar duas vezes em um único filtro de acessibilidade | Filtro ativa, depois desativa; a tela de resultados refaz a busca a cada vez |
| 4 | Selecionar dois filtros de inclusão | Apenas locais que satisfazem **ambos** aparecem |
| 5 | Abrir um local, enviar avaliação com 0 estrelas | Alert bloqueia o envio, nenhum estado é mutado |
| 6 | Enviar uma avaliação válida | `gamificationStats.avaliacoes` incrementa, visível em `tela-perfil` |
| 7 | Tocar em "confirmar acessibilidade" duas vezes | O segundo toque não tem efeito (botão desabilitado após o primeiro) |
| 8 | Criar um post da comunidade com texto vazio | Formulário não envia, feed inalterado |
| 9 | Criar um post da comunidade com texto | Novo post aparece no topo com autor `@Você (Colaborador)` |
| 10 | Ativar alto contraste, recarregar a página | Estado do toggle é restaurado a partir do `localStorage` |
| 11 | Redimensionar abaixo/acima de 1024px na tela de resultados | Layout alterna entre visão única alternável e lado a lado |
| 12 | Navegar pela avaliação em estrelas apenas com teclado | Cada estrela é focável e selecionável sem mouse |

---

</details>

## 📊 Métricas & Monitoramento

<details>
<summary>▶️ <strong>Clique para expandir / recolher esta seção</strong></summary>

### Métricas do Código

| Métrica | Valor |
|--------|-------|
| Arquivos HTML | 1 (`index.html`, 246 linhas) |
| Arquivos CSS | 1 (`css/style.css`, 1199 linhas) |
| Arquivos JavaScript | 1 (`js/scripts.js`, 772 linhas) |
| Telas simuladas | 5 (`tela-inicial`, `tela-resultados`, `tela-local`, `tela-comunidade`, `tela-perfil`) |
| Locais simulados de exemplo | 3 (`hotel1`, `museu1`, `restaurante1`) |
| Posts de comunidade de exemplo | 4 |
| Custom properties CSS (`:root`) | 12 |
| Breakpoints responsivos CSS | 2 (768px, 1024px) |
| Artefatos de pesquisa UX | 6 PNGs (3 personas, 3 mapas de jornada) |
| Dependências externas em runtime | 1 (Mapbox GL JS v2.14.1, via CDN) |
| Dependências de build | 0 (sem `package.json`) |

### Sinais de Runtime

| Sinal | Origem | Onde observar |
|--------|--------|-------------------|
| Requisição/resposta da API simulada | `console.log` em `simularChamadaAPI` | Console do DevTools do navegador |
| Erros da API simulada | `console.error` em `simularChamadaAPI` e nos blocos catch de `abrirResultados`/`abrirComunidade` | Console do DevTools do navegador |
| Erros de tela não encontrada | `console.error` em `showScreen` | Console do DevTools (apenas se um `data-target` não corresponder a um id de elemento) |
| Preferências persistidas | Inspeção do `localStorage` | DevTools → Application → Local Storage → `acessoTripPreferencias` / `acessoTripGamification` |
| Ciclo de vida de renderização do mapa | Eventos internos próprios do Mapbox GL | Aba Network do DevTools (requisições de tile para `api.mapbox.com`) |

### Comandos de Diagnóstico Úteis

```bash
# Contar linhas por arquivo de código-fonte
wc -l index.html css/style.css js/scripts.js

# Buscar todo id de DOM referenciado em scripts.js (checagem de sanidade do wiring)
grep -oE "getElementById\('[^']+'\)" js/scripts.js | sort -u

# Confirmar que não existe ferramental de build
ls package.json 2>/dev/null || echo "package.json não presente"
```

### Tabela de Status Padronizada

| Código | Significado | Onde é usado |
|------|---------|------------|
| `RESULT_OK` (implícito, `resolve`) | API simulada retornou um array filtrado | Ramo de fetch de `simularChamadaAPI` |
| `TIMEOUT_ERROR` (implícito, `reject`) | API simulada excedeu 5000ms | Ramo de timeout de `simularChamadaAPI` |
| `aria-hidden="false"` | Tela ativa/visível | Qualquer elemento `.screen` |
| `aria-hidden="true"` | Tela inativa/oculta ou modal fechado | Qualquer `.screen` ou `#modal-assistente` |
| Guarda `RESULT_OK` de avaliação | `currentLocalRating > 0 && texto.trim()` | Manipulador de envio da avaliação por estrelas |

---

</details>

## ⚠️ Limitações Conhecidas

<details>
<summary>▶️ <strong>Clique para expandir / recolher esta seção</strong></summary>

> [!IMPORTANT]
> Este projeto é um protótipo didático de UX/UI construído para demonstrar um processo de Design Centrado no Usuário e padrões de front-end acessíveis. Ele intencionalmente não tem backend, não tem camada de persistência além do `localStorage`, e não tem suíte de testes automatizados.

| Categoria | Problema | Status |
|----------|-------|--------|
| 🔌 **Sem backend real** | `simularChamadaAPI()` é um mock fixo em memória; não há servidor, banco de dados ou API de rede para os dados da aplicação | ➕ Intencional |
| 💾 **Persistência parcial** | Apenas preferências e contadores de gamificação sobrevivem a um recarregamento; avaliações, novos posts, curtidas e contagens de confirmação resetam ao atualizar | ⚠️ Aberto |
| 🔑 **Token Mapbox fixo no código** | Um token público de demonstração é versionado diretamente em `scripts.js` | ⚠️ Aberto |
| 🧪 **Sem testes automatizados** | Nenhum test runner, arquivo de teste ou configuração de CI em nenhum lugar do repositório | ⚠️ Aberto |
| 🌍 **Sem internacionalização** | Todo o texto de UI é português brasileiro fixo; os três arquivos README são a única superfície multilíngue | ➕ Intencional (escopo de protótipo) |
| 🎙️ **Busca/modo de voz simulados** | Tanto `#speech-btn` quanto `#toggle-voz` apenas fingem o comportamento via `alert()` e uma string fixa; nenhuma API real de reconhecimento de fala é usada | ➕ Intencional |
| 🗺️ **Dados de local apenas de amostra** | Existem apenas 3 locais semente, todos com fotos placeholder do Unsplash | ➕ Intencional (escopo de protótipo) |
| 📁 **Lista estática de "rotas salvas"** | `#saved-routes-list` mostra dois itens `<li>` fixos; não há fluxo de criar/editar/excluir | ⚠️ Aberto |
| 🧬 **Interpolação de HTML não escapada** | Várias funções `renderizar*()` injetam dados em `innerHTML` sem sanitização | ⚠️ Aberto |
| 📄 **README duplicado remanescente** | `root/README.md` é um rascunho remanescente em estilo HTML da visão geral do projeto, não referenciado pela aplicação e fora do conjunto de documentação padronizado | ➕ Intencional (deixado intacto conforme política de documentação) |
| 🌐 **Sem suporte offline/PWA** | Nenhum service worker, nenhum manifest; a aplicação requer acesso à rede para os tiles do Mapbox renderizarem a visão de mapa | ⚠️ Aberto |
| ⌨️ **Sem verificação automatizada de a11y** | As alegações de acessibilidade (uso de ARIA, alvos de toque, operabilidade por teclado) estão implementadas mas nunca verificadas automaticamente (ex.: via axe-core) | ⚠️ Aberto |

> [!TIP]
> O próximo passo de maior valor é adicionar uma **suíte de testes de acessibilidade com axe-core** rodando contra cada uma das 5 telas (alternando `aria-hidden` para simular navegação) — a proposta de valor inteira deste projeto é acessibilidade, mas ela hoje é verificada apenas por inspeção manual.

</details>

---

<div align="center">

---

### ♿ AcessoTrip

*Projete com a pessoa que mais precisa, não para ela.*

![HTML5](https://img.shields.io/badge/Construído%20com-HTML5-E34F26?style=flat-square&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/Estilizado%20com-CSS3-1572B6?style=flat-square&logo=css3&logoColor=white)
![Vanilla JS](https://img.shields.io/badge/Potencializado%20por-Vanilla%20JS-F7DF1E?style=flat-square&logo=javascript&logoColor=black)
![Mapbox](https://img.shields.io/badge/Mapeado%20com-Mapbox%20GL%20JS-000000?style=flat-square&logo=mapbox&logoColor=white)
![DCU](https://img.shields.io/badge/Método-Design%20Centrado%20no%20Usuário-8B5CF6?style=flat-square)

<br/>

```
"Acessibilidade não é um recurso a ser adicionado depois.
 É a pergunta que toda decisão de design deve responder primeiro."
```

</div>
