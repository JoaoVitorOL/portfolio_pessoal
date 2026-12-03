const PAGE_SIZE = 3;
let activeObserver;
let activeLanguageHandler;

export function inicializarPaginacaoProjetos() {
  if (activeObserver) {
    activeObserver.disconnect();
    activeObserver = undefined;
  }
  if (activeLanguageHandler) {
    document.removeEventListener("portfolio-language-change", activeLanguageHandler);
    activeLanguageHandler = undefined;
  }

  const container = document.getElementById("videos-container");
  const pagination = document.getElementById("videos-paginacao");
  if (!container || !pagination) return;

  const cards = Array.from(container.querySelectorAll(".videos-container-video"));
  if (cards.length === 0) return;

  let currentPage = 1;
  let mediaObserver;
  const totalPages = Math.ceil(cards.length / PAGE_SIZE);

  function loadVisibleMedia(card) {
    const video = card.querySelector("video");
    if (!video || video.dataset.loaded === "true") return;

    if (video.dataset.poster) {
      video.poster = video.dataset.poster;
      delete video.dataset.poster;
    }

    let hasSource = false;
    video.querySelectorAll("source[data-src]").forEach(source => {
      source.src = source.dataset.src;
      delete source.dataset.src;
      hasSource = true;
    });

    if (hasSource) {
      video.dataset.loaded = "true";
      video.load();
    }
  }

  if ("IntersectionObserver" in window) {
    mediaObserver = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        loadVisibleMedia(entry.target);
        mediaObserver.unobserve(entry.target);
      });
    });
    activeObserver = mediaObserver;
  }

  function renderPagination() {
    const lang = localStorage.getItem("lang") || "en";
    const labels = lang === "pt"
      ? { previous: "Anterior", next: "Próxima", page: "Página", of: "de" }
      : { previous: "Previous", next: "Next", page: "Page", of: "of" };

    pagination.replaceChildren();
    pagination.setAttribute("aria-label", lang === "pt" ? "Paginação dos projetos" : "Project pagination");

    const addButton = (label, page, disabled = false, current = false) => {
      const button = document.createElement("button");
      button.type = "button";
      button.textContent = label;
      button.disabled = disabled;
      if (current) button.setAttribute("aria-current", "page");
      if (page !== currentPage && !disabled) {
        button.addEventListener("click", () => {
          showPage(page);
          container.scrollIntoView({ behavior: "smooth", block: "start" });
        });
      }
      pagination.append(button);
    };

    addButton(labels.previous, currentPage - 1, currentPage === 1);
    for (let page = 1; page <= totalPages; page += 1) {
      addButton(String(page), page, false, page === currentPage);
    }
    addButton(labels.next, currentPage + 1, currentPage === totalPages);

    const status = document.createElement("span");
    status.className = "videos-paginacao-status";
    status.setAttribute("aria-live", "polite");
    status.textContent = `${labels.page} ${currentPage} ${labels.of} ${totalPages}`;
    pagination.append(status);
  }

  function showPage(page) {
    currentPage = Math.min(Math.max(page, 1), totalPages);
    const firstVisibleCard = (currentPage - 1) * PAGE_SIZE;

    cards.forEach((card, index) => {
      const visible = index >= firstVisibleCard && index < firstVisibleCard + PAGE_SIZE;
      card.hidden = !visible;
      const video = card.querySelector("video");
      if (!visible && video && !video.paused) video.pause();

      if (visible) {
        if (mediaObserver) mediaObserver.observe(card);
        else loadVisibleMedia(card);
      } else if (mediaObserver) {
        mediaObserver.unobserve(card);
      }
    });

    renderPagination();
  }

  activeLanguageHandler = renderPagination;
  document.addEventListener("portfolio-language-change", activeLanguageHandler);
  showPage(1);
}
