/* PRO.BUFET — логика лендинга: цена из настроек, кнопки покупки, UTM, аналитика, меню. */
(function () {
  const CFG = window.SITE_CONFIG || {};
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));

  /* ---------- Всплывающее сообщение ---------- */
  let toastTimer;
  function toast(text) {
    const el = $("#toast");
    el.textContent = text;
    el.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove("show"), 2600);
  }

  /* ---------- Цена (меняется в config.js) ---------- */
  const priceText = Number(CFG.price || 4900).toLocaleString("ru-RU").replace(/ |\s/g, " ");
  $$("[data-price]").forEach((el) => (el.textContent = priceText));
  $$("[data-buy-note]").forEach((el) => (el.textContent = CFG.buyNote || ""));

  /* ---------- UTM-метки: запоминаем, откуда пришёл человек ---------- */
  const params = new URLSearchParams(location.search);
  const UTM_KEYS = ["utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term"];
  const utm = {};
  UTM_KEYS.forEach((k) => { if (params.get(k)) utm[k] = params.get(k); });
  if (Object.keys(utm).length) sessionStorage.setItem("pb_utm", JSON.stringify(utm));
  const savedUtm = () => JSON.parse(sessionStorage.getItem("pb_utm") || "{}");

  /* ---------- Яндекс Метрика (включается, когда в config.js указан номер) ---------- */
  const metrikaId = CFG.metrikaId;
  function goal(name, extra) {
    const data = Object.assign({}, savedUtm(), extra || {});
    if (metrikaId && window.ym) window.ym(metrikaId, "reachGoal", name, data);
    console.log("[analytics]", name, data);
  }
  if (metrikaId) {
    (function (m, e, t, r, i, k, a) {
      m[i] = m[i] || function () { (m[i].a = m[i].a || []).push(arguments); };
      m[i].l = 1 * new Date();
      k = e.createElement(t); a = e.getElementsByTagName(t)[0];
      k.async = 1; k.src = r; a.parentNode.insertBefore(k, a);
    })(window, document, "script", "https://mc.yandex.ru/metrika/tag.js", "ym");
    window.ym(metrikaId, "init", { clickmap: true, trackLinks: true, accurateTrackBounce: true, webvisor: true });
    if (!localStorage.getItem("pb_cookie_ok")) $("#cookie").hidden = false;
  }
  $("#cookie-ok").addEventListener("click", () => { localStorage.setItem("pb_cookie_ok", "1"); $("#cookie").hidden = true; });

  /* ---------- Кнопки «Получить доступ» ---------- */
  const buyConfigured = CFG.buyUrl && !/^https:\/\/t\.me\/?$/.test(CFG.buyUrl);
  $$("[data-buy]").forEach((btn) => {
    if (buyConfigured) { btn.href = CFG.buyUrl; btn.target = "_blank"; btn.rel = "noopener"; }
    btn.addEventListener("click", (e) => {
      goal("click_buy", { place: btn.closest("section") ? btn.closest("section").id : "" });
      if (!buyConfigured) { e.preventDefault(); toast("Ссылка на оплату ещё не настроена (config.js → buyUrl)"); }
    });
  });
  $$('a[href="#program"], a[href="#price"]').forEach((a) => a.addEventListener("click", () => goal("click_start", { to: a.getAttribute("href") })));

  /* ---------- Подвал: контакты, реквизиты, документы ---------- */
  const c = CFG.contacts || {};
  const items = [];
  if (c.telegram && !/^https:\/\/t\.me\/?$/.test(c.telegram)) items.push(`<li><a href="${c.telegram}" target="_blank" rel="noopener">Telegram</a></li>`);
  if (c.phone) items.push(`<li><a href="tel:${c.phone.replace(/[^\d+]/g, "")}">${c.phone}</a></li>`);
  if (c.email) items.push(`<li><a href="mailto:${c.email}">${c.email}</a></li>`);
  $("#contacts").innerHTML = items.length ? items.join("") : '<li class="footer-small">Контакты появятся позже</li>';
  $("#requisites").textContent = CFG.requisites || "Реквизиты продавца будут указаны здесь";
  $("#year").textContent = new Date().getFullYear();

  const docs = CFG.docs || {};
  $$("[data-doc]").forEach((a) => {
    const url = docs[a.dataset.doc];
    if (url) { a.href = url; a.target = "_blank"; a.rel = "noopener"; }
    else a.addEventListener("click", (e) => { e.preventDefault(); toast("Документ готовится"); });
  });

  /* ---------- Галерея боксов ---------- */
  // лента фото: набор повторяется дважды, чтобы прокрутка шла бесконечно и без рывка
  const imgs = Array.from({ length: 14 }, (_, i) =>
    `<img src="img/boxes/${String(i + 1).padStart(2, "0")}.jpg" alt="${i < 14 ? "Фуршетный бокс " + (i + 1) : ""}">`).join("");
  $("#gallery").innerHTML = `<div class="gallery-track">${imgs}${imgs.replace(/alt="[^"]*"/g, 'alt="" aria-hidden="true"')}</div>`;

  /* ---------- Мобильное меню ---------- */
  const burger = $("#burger"), nav = $("#nav");
  burger.addEventListener("click", () => {
    const open = !nav.classList.contains("open");
    nav.classList.toggle("open", open);
    burger.setAttribute("aria-expanded", String(open));
  });
  $$("#nav a").forEach((a) => a.addEventListener("click", () => { nav.classList.remove("open"); burger.setAttribute("aria-expanded", "false"); }));

  /* Тень у шапки при прокрутке */
  const header = $(".header");
  const onScroll = () => header.classList.toggle("scrolled", window.scrollY > 8);
  window.addEventListener("scroll", onScroll, { passive: true }); onScroll();

  /* ---------- Маршрут через 6 шагов на телефоне (зигзаг + бегущая стрелка) ---------- */
  function drawRoute() {
    const path = document.querySelector(".path");
    if (!path) return;
    const old = path.querySelector(".route");
    if (old) old.remove();
    if (window.innerWidth >= 700) return;
    // offsetLeft/offsetTop не зависят от анимации появления (сдвига) — линия всегда точно через центры фото
    const pr = { width: path.clientWidth, height: path.clientHeight };
    const posIn = (el) => { let x = 0, y = 0, n = el; while (n && n !== path) { x += n.offsetLeft; y += n.offsetTop; n = n.offsetParent; } return [x, y]; };
    const pts = Array.from(path.querySelectorAll(".path-dot")).map((d) => {
      const [x, y] = posIn(d);
      return [x + d.offsetWidth / 2, y + d.offsetHeight / 2];
    });
    if (pts.length < 2) return;
    let d = "M" + pts[0][0] + " " + pts[0][1];
    for (let i = 1; i < pts.length; i++) {
      const [x0, y0] = pts[i - 1], [x1, y1] = pts[i], k = (y1 - y0) * 0.55;
      d += " C" + x0 + " " + (y0 + k) + " " + x1 + " " + (y1 - k) + " " + x1 + " " + y1;
    }
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const svg = '<svg class="route" viewBox="0 0 ' + pr.width + " " + pr.height + '" aria-hidden="true">' +
      '<path class="line" d="' + d + '"/>' +
      (reduce ? "" : '<path class="arrow" d="M-8 -6 L8 0 L-8 6 Z"><animateMotion dur="10s" repeatCount="indefinite" rotate="auto" path="' + d + '"/></path>') +
      "</svg>";
    path.insertAdjacentHTML("beforeend", svg);
  }
  window.addEventListener("load", drawRoute);
  window.addEventListener("resize", () => { clearTimeout(window.__routeT); window.__routeT = setTimeout(drawRoute, 150); });
  document.querySelectorAll(".path-dot img").forEach((img) => img.addEventListener("load", drawRoute));
  setTimeout(drawRoute, 300);

  /* ---------- Плавное появление блоков ---------- */
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if ("IntersectionObserver" in window && !reduceMotion) {
    // одиночные блоки
    const singles = $$(".section .h2, .price .h2, .lead, .author-head, blockquote, .books-wide, .stat-duo, .note, .price-bar, .center.mt");
    // элементы списков появляются каскадом: у каждого своя небольшая задержка
    const groups = [".num", ".who article", ".acc-list .acc", ".mat-list li",
      ".path li", ".phone", ".steps li", ".checks li"];
    const targets = singles.slice();
    singles.forEach((el) => el.classList.add("reveal"));
    groups.forEach((sel) => $$(sel).forEach((el, i) => {
      el.classList.add("reveal");
      el.style.setProperty("--d", Math.min(i, 8) * 0.07 + "s");
      targets.push(el);
    }));
    const io = new IntersectionObserver((entries) => entries.forEach((en) => {
      if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); }
    }), { rootMargin: "0px 0px -6% 0px" });
    targets.forEach((el) => io.observe(el));

    /* Счётчик цифр 3 / 8 / 6 */
    const counters = $$(".num b, .stat .count");
    const cio = new IntersectionObserver((entries) => entries.forEach((en) => {
      if (!en.isIntersecting) return;
      cio.unobserve(en.target);
      const el = en.target, to = parseInt(el.textContent, 10) || 0, start = performance.now(), dur = 900;
      const tick = (now) => {
        const p = Math.min(1, (now - start) / dur);
        el.textContent = Math.round(to * (1 - Math.pow(1 - p, 3)));
        if (p < 1) requestAnimationFrame(tick);
      };
      el.textContent = "0";
      requestAnimationFrame(tick);
    }), { threshold: 0.6 });
    counters.forEach((el) => cio.observe(el));
  }
})();
