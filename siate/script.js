(() => {
  const projectGrid = document.getElementById("project-grid");
  const projects = Array.isArray(window.PORTFOLIO_PROJECTS) ? window.PORTFOLIO_PROJECTS : [];

  const safeUrl = (value) => {
    if (!value || typeof value !== "string") return "";
    try {
      const url = new URL(value, window.location.href);
      return ["http:", "https:"].includes(url.protocol) ? url.href : "";
    } catch {
      return "";
    }
  };

  const createProjectCard = (project) => {
    const card = document.createElement("article");
    card.className = "project-card";

    const cover = document.createElement("div");
    cover.className = "project-cover";
    if (project.image) {
      const image = document.createElement("img");
      image.src = project.image;
      image.alt = project.title ? `Изображение проекта: ${project.title}` : "Изображение проекта";
      image.loading = "lazy";
      image.onerror = () => {
        cover.innerHTML = '<div class="project-placeholder"><b>⌁</b><span>ИЗОБРАЖЕНИЕ НЕ ДОБАВЛЕНО</span></div>';
      };
      cover.append(image);
    } else {
      const placeholder = document.createElement("div");
      placeholder.className = "project-placeholder";
      const symbol = document.createElement("b");
      symbol.textContent = "⌁";
      const label = document.createElement("span");
      label.textContent = "МАТЕРИАЛЫ ПРОЕКТА БУДУТ ДОБАВЛЕНЫ";
      placeholder.append(symbol, label);
      cover.append(placeholder);
    }

    const body = document.createElement("div");
    body.className = "project-body";
    const meta = document.createElement("div");
    meta.className = "project-meta";
    const category = document.createElement("span");
    category.textContent = project.category || "Проект";
    const status = document.createElement("span");
    status.textContent = project.status || "";
    meta.append(category, status);

    const title = document.createElement("h3");
    title.textContent = project.title || "Без названия";
    const description = document.createElement("p");
    description.className = "project-description";
    description.textContent = project.description || "";

    body.append(meta, title, description);

    if (Array.isArray(project.features) && project.features.length) {
      const list = document.createElement("ul");
      list.className = "project-features";
      project.features.forEach((feature) => {
        const item = document.createElement("li");
        item.textContent = feature;
        list.append(item);
      });
      body.append(list);
    }

    if (Array.isArray(project.technologies) && project.technologies.length) {
      const tags = document.createElement("div");
      tags.className = "tag-list";
      project.technologies.forEach((technology) => {
        const tag = document.createElement("span");
        tag.className = "tag";
        tag.textContent = technology;
        tags.append(tag);
      });
      body.append(tags);
    }

    const links = document.createElement("div");
    links.className = "project-links";
    const github = safeUrl(project.github);
    const video = safeUrl(project.video);
    if (github) {
      const link = document.createElement("a");
      link.href = github; link.target = "_blank"; link.rel = "noopener noreferrer";
      link.textContent = "GitHub ↗"; links.append(link);
    }
    if (video) {
      const link = document.createElement("a");
      link.href = video; link.target = "_blank"; link.rel = "noopener noreferrer";
      link.textContent = "Видео проекта ↗"; links.append(link);
    }
    if (!github && !video) {
      const note = document.createElement("span");
      note.className = "muted-link";
      note.textContent = "Ссылки будут добавлены";
      links.append(note);
    }
    body.append(links);
    card.append(cover, body);
    return card;
  };

  if (projectGrid) {
    if (projects.length) projects.forEach((project) => projectGrid.append(createProjectCard(project)));
    else projectGrid.textContent = "Проекты скоро появятся.";
  }

  const toggle = document.querySelector(".menu-toggle");
  const nav = document.getElementById("main-nav");
  if (toggle && nav) {
    toggle.addEventListener("click", () => {
      const open = toggle.getAttribute("aria-expanded") === "true";
      toggle.setAttribute("aria-expanded", String(!open));
      nav.classList.toggle("is-open", !open);
    });
    nav.querySelectorAll("a").forEach((link) => link.addEventListener("click", () => {
      toggle.setAttribute("aria-expanded", "false");
      nav.classList.remove("is-open");
    }));
  }

  const year = document.getElementById("year");
  if (year) year.textContent = String(new Date().getFullYear());
})();
