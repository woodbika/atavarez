import { escapeHtml, formatDisplayTitle } from "../utils/text.js";
import { coverImageUrl } from "../utils/assets.js";
import { supportsTestLaunchConfiguration } from "../utils/test-launch.js";
import {
  availableQuestionCount,
  unavailableQuestionCount,
} from "../utils/question-availability.js";
import { backLink } from "./layout.js";

function plural(count, singular, pluralForm) {
  return `${count} ${count === 1 ? singular : pluralForm}`;
}

function navigationLabels(opposition) {
  return {
    collectionSingular: "tema",
    collectionPlural: "temas",
    collectionTitle: "Temas disponibles",
    searchPlaceholder: "Buscar temas",
    showUnitNumber: true,
    cardAction: "Ver recursos",
    backLabel: "Volver a temas",
    resourceBackLabel: "Recursos del tema",
    ...opposition.navigation,
  };
}

function testLaunchDialog() {
  return `
    <dialog id="test-launch-dialog" class="test-launch-dialog" aria-labelledby="test-launch-title" aria-describedby="test-launch-description">
      <form data-test-launch-form>
        <div class="test-launch-heading">
          <div>
            <p class="eyebrow">Nuevo intento</p>
            <h2 id="test-launch-title">Configura el test</h2>
          </div>
          <button class="test-launch-close" type="button" data-test-launch-close aria-label="Cerrar">
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m7 7 10 10M17 7 7 17"></path></svg>
          </button>
        </div>
        <p id="test-launch-description" class="test-launch-test-title" data-test-launch-title></p>
        <div class="test-launch-options">
          <fieldset>
            <legend>Orden de las preguntas</legend>
            <p>Decide cómo quieres recorrer las preguntas del test.</p>
            <div class="settings-segmented test-launch-segmented">
              <label data-question-order-option="natural">
                <input type="radio" name="question-order" value="natural" checked>
                <span>Natural</span>
              </label>
              <label data-question-order-option="aleatorio">
                <input type="radio" name="question-order" value="aleatorio">
                <span>Aleatorio</span>
              </label>
            </div>
          </fieldset>
          <fieldset>
            <legend>Orden de las respuestas</legend>
            <p>Las opciones dependientes del orden conservarán siempre su posición.</p>
            <div class="settings-segmented test-launch-segmented">
              <label data-answer-order-option="natural">
                <input type="radio" name="answer-order" value="natural" checked>
                <span>Natural</span>
              </label>
              <label data-answer-order-option="aleatorio">
                <input type="radio" name="answer-order" value="aleatorio">
                <span>Aleatorio</span>
              </label>
            </div>
          </fieldset>
        </div>
        <div class="test-launch-actions">
          <button class="button button-secondary" type="button" data-test-launch-close>Cancelar</button>
          <button class="button button-primary" type="submit">Empezar test</button>
        </div>
      </form>
    </dialog>
  `;
}

export function renderOppositions(root, oppositions) {
  root.innerHTML = `
    <section class="hero hero-home view-heading view-heading-cover" aria-labelledby="oppositions-title">
      <p class="eyebrow">Inicio</p>
      <h1 id="oppositions-title">Oposiciones disponibles</h1>
      <p class="hero-copy">Elige una oposición para consultar su temario y acceder a los recursos disponibles.</p>
    </section>

    <section class="catalog-section view-layout view-layout-wide" aria-labelledby="opposition-list-title">
      <div class="section-heading view-section-heading">
        <div>
          <p class="eyebrow">Convocatorias</p>
          <h2 id="opposition-list-title">Selecciona una oposición</h2>
        </div>
        <p class="result-count">${plural(oppositions.length, "oposición", "oposiciones")}</p>
      </div>
      <div class="navigation-grid">
        ${oppositions
          .map(
            (opposition) => {
              const isComingSoon = opposition.status === "coming-soon";
              const labels = navigationLabels(opposition);
              return `
              <article class="navigation-card ${isComingSoon ? "navigation-card-upcoming" : ""}">
                <p class="card-kicker">${escapeHtml(formatDisplayTitle(opposition.administration))}</p>
                <h3>${escapeHtml(formatDisplayTitle(opposition.title))}</h3>
                <dl class="card-details">
                  <div><dt>Grupo</dt><dd>${escapeHtml(opposition.group)}</dd></div>
                  <div><dt>Escala</dt><dd>${escapeHtml(opposition.scale)}</dd></div>
                </dl>
                <p class="card-summary">${isComingSoon
                  ? "Contenido en preparación"
                  : `${plural(opposition.themeCount, labels.collectionSingular, labels.collectionPlural)} · ${plural(opposition.resourceCount, "recurso", "recursos")}`}</p>
                ${isComingSoon
                  ? '<span class="card-link card-link-status">Próximamente</span>'
                  : `<a class="card-link" href="#/oposiciones/${encodeURIComponent(opposition.id)}">
                      Ver temario <span aria-hidden="true">→</span>
                    </a>`}
              </article>
            `;
            },
          )
          .join("")}
      </div>
    </section>
  `;
}

