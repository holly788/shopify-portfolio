(() => {
  const button = document.querySelector(".menu-toggle");
  const nav = document.querySelector("#primary-nav");

  if (button && nav) {
    const closeMenu = () => {
      button.setAttribute("aria-expanded", "false");
      button.setAttribute("aria-label", "Open menu");
      nav.classList.remove("is-open");
    };

    button.addEventListener("click", () => {
      const open = button.getAttribute("aria-expanded") === "true";
      button.setAttribute("aria-expanded", String(!open));
      button.setAttribute("aria-label", open ? "Open menu" : "Close menu");
      nav.classList.toggle("is-open", !open);
    });

    nav.querySelectorAll("a").forEach(link => link.addEventListener("click", closeMenu));
    document.addEventListener("keydown", event => {
      if (event.key === "Escape") {
        closeMenu();
        button.focus();
      }
    });
  }

  const year = document.querySelector("#year");
  if (year) year.textContent = new Date().getFullYear();
})();
(() => {
  const root = document.documentElement, button = document.createElement('button');
  button.type = 'button';
  button.className = 'theme-toggle';
  const set = dark => { root.classList.toggle('dark', dark); button.textContent = dark ? 'Light mode' : 'Dark mode'; };
  let saved = null;
  try { saved = localStorage.getItem('theme'); } catch (e) {}
  set(saved === 'dark');
  button.onclick = () => {
    const dark = !root.classList.contains('dark');
    set(dark);
    try { localStorage.setItem('theme', dark ? 'dark' : 'light'); } catch (e) {}
  };
  document.body.appendChild(button);
})();
