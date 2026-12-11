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
(() => {
  const hero = document.querySelector('.campaign-frame');
  if (hero) hero.innerHTML = '<div class="studio">' + [
    ['decor', '#haven-hue', 'Home décor', 'Haven & Hue'],
    ['fashion', '#maison-sienna', 'Fashion', 'Maison Sienna'],
    ['next', '#work', 'Project 03', 'Coming soon'],
    ['next', '#work', 'Project 04', 'Coming soon']
  ].map(t => `<a class="studio-${t[0]}" href="${t[1]}"><strong>${t[2]}</strong><span>${t[3]}</span></a>`).join('') + '</div>';

  const names = ['Homepage', 'Collections', 'Products', 'Product page'];
  const haven = ['homepage', 'collections', 'featured-products', 'product-page'];
  document.querySelectorAll('.work-card').forEach((card, i) => {
    const media = card.querySelector('.work-media');
    const box = document.createElement('div');
    box.className = 'shots' + (i === 1 ? ' shots-maison' : i > 1 ? ' shots-next' : '');
    box.innerHTML = names.map((n, k) => i === 0
      ? `<figure><img src="images/haven-hue-${haven[k]}.png" alt="Haven & Hue ${n.toLowerCase()}"><figcaption>${n}</figcaption></figure>`
      : `<figure><div><span>${i === 1 ? 'Screenshot to follow' : 'Coming soon'}</span></div><figcaption>${n}</figcaption></figure>`).join('');
    media.replaceWith(box);
  });
})();
