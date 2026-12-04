import {
  experiences,
  experienceLabels,
  projects,
  projectLabels,
  skillGroups
} from "./data/portfolio-content.js";
import { inicializarPaginacaoProjetos } from "./projects-pagination.js";

let languageChangeHandler;

function textFor(value, language) {
  return value?.[language] ?? value?.en ?? "";
}

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, character => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
  })[character]);
}

function renderExperienceList(language) {
  const container = document.getElementById("experiencias-container");
  if (!container) return;

  const labels = experienceLabels[language] ?? experienceLabels.en;
  container.innerHTML = experiences.map(experience => {
    const activities = textFor(experience.activities, language)
      .map(activity => `<li>${activity}</li>`)
      .join("");
    const recommendation = experience.recommendation
      ? `<strong>${escapeHtml(labels.recommendation)}</strong>
         <a class="conteudo-pdf" href="${escapeHtml(experience.recommendation)}" target="_blank" rel="noopener noreferrer" aria-label="${escapeHtml(labels.recommendationAria)}">${escapeHtml(labels.recommendationLink)}</a>`
      : "";

    return `<details class="experiencia">
      <summary><img src="${escapeHtml(experience.logo)}" alt="">${escapeHtml(experience.company)}</summary>
      <div class="conteudo">
        <strong>${escapeHtml(labels.summary)}</strong>
        <p>${textFor(experience.summary, language)}</p>
        <strong>${escapeHtml(labels.period)}</strong>
        <p>${escapeHtml(textFor(experience.period, language))}</p>
        <strong>${escapeHtml(labels.role)}</strong>
        <p>${textFor(experience.role, language)}</p>
        <strong>${escapeHtml(labels.activities)}</strong>
        <ul>${activities}</ul>
        ${recommendation}
      </div>
    </details>`;
  }).join("");
}

function renderProjectList(language) {
  const container = document.getElementById("videos-container");
  if (!container) return;

  const labels = projectLabels[language] ?? projectLabels.en;
  container.innerHTML = projects.map(project => {
    const title = textFor(project.title, language);
    return `<article class="videos-container-video">
      <h3>${escapeHtml(title)}</h3>
      <video controls preload="none" data-poster="${escapeHtml(project.poster)}" aria-label="${escapeHtml(title)}">
        <source data-src="${escapeHtml(project.video)}" type="video/mp4">
      </video>
      <a href="${escapeHtml(project.link)}" target="_blank" rel="noopener noreferrer">${escapeHtml(project.linkLabel)}</a>
      <h5>${escapeHtml(labels.tools)}</h5>
      <p>${escapeHtml(project.tools)}</p>
      <h5>${escapeHtml(labels.description)}</h5>
      <p>${escapeHtml(textFor(project.description, language))}</p>
    </article>`;
  }).join("");
}

function renderSkillGroups(language) {
  const container = document.getElementById("skill-groups");
  if (!container) return;

  container.innerHTML = skillGroups.map(group => `
    <div class="main-aside-separacao"></div>
    <h2>${escapeHtml(textFor(group.title, language))}</h2>
    <div class="main-aside-separacao"></div>
    <ol>${group.items.map(item => `
      <li><img class="aside-svg" src="../assets/svg/${escapeHtml(item.icon)}" alt="">${escapeHtml(item.name)}</li>
    `).join("")}</ol>
  `).join("");
}

function renderDynamicPageContent() {
  const language = localStorage.getItem("lang") || "en";
  renderExperienceList(language);
  renderProjectList(language);
  renderSkillGroups(language);
  inicializarPaginacaoProjetos();
}

export function inicializarConteudoDinamico() {
  if (languageChangeHandler) {
    document.removeEventListener("portfolio-language-change", languageChangeHandler);
  }

  renderDynamicPageContent();
  languageChangeHandler = renderDynamicPageContent;
  document.addEventListener("portfolio-language-change", languageChangeHandler);
}
