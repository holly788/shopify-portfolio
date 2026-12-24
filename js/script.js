(() => {
  "use strict";

  const button = document.querySelector(".menu-toggle");
  const nav = document.querySelector("#primary-nav");

  if (button && nav) {
    const closeMenu = () => {
      button.setAttribute("aria-expanded", "false");
      button.setAttribute("aria-label", "Open menu");
      nav.classList.remove("is-open");
    };

    button.addEventListener("click", () => {
      const isOpen = button.getAttribute("aria-expanded") === "true";
      button.setAttribute("aria-expanded", String(!isOpen));
      button.setAttribute("aria-label", isOpen ? "Open menu" : "Close menu");
      nav.classList.toggle("is-open", !isOpen);
    });

    nav.querySelectorAll("a").forEach(link => {
      link.addEventListener("click", closeMenu);
    });

    document.addEventListener("keydown", event => {
      if (event.key === "Escape" && button.getAttribute("aria-expanded") === "true") {
        closeMenu();
        button.focus();
      }
    });

    document.addEventListener("click", event => {
      if (
        button.getAttribute("aria-expanded") === "true" &&
        !nav.contains(event.target) &&
        !button.contains(event.target)
      ) closeMenu();
    });
  }

  const year = document.querySelector("#year");
  if (year) year.textContent = String(new Date().getFullYear());
})();

(() => {
  "use strict";
  const root = document.documentElement;
  const button = document.createElement("button");
  const themeMeta = document.querySelector("#theme-color");

  button.type = "button";
  button.className = "theme-toggle";
  button.setAttribute("aria-label", "Toggle colour theme");
  button.setAttribute("aria-pressed", "false");
  button.title = "Toggle colour theme";

  const setTheme = dark => {
    root.classList.toggle("dark", dark);
    button.textContent = dark ? "Light mode" : "Dark mode";
    button.setAttribute("aria-pressed", String(dark));
    if (themeMeta) themeMeta.setAttribute("content", dark ? "#111827" : "#F7F8FC");
  };

  let savedTheme = "light";
  try {
    savedTheme = localStorage.getItem("eniola-theme") || "light";
  } catch (_) {}

  setTheme(savedTheme === "dark");

  button.addEventListener("click", () => {
    const dark = !root.classList.contains("dark");
    setTheme(dark);
    try {
      localStorage.setItem("eniola-theme", dark ? "dark" : "light");
    } catch (_) {}
  });

  document.body.appendChild(button);
})();

(() => {
  "use strict";
  const galleryNames = ["Homepage", "Collections", "Products", "Product page"];
  const projects = [
    {
      prefix: "haven-hue-",
      files: ["homepage", "collections", "featured-products", "product-page"],
      brand: "Haven & Hue"
    },
    {
      prefix: "maison-sienna-",
      files: ["homepage", "collections", "products", "product-page"],
      brand: "Maison Sienna"
    }
  ];

  document.querySelectorAll(".work-card").forEach((card, index) => {
    const project = projects[index];
    const media = card.querySelector(".work-media");
    if (!project || !media) return;

    const gallery = document.createElement("div");
    gallery.className = "shots" + (index === 1 ? " shots-maison" : "");
    gallery.setAttribute("aria-label", project.brand + " storefront screenshots");

    project.files.forEach((file, imageIndex) => {
      const figure = document.createElement("figure");
      const image = document.createElement("img");
      const caption = document.createElement("figcaption");

      image.src = "images/" + project.prefix + file + ".webp";
      image.alt = project.brand + " " + galleryNames[imageIndex].toLowerCase();
      image.loading = "lazy";
      image.decoding = "async";
      image.addEventListener("error", () => {
        const fallback = document.createElement("div");
        fallback.textContent = "Screenshot unavailable";
        figure.replaceChild(fallback, image);
      }, { once: true });

      caption.textContent = galleryNames[imageIndex];
      figure.append(image, caption);
      gallery.appendChild(figure);
    });

    media.replaceWith(gallery);
  });
})();