export function renderThemes(root, opposition, themes) {
  const labels = navigationLabels(opposition);
  const categories = opposition.themeCategories ??
    [...new Set(themes.map((theme) => theme.category).filter(Boolean))];
  const coverStyle = opposition.covers.themes
    ? ` style="--opposition-cover-image: url('${escapeHtml(coverImageUrl(opposition.covers.themes))}')"`
    : "";

  root.innerHTML = `
    ${backLink("#/", "Oposiciones")}
    <section class="page-heading view-heading view-heading-cover opposition-hero" aria-labelledby="opposition-title"${coverStyle}>
      <p class="eyebrow">${escapeHtml(formatDisplayTitle(opposition.administration))}</p>
      <h1 id="opposition-title">${escapeHtml(formatDisplayTitle(opposition.title))}</h1>
      <p class="hero-copy">${escapeHtml(opposition.group)} · ${escapeHtml(opposition.scale)}</p>
    </section>

    <section class="catalog-section view-layout view-layout-wide" aria-labelledby="themes-title">
      <div class="section-heading view-section-heading">
        <div>
          <p class="eyebrow">Temario</p>
          <h2 id="themes-title">${escapeHtml(labels.collectionTitle)}</h2>
        </div>
        <p id="theme-results-count" class="result-count" aria-live="polite"></p>
      </div>
      ${categories.length
        ? `<div class="resource-filter-bar theme-filter-bar" role="group" aria-label="Filtrar temas por categoría">
            <span>Filtrar por</span>
            <div class="resource-filter-list">
              <button class="filter-button is-active" type="button" data-theme-category="" aria-pressed="true">
                Todos
              </button>
              ${categories.map((category) => `
                <button class="filter-button" type="button" data-theme-category="${escapeHtml(category)}" aria-pressed="false">
                  ${escapeHtml(category)}
                </button>
              `).join("")}
            </div>
          </div>`
        : ""}
      <div id="theme-list" class="navigation-grid"></div>
      <div class="portal-back-action">
        <a class="button button-secondary portal-back-button" href="#/">
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m15 18-6-6 6-6"></path></svg>
          Volver a oposiciones
        </a>
      </div>
    </section>
  `;

  const list = root.querySelector("#theme-list");
  const count = root.querySelector("#theme-results-count");
  const filterButtons = [...root.querySelectorAll("[data-theme-category]")];
  let activeCategory = "";
  let matchingThemes = themes;

  function renderList() {
    const filteredThemes = activeCategory
      ? matchingThemes.filter((theme) => theme.category === activeCategory)
      : matchingThemes;
    count.textContent = plural(
      filteredThemes.length,
      labels.collectionSingular,
      labels.collectionPlural,
    );
    if (!filteredThemes.length) {
      const categoryIsUpcoming = activeCategory &&
        !themes.some((theme) => theme.category === activeCategory);
      list.innerHTML = categoryIsUpcoming
        ? `<div class="empty-card empty-card-upcoming">
            <p class="eyebrow">${escapeHtml(activeCategory)}</p>
            <h3>Próximamente</h3>
            <p>Los temas de esta categoría se incorporarán más adelante.</p>
          </div>`
        : `<div class="empty-card"><h3>Sin ${escapeHtml(labels.collectionPlural)}</h3><p>Prueba con otra búsqueda o categoría.</p></div>`;
      return;
    }

    list.innerHTML = filteredThemes
          .map((theme) => `
              <article class="navigation-card theme-card">
                ${labels.showUnitNumber || theme.category
                  ? `<div class="card-topline theme-card-topline">
                      ${labels.showUnitNumber
                        ? `<span class="topic-number" aria-label="Tema ${escapeHtml(theme.numero)}">${escapeHtml(theme.numero)}</span>`
                        : ""}
                      ${theme.category
                        ? `<p class="theme-card-category">${escapeHtml(theme.category)}</p>`
                        : ""}
                    </div>`
                  : ""}
                <h3 class="theme-card-title">${escapeHtml(theme.titulo)}</h3>
                <p class="card-summary">${plural(theme.resourceCount, "recurso disponible", "recursos disponibles")}</p>
                <a class="card-link" href="#/oposiciones/${encodeURIComponent(opposition.id)}/temas/${encodeURIComponent(theme.numero)}">
                  ${escapeHtml(labels.cardAction)} <span aria-hidden="true">→</span>
                </a>
              </article>
            `)
          .join("");
  }

  function updateList(filteredThemes) {
    matchingThemes = filteredThemes;
    renderList();
  }

  filterButtons.forEach((button) => {
    button.addEventListener("click", () => {
      activeCategory = button.dataset.themeCategory;
      filterButtons.forEach((candidate) => {
        const isActive = candidate === button;
        candidate.classList.toggle("is-active", isActive);
        candidate.setAttribute("aria-pressed", String(isActive));
      });
      renderList();
      button.blur();
    });
  });

  renderList();
  return { updateList };
}

