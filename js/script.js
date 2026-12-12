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
  const names = ['Homepage', 'Collections', 'Products', 'Product page'];
  const haven = ['homepage', 'collections', 'featured-products', 'product-page'];
  document.querySelectorAll('.work-card').forEach((card, i) => {
    const media = card.querySelector('.work-media');
    if (!media || i > 1) return;
    const box = document.createElement('div');
    box.className = 'shots' + (i === 1 ? ' shots-maison' : '');
    const shots = i === 0 ? ['haven-hue-', haven] : ['maison-sienna-', ['homepage', 'collections', 'products', 'product-page']];
    const brand = i === 0 ? 'Haven & Hue' : 'Maison Sienna';
    box.innerHTML = names.map((n, k) => {
      const file = `images/${shots[0]}${shots[1][k]}.webp`;
      return `<figure><img src="${file}" alt="${brand} ${n.toLowerCase()}" loading="lazy" decoding="async" fetchpriority="low" onerror="this.outerHTML='<div><span>Screenshot to follow</span></div>'"><figcaption>${n}</figcaption></figure>`;
    }).join('');
    media.replaceWith(box);
  });

  const cover = document.querySelector('.maison-cover');
  if (cover) {
    const pic = new Image();
    pic.alt = 'Maison Sienna storefront homepage';
    pic.loading = 'lazy';
    pic.decoding = 'async';
    pic.fetchPriority = 'low';
    pic.style.cssText = 'display:block;width:100%;height:auto';
    pic.onload = () => {
      const a = document.createElement('a');
      a.href = cover.href; a.target = '_blank'; a.rel = 'noopener noreferrer';
      a.setAttribute('aria-label', cover.getAttribute('aria-label'));
      a.style.cssText = 'align-self:center;background:#111011;border:1px solid #292929';
      a.appendChild(pic);
      cover.replaceWith(a);
    };
    pic.src = 'images/maison-sienna-homepage.webp';
  }
})();
