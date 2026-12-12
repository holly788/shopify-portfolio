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
  const bg = { decor: 'haven-hue-homepage.png 25%', fashion: 'maison-sienna-homepage.png 75%' };
  document.head.append(Object.assign(document.createElement('link'), { rel: 'stylesheet', href: 'css/hero-tiles.css' }));
  if (hero) hero.innerHTML = '<div class="studio">' + [
    ['decor', '#haven-hue', 'Home décor', 'Haven & Hue'],
    ['fashion', '#maison-sienna', 'Fashion', 'Maison Sienna'],
    ['next', '#work', 'Project 03', 'Coming soon'],
    ['next', '#work', 'Project 04', 'Coming soon']
  ].map(t => {
    const [file, x] = (bg[t[0]] || '').split(' ');
    const art = file ? `<i class="tile-bg" style="background-image:url(images/${file});background-position:${x} top"></i>` : '<i class="tile-bg"></i>';
    return `<a class="studio-${t[0]}" href="${t[1]}">${art}<strong>${t[2]}</strong><span>${t[3]}</span></a>`;
  }).join('') + '</div>';

  const names = ['Homepage', 'Collections', 'Products', 'Product page'];
  const haven = ['homepage', 'collections', 'featured-products', 'product-page'];
  document.querySelectorAll('.work-card').forEach((card, i) => {
    const media = card.querySelector('.work-media');
    const box = document.createElement('div');
    box.className = 'shots' + (i === 1 ? ' shots-maison' : i > 1 ? ' shots-next' : '');
    const shots = i === 0 ? ['haven-hue-', haven] : ['maison-sienna-', ['homepage', 'collections', 'products', 'product-page']];
    const brand = i === 0 ? 'Haven & Hue' : 'Maison Sienna';
    box.innerHTML = names.map((n, k) => i < 2
      ? `<figure><img src="images/${shots[0]}${shots[1][k]}.png" alt="${brand} ${n.toLowerCase()}" onerror="this.outerHTML='<div><span>Screenshot to follow</span></div>'"><figcaption>${n}</figcaption></figure>`
      : `<figure><div><span>Coming soon</span></div><figcaption>${n}</figcaption></figure>`).join('');
    media.replaceWith(box);
  });

  const cover = document.querySelector('.maison-cover');
  if (cover) {
    const pic = new Image();
    pic.alt = 'Maison Sienna storefront homepage';
    pic.style.cssText = 'display:block;width:100%;height:auto';
    pic.onload = () => {
      const a = document.createElement('a');
      a.href = cover.href; a.target = '_blank'; a.rel = 'noopener noreferrer';
      a.setAttribute('aria-label', cover.getAttribute('aria-label'));
      a.style.cssText = 'align-self:center;background:#111011;border:1px solid #292929';
      a.appendChild(pic);
      cover.replaceWith(a);
    };
    pic.src = 'images/maison-sienna-homepage.png';
  }
})();