export function renderResources(
  root,
  { opposition, theme, resources },
) {
  const labels = navigationLabels(opposition);
  const currentUnitLabel = labels.showUnitNumber
    ? `Tema ${theme.numero}`
    : theme.titulo;
  const testAuthors = new Map(
    resources
      .filter(
        (resource) =>
          resource.type === "test" &&
          resource.variant !== "complete" &&
          resource.author?.id &&
          resource.author?.nombre,
      )
      .map((resource) => [resource.author.id, resource.author.nombre]),
  );
  const coverStyle = opposition.covers.resources
    ? ` style="--resource-cover-image: url('${escapeHtml(coverImageUrl(opposition.covers.resources))}')"`
    : "";
  root.innerHTML = `
    <section class="page-heading resource-hero view-heading view-heading-cover" aria-labelledby="theme-title"${coverStyle}>
      <p class="eyebrow">${escapeHtml(currentUnitLabel)}</p>
      <h1 id="theme-title">${escapeHtml(theme.titulo)}</h1>
    </section>

    <section class="catalog-section view-layout view-layout-wide" aria-labelledby="resources-title">
      <div class="section-heading view-section-heading">
        <div>
          <p class="eyebrow">Materiales</p>
          <h2 id="resources-title">Recursos disponibles</h2>
        </div>
        <p id="results-count" class="result-count" aria-live="polite"></p>
      </div>

      ${testAuthors.size
        ? `<div class="resource-filter-bar" role="group" aria-label="Filtrar por autor del test">
            <span>Filtrar por</span>
            <div class="resource-filter-list">
              ${[...testAuthors]
                .map(([authorId, authorName]) => `
                  <button class="filter-button" type="button" data-author-filter="${escapeHtml(authorId)}" aria-pressed="false">
                    Tests ${escapeHtml(formatDisplayTitle(authorName))}
                  </button>
                `)
                .join("")}
            </div>
          </div>`
        : ""}

      <div id="resource-list" class="resource-grid"></div>
      <div class="portal-back-action">
        <a class="button button-secondary portal-back-button" href="#/oposiciones/${encodeURIComponent(opposition.id)}">
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m15 18-6-6 6-6"></path></svg>
          ${escapeHtml(labels.backLabel)}
        </a>
      </div>
    </section>
    ${resources.some(supportsTestLaunchConfiguration) ? testLaunchDialog() : ""}
  `;

  const list = root.querySelector("#resource-list");
  const count = root.querySelector("#results-count");

  function updateList(filteredResources) {
    count.textContent = plural(filteredResources.length, "recurso", "recursos");
    if (!filteredResources.length) {
      list.innerHTML = resources.length
        ? `<div class="empty-card"><h3>Sin resultados</h3><p>Prueba a cambiar la búsqueda o el filtro.</p></div>`
        : `<div class="empty-card"><h3>Contenido en preparación</h3><p>Todavía no hay recursos disponibles en este apartado.</p></div>`;
      return;
    }

    list.innerHTML = filteredResources
      .map((resource) => {
        const test = resource.data;
        const isComplete = resource.variant === "complete";
        const usesLaunchConfiguration = supportsTestLaunchConfiguration(resource);
        const hasOrderSelector = (resource.orderModes?.length ?? 0) > 1;
        const isRangeBuilder = resource.questionSelection?.type === "range";
        const isTheory = resource.type === "teoria";
        const isSummary = resource.type === "resumen";
        const isExplanation = resource.type === "explicacion";
        const isPracticalCase = resource.type === "caso-practico";
        const availableCount = resource.type === "test"
          ? availableQuestionCount(test)
          : 0;
        const unavailableCount = resource.type === "test"
          ? unavailableQuestionCount(test)
          : 0;
        const questionCountLabel = resource.questionCountLabel ??
          `${availableCount} ${availableCount === 1 ? "pregunta" : "preguntas"}${
            unavailableCount
              ? ` · ${unavailableCount} no ${unavailableCount === 1 ? "disponible" : "disponibles"}`
              : ""
          }`;
        const hasRelatedTheory = Boolean(resource.relatedTheory);
        const theoryNotice = resource.theoryNotice;
        const usesLightTestTitle = resource.type === "test" && !isComplete;
        const resourceTypeLabel = isComplete
          ? "Test completo"
          : resource.type === "test" && resource.author?.nombre
            ? `Test ${formatDisplayTitle(resource.author.nombre)}`
            : resource.type === "test"
              ? "Test"
              : isTheory
                ? "Teoría"
                : isSummary
                  ? "Resumen"
                  : isExplanation
                  ? "Explicación"
                  : isPracticalCase
                    ? "Caso práctico"
                  : resource.type;
        const href = resource.type === "test"
          ? `#/test/${encodeURIComponent(resource.id)}`
          : isPracticalCase
            ? `#/caso-practico/${encodeURIComponent(resource.id)}`
            : resource.href;
        const directHref =
          resource.defaultOrder && resource.defaultOrder !== "natural"
            ? `${href}/${encodeURIComponent(resource.defaultOrder)}`
            : href;
        const actionLabel = resource.type === "test"
          ? resource.actionLabel ?? "Empezar test"
          : isTheory
            ? "Consultar teoría"
            : isSummary
              ? "Consultar resumen"
              : isExplanation
                ? "Consultar explicación"
              : isPracticalCase
                ? "Empezar"
            : resource.actionLabel ?? "Abrir recurso";
        return `
          <article class="resource-card ${isComplete ? "resource-card-complete" : ""} ${isTheory ? "resource-card-theory" : ""} ${isSummary ? "resource-card-summary" : ""} ${isExplanation ? "resource-card-explanation" : ""} ${isPracticalCase ? "resource-card-practical" : ""}">
            <div class="card-topline">
              <span class="resource-type ${isComplete ? "resource-type-complete" : ""} ${isTheory ? "resource-type-theory" : ""} ${isSummary ? "resource-type-summary" : ""} ${isExplanation ? "resource-type-explanation" : ""} ${isPracticalCase ? "resource-type-practical" : ""}">${escapeHtml(resourceTypeLabel)}</span>
              ${isPracticalCase
                ? `<span class="question-count">${plural(test.casos.length, "caso", "casos")} · ${plural(test.preguntas.length, "pregunta", "preguntas")}</span>`
                : resource.type === "test"
                ? `<span class="question-count">${escapeHtml(questionCountLabel)}</span>`
                : ""}
            </div>
            <h3 class="${usesLightTestTitle ? "resource-test-title" : ""}">${escapeHtml(formatDisplayTitle(resource.title))}</h3>
            ${isComplete
              ? '<p class="complete-description">Reúne todas las preguntas disponibles de este tema.</p>'
              : isTheory
                ? '<p class="complete-description">Consulta el contenido del tema en formato de lectura estructurada o accede al PDF original.</p>'
                : isSummary
                  ? `<p class="complete-description">${escapeHtml(resource.description)}</p>`
                : isExplanation
                  ? `<p class="complete-description">${escapeHtml(resource.description)}</p>`
                : isPracticalCase
                  ? `<p class="complete-description">${escapeHtml(resource.description)}</p>`
                : resource.description
                  ? `<p class="complete-description">${escapeHtml(resource.description)}</p>`
                  : ""}
            ${usesLaunchConfiguration && isRangeBuilder
              ? `<form class="range-test-builder" data-range-test-form data-test-id="${escapeHtml(resource.id)}" data-total-questions="${test.preguntas.length}" novalidate>
                  <label for="range-${escapeHtml(resource.id)}">Rango de preguntas</label>
                  <div class="range-test-controls">
                    <input id="range-${escapeHtml(resource.id)}" data-question-range type="text" inputmode="numeric" autocomplete="off" placeholder="Ej. 10-50" aria-describedby="range-help-${escapeHtml(resource.id)} range-error-${escapeHtml(resource.id)}">
                    <button class="resource-action" type="submit">Continuar</button>
                  </div>
                  <p id="range-help-${escapeHtml(resource.id)}" class="range-test-help">Desde la pregunta 1 hasta la ${test.preguntas.length}.</p>
                  <p id="range-error-${escapeHtml(resource.id)}" class="range-test-error" data-range-error role="alert" hidden>Escribe un rango válido, por ejemplo 10-50.</p>
                </form>`
              : usesLaunchConfiguration
                ? `<div class="resource-card-actions">
                    ${hasRelatedTheory
                      ? `<button class="resource-theory-action" type="button" data-related-theory="${escapeHtml(resource.id)}">Consultar teoría</button>`
                      : theoryNotice
                        ? `<span class="resource-theory-notice">${escapeHtml(theoryNotice)}</span>`
                        : ""}
                    <button class="resource-action" type="button" data-test-launch="${escapeHtml(resource.id)}">${escapeHtml(actionLabel)}</button>
                  </div>`
              : hasOrderSelector
                ? `<div class="order-selector" role="group" aria-label="Orden de las preguntas">
                    <span>Elige el orden</span>
                    <div class="order-actions">
                      <a class="resource-action" href="${escapeHtml(href)}/natural">Orden natural</a>
                      <a class="resource-action" href="${escapeHtml(href)}/aleatorio">Orden aleatorio</a>
                    </div>
                  </div>`
              : isTheory
                ? `<div class="resource-card-theory-actions">
                    <button class="resource-action" type="button" data-theory-resource="${escapeHtml(resource.id)}">${escapeHtml(actionLabel)}</button>
                    <a class="theory-pdf-link" href="${escapeHtml(resource.source.url)}" target="_blank" rel="noopener" aria-label="Abrir el PDF de la teoría en otra pestaña" title="Abrir PDF">
                      <svg viewBox="0 0 24 24" aria-hidden="true">
                        <path d="M7 3.75h6.8L18 7.95v12.3H7z"></path>
                        <path d="M13.5 3.75V8.2H18M9.5 15.6h5M9.5 12.5h5"></path>
                      </svg>
                      <span>PDF</span>
                    </a>
                  </div>`
                : isSummary
                  ? `<button class="resource-action" type="button" data-summary-resource="${escapeHtml(resource.id)}">${escapeHtml(actionLabel)}</button>`
                : isExplanation
                  ? `<button class="resource-action" type="button" data-explanation-resource="${escapeHtml(resource.id)}">${escapeHtml(actionLabel)}</button>`
                : isPracticalCase
                  ? `<div class="resource-card-theory-actions">
                      <a class="resource-action" href="${escapeHtml(directHref)}">${escapeHtml(actionLabel)}</a>
                      <a class="theory-pdf-link" href="${escapeHtml(resource.source.url)}" target="_blank" rel="noopener" aria-label="Abrir el PDF del caso práctico en otra pestaña" title="Abrir PDF">
                        <svg viewBox="0 0 24 24" aria-hidden="true">
                          <path d="M7 3.75h6.8L18 7.95v12.3H7z"></path>
                          <path d="M13.5 3.75V8.2H18M9.5 15.6h5M9.5 12.5h5"></path>
                        </svg>
                        <span>PDF</span>
                      </a>
                    </div>`
                : `<div class="resource-card-actions">
                    ${hasRelatedTheory
                      ? `<button class="resource-theory-action" type="button" data-related-theory="${escapeHtml(resource.id)}">Consultar teoría</button>`
                      : theoryNotice
                        ? `<span class="resource-theory-notice">${escapeHtml(theoryNotice)}</span>`
                      : ""}
                    <a class="resource-action" href="${escapeHtml(directHref)}">${escapeHtml(actionLabel)}</a>
                  </div>`}
          </article>
        `;
      })
      .join("");
  }

  updateList(resources);
  return { updateList };
}
