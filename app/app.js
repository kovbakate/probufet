/* PRO.BUFET — Telegram Mini App по ТЗ № 2.
   Ссылки, видео и режим доступа настраиваются в config.js. */

const CFG = window.PB_CONFIG || {};
const tg = window.Telegram && window.Telegram.WebApp;
const tgUser = (tg && tg.initDataUnsafe && tg.initDataUnsafe.user) || null;

/* ---------- Материалы (одни и те же файлы для уроков и библиотеки) ---------- */
const MATERIALS = [
  { id: "rules", n: "01", icon: "doc", file: "files/01-pravila.pdf", cover: "img/covers/01-pravila.jpg", meta: "PDF · 2 стр.",
    title: "Основные правила работы фуршетного мастера",
    text: "Санитарные требования, самозанятость, правила хранения продуктов и заготовок." },
  { id: "inventory", n: "02", icon: "list", file: "files/02-inventar.pdf", cover: "img/covers/02-inventar.jpg", meta: "PDF · 1 стр.",
    title: "Чек-лист инвентаря",
    text: "Готовый список оборудования и кухонного инвентаря, который понадобится для начала работы." },
  { id: "plan", n: "03", icon: "check", file: "files/03-plan-zapuska.pdf", cover: "img/covers/03-plan-zapuska.jpg", meta: "PDF · 1 стр.",
    title: "Пошаговый план запуска",
    text: "Последовательность действий от подготовки продукта до поиска первых клиентов." },
  { id: "menu", n: "04", icon: "book", file: "files/04-menu.pdf", cover: "img/covers/04-menu.jpg", mockup: "img/mockups/menu.jpg", meta: "PDF · 10 стр.",
    title: "Меню фуршетных боксов и детское меню",
    text: "14 видов фуршетных боксов и 5 позиций детского меню с составом и описаниями.", gallery: true },
  { id: "techcards", n: "05", icon: "book", file: "files/05-tehkarty.pdf", cover: "img/covers/05-tehkarty.jpg", mockup: "img/mockups/tehkarty.jpg", meta: "PDF · 31 стр.",
    title: "Сборник технологических карт",
    text: "Готовые рецептуры, граммовки и пошаговые инструкции по приготовлению закусок и полуфабрикатов." },
  { id: "purchases", n: "06", icon: "cart", file: "files/06-zakupki.pdf", cover: "img/covers/06-zakupki.jpg", meta: "PDF · 4 стр.",
    title: "Список закупки продуктов и упаковки",
    text: "Что и в каком количестве приобрести для пробного приготовления, расходные материалы и ссылки на маркетплейсы." },
  { id: "portions", n: "07", icon: "doc", file: "files/07-skolko-zakusok.pdf", cover: "img/covers/07-skolko-zakusok.jpg", meta: "PDF · 1 стр.",
    title: "Памятка «Сколько закусок предложить?»",
    text: "Рекомендации по составлению меню в зависимости от формата мероприятия и количества гостей." },
  { id: "calc", n: "08", icon: "calc", file: "files/08-kalkulyator.xlsx", cover: "img/covers/08-kalkulyator.jpg", mockup: "img/mockups/kalkulyator.jpg", meta: "Excel · формулы сохранены",
    title: "Автоматический калькулятор себестоимости",
    text: "Готовая редактируемая Excel-таблица, которая поможет рассчитать себестоимость продукции и определить цену продажи.",
    excel: true },
];
const mat = (id) => MATERIALS.find((m) => m.id === id);

/* ---------- Уроки ---------- */
const LESSONS = [
  { id: 1, img: "img/lesson1.jpg",
    title: "Как начать своё дело с фуршетных боксов",
    text: "В этом уроке вы познакомитесь с опытом Марьям, узнаете об особенностях ниши, разберётесь, с чего начать и как подготовиться к работе без лишних вложений.",
    materials: ["rules", "inventory", "plan"] },
  { id: 2, img: "img/lesson2.jpg",
    title: "Что продавать и где искать первые заказы",
    text: "В этом уроке вы узнаете, как сформировать ассортимент, оптимизировать закупки, подготовить продукт к продаже и начать поиск первых клиентов.",
    materials: ["menu", "techcards", "purchases", "portions", "calc"] },
  { id: 3, img: "img/lesson3.jpg",
    title: "Как создать каталог своего меню с помощью ИИ",
    text: "В этом уроке вы узнаете, как самостоятельно создать красивый каталог продукции с фотографиями, описаниями и ценами с помощью искусственного интеллекта.",
    materials: ["menu", "techcards"] },
];

const TOPICS = [
  "Начало работы", "Приготовление и рецептуры", "Закупки и упаковка", "Себестоимость и цены",
  "Поиск клиентов", "Создание каталога", "Технический вопрос", "Другое",
];

/* ---------- Иконки ---------- */
const I = {
  chev: '<svg class="chev" viewBox="0 0 24 24"><path d="m9 6 6 6-6 6"/></svg>',
  back: '<svg viewBox="0 0 24 24"><path d="m15 6-6 6 6 6"/></svg>',
  play: '<svg viewBox="0 0 24 24"><path d="M8 5.2v13.6L18.5 12z"/></svg>',
  check: '<svg viewBox="0 0 24 24"><path d="m5 12.5 4.5 4.5L19 7.5" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  download: '<svg class="dl" viewBox="0 0 24 24"><path d="M12 4v11m-4.5-4.5L12 15l4.5-4.5M5 19.5h14"/></svg>',
  dlBtn: '<svg viewBox="0 0 24 24"><path d="M12 4v11m-4.5-4.5L12 15l4.5-4.5M5 19.5h14"/></svg>',
  rowVideo: '<svg class="ico" viewBox="0 0 24 24"><rect x="3.5" y="4.5" width="17" height="15" rx="2.5"/><path d="M10 9v6l5-3z"/></svg>',
  rowFolder: '<svg class="ico" viewBox="0 0 24 24"><path d="M3.5 7.5a2 2 0 0 1 2-2h4l2 2h7a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2h-13a2 2 0 0 1-2-2z"/></svg>',
  rowChat: '<svg class="ico" viewBox="0 0 24 24"><path d="M12 4c4.7 0 8.5 3.1 8.5 7s-3.8 7-8.5 7c-1 0-2-.1-2.9-.4L5 19.5l1.2-3.4C4.6 14.8 3.5 13 3.5 11c0-3.9 3.8-7 8.5-7z"/></svg>',
  doc: '<svg class="ico" viewBox="0 0 24 24"><path d="M7 3.5h7l4 4V20a.5.5 0 0 1-.5.5h-11A.5.5 0 0 1 6 20V4a.5.5 0 0 1 .5-.5z"/><path d="M14 3.5V8h4M9 12.5h6M9 15.5h6"/></svg>',
  list: '<svg class="ico" viewBox="0 0 24 24"><rect x="4.5" y="3.5" width="15" height="17" rx="2"/><path d="M8 8h.01M8 12h.01M8 16h.01M11 8h5M11 12h5M11 16h5"/></svg>',
  check2: '<svg class="ico" viewBox="0 0 24 24"><rect x="4.5" y="4.5" width="15" height="16" rx="2"/><path d="M8.5 3v3M15.5 3v3M8.5 13l2.5 2.5 4.5-5"/></svg>',
  book: '<svg class="ico" viewBox="0 0 24 24"><path d="M4.5 5.5c2.5-1 5-1 7.5.5v13c-2.5-1.5-5-1.5-7.5-.5zM19.5 5.5c-2.5-1-5-1-7.5.5v13c2.5-1.5 5-1.5 7.5-.5z"/></svg>',
  cart: '<svg class="ico" viewBox="0 0 24 24"><path d="M3.5 4.5h2l2.2 10.2a1 1 0 0 0 1 .8h8.6a1 1 0 0 0 1-.8l1.4-6.7H6.4"/><circle cx="9.5" cy="19" r="1.3"/><circle cx="16.5" cy="19" r="1.3"/></svg>',
  calc: '<svg class="ico" viewBox="0 0 24 24"><rect x="5.5" y="3.5" width="13" height="17" rx="2"/><path d="M8.5 7h7v3h-7zM8.5 13.5h.01M12 13.5h.01M15.5 13.5h.01M8.5 17h.01M12 17h.01M15.5 17h.01"/></svg>',
};
const matIcon = (m) => ({ list: I.list, check: I.check2, book: I.book, cart: I.cart, calc: I.calc }[m.icon] || I.doc);

/* ---------- Помощники ---------- */
const $screen = document.getElementById("screen");
const $tabbar = document.getElementById("tabbar");
const go = (hash) => { location.hash = hash; };
const haptic = (t = "light") => tg && tg.HapticFeedback && tg.HapticFeedback.impactOccurred(t);
const absUrl = (path) => new URL(path, location.href).href;

let toastTimer;
function toast(text) {
  const el = document.getElementById("toast");
  el.textContent = text;
  el.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove("show"), 2600);
}

/** Открыть внешнюю ссылку: t.me — внутри Telegram, остальное — во встроенном браузере. */
function openExternal(url) {
  if (!url || /^https:\/\/t\.me\/?$/.test(url)) return toast("Ссылка ещё не настроена (config.js)");
  if (tg && /^https:\/\/t\.me\//.test(url) && tg.openTelegramLink) return tg.openTelegramLink(url);
  if (tg && tg.openLink) return tg.openLink(url);
  window.open(url, "_blank", "noopener");
}

/* Демо-версия для согласования: платные файлы не выкладываются в открытый доступ */
const filesHidden = () => CFG.demoHideFiles && (toast("В демо-версии файлы скрыты — они доступны после покупки"), true);

function openFile(m) {
  haptic();
  if (filesHidden()) return;
  track("material_open", m.id);
  const url = absUrl(m.file);
  if (tg && tg.openLink) tg.openLink(url);
  else window.open(url, "_blank", "noopener");
}

function downloadFile(m) {
  haptic();
  if (filesHidden()) return;
  track("material_download", m.id);
  const url = absUrl(m.file);
  const name = `PRO.BUFET — ${m.title.replace(/[«»?"]/g, "")}.${m.excel ? "xlsx" : "pdf"}`;
  if (tg && tg.downloadFile && tg.isVersionAtLeast && tg.isVersionAtLeast("8.0")) {
    tg.downloadFile({ url, file_name: name });
    return;
  }
  const a = document.createElement("a");
  a.href = url; a.download = name; document.body.appendChild(a); a.click(); a.remove();
}

/* Заготовка под аналитику (ТЗ): пока пишем в консоль, позже — в таблицу/сервис аналитики. */
function track(event, value) {
  console.log("[analytics]", event, value || "", tgUser ? tgUser.id : "");
}

function backLink(hash, text) {
  return `<button class="back" data-go="${hash}">${I.back}${text}</button>`;
}

/* ---------- Экран 1. Главная ---------- */
function renderHome() {
  return `
    <div class="hero">
      <img src="img/hero.jpg" alt="Фуршетные боксы">
      <div class="hero-text">
        <h1 class="title">Фуршетные<br>боксы</h1>
        <p class="kicker">Новое дело</p>
      </div>
    </div>

    <button class="btn" data-go="#/lesson/1">Начать обучение ${I.chev}</button>

    <ul class="list">
      <li><button class="row" data-go="#/lessons">${I.rowVideo}<span class="label">Уроки</span>${I.chev}</button></li>
      <li><button class="row" data-go="#/materials">${I.rowFolder}<span class="label">Материалы</span>${I.chev}</button></li>
      <li><button class="row" data-go="#/ask">${I.rowChat}<span class="label">Задать вопрос</span>${I.chev}</button></li>
    </ul>`;
}

/* ---------- Экран 2. Уроки ---------- */
function renderLessons() {
  const items = LESSONS.map((l) => `
    <li>
      <button class="lesson-card" data-go="#/lesson/${l.id}">
        <span class="thumb"><img src="${l.img}" alt=""></span>
        <span class="meta">
          <span class="num">Урок ${l.id}</span>
          <span class="name">${l.title}</span>
        </span>
        ${I.chev}
      </button>
    </li>`).join("");
  return `<h1 class="title">Уроки</h1><hr class="rule"><ul class="lessons">${items}</ul>`;
}

/* ---------- Экран 3. Страница урока ---------- */
function videoBlock(lesson) {
  const id = (CFG.kinescope || {})[lesson.id];
  if (id) {
    return `<div class="video video-embed">
      <iframe src="https://kinescope.io/embed/${encodeURIComponent(id)}"
        allow="autoplay; fullscreen; picture-in-picture; encrypted-media; gyroscope; accelerometer; clipboard-write; screen-wake-lock"
        allowfullscreen frameborder="0" title="Урок ${lesson.id}"></iframe>
    </div>`;
  }
  return `<div class="video" data-action="no-video">
    <img src="img/hero.jpg" alt="">
    <span class="play">${I.play}</span>
    <span class="video-note">Видео появится после загрузки в Kinescope</span>
  </div>`;
}

function renderLesson(param) {
  const lesson = LESSONS.find((l) => l.id === Number(param)) || LESSONS[0];
  track("lesson_open", lesson.id);
  const isLast = lesson.id === LESSONS.length;
  const rows = lesson.materials.map((id) => {
    const m = mat(id);
    return `<li><button class="row" data-go="#/material/${m.id}">${matIcon(m)}<span class="label">${m.title}</span>${I.chev}</button></li>`;
  }).join("");

  return `
    ${backLink("#/lessons", "К списку уроков")}
    <h1 class="title">Урок ${lesson.id}</h1><hr class="rule">
    ${videoBlock(lesson)}
    <h2 class="title lesson-title">${lesson.title}</h2>
    <p class="lead">${lesson.text}</p>

    <p class="section-label">Дополнительные материалы</p>
    <ul class="list">${rows}</ul>

    ${isLast
      ? `<button class="btn" data-go="#/materials">Перейти к материалам ${I.chev}</button>`
      : `<button class="btn" data-go="#/lesson/${lesson.id + 1}">Следующий урок ${I.chev}</button>`}`;
}

/* ---------- Экран 4. Материалы ---------- */
function renderMaterials() {
  const items = MATERIALS.map((m) => `
    <li>
      <div class="row" data-go="#/material/${m.id}" role="button" tabindex="0">
        ${matIcon(m)}<span class="label">${m.title}</span>
        <span data-download="${m.id}" role="button" aria-label="Скачать">${I.download}</span>
      </div>
    </li>`).join("");
  return `<h1 class="title">Материалы</h1><hr class="rule"><ul class="list">${items}</ul>`;
}

/* ---------- Экран 5. Страница материала ---------- */
function renderMaterial(param) {
  const m = mat(param) || MATERIALS[0];
  const gallery = m.gallery ? `
    <div class="big-numbers"><b>14</b> видов фуршетных боксов <span>+</span> <b>5</b> позиций детского меню</div>
    <div class="gallery">${Array.from({ length: 14 }, (_, i) =>
      `<img src="img/boxes/${String(i + 1).padStart(2, "0")}.jpg" alt="" loading="lazy">`).join("")}</div>` : "";

  const actions = m.excel
    ? `<button class="btn" data-download="${m.id}">${I.dlBtn}Скачать калькулятор</button>
       <p class="note">Откройте файл в Excel или Google Таблицах — все формулы сохранены.</p>`
    : `<button class="btn" data-open="${m.id}">Открыть ${I.chev}</button>
       <button class="btn btn-outline" data-download="${m.id}">${I.dlBtn}Скачать</button>`;

  return `
    ${backLink("#/materials", "К материалам")}
    <h1 class="title title-sm">${m.title}</h1><hr class="rule">
    ${m.mockup
      ? `<div class="cover cover-mockup"><img src="${m.mockup}" alt="Обложка: ${m.title}"></div>`
      : `<div class="cover ${m.excel ? "cover-wide" : ""}"><img src="${m.cover}" alt="Обложка: ${m.title}"></div>`}
    <p class="chip-meta">${m.meta}</p>
    <p class="lead lead-dark">${m.text}</p>
    ${gallery}
    ${actions}`;
}

/* ---------- Экран 6. Задать вопрос ---------- */
function renderAsk() {
  const opts = TOPICS.map((t) => `<option>${t}</option>`).join("");
  return `
    <h1 class="title">Задать вопрос Марьям</h1><hr class="rule">
    <p class="lead">Если в процессе обучения у вас возникли вопросы, оставьте их здесь.</p>
    <form id="ask-form" novalidate>
      <div class="field">
        <label for="topic">Тема вопроса</label>
        <div class="select-wrap">
          <select id="topic"><option value="" disabled selected>Выберите тему</option>${opts}</select>
          ${I.chev}
        </div>
      </div>
      <div class="field">
        <label for="question">Ваш вопрос</label>
        <textarea id="question" placeholder="Напишите ваш вопрос"></textarea>
      </div>
      <div class="hint" id="hint"></div>
      <button class="btn" type="submit" id="ask-submit" style="margin-top:6px">Отправить ${I.chev}</button>
    </form>
    <img class="croissant" src="img/croissant.jpg" alt="">`;
}

function renderAskSuccess() {
  return `
    <h1 class="title">Задать вопрос Марьям</h1><hr class="rule">
    <div class="success">
      <div class="badge">${I.check}</div>
      <h3>Спасибо! Ваш вопрос получен</h3>
    </div>
    <button class="btn btn-ghost" data-action="reset-ask">Задать ещё вопрос</button>
    <img class="croissant" src="img/croissant.jpg" alt="">`;
}

function bindAskForm() {
  const form = document.getElementById("ask-form");
  const topic = document.getElementById("topic");
  const question = document.getElementById("question");
  const hint = document.getElementById("hint");
  const submit = document.getElementById("ask-submit");

  [topic, question].forEach((el) => el.addEventListener("input", () => { el.classList.remove("invalid"); hint.textContent = ""; }));

  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    if (!topic.value) { topic.classList.add("invalid"); hint.textContent = "Выберите тему вопроса"; return; }
    if (question.value.trim().length < 3) { question.classList.add("invalid"); hint.textContent = "Напишите ваш вопрос"; return; }

    const payload = {
      date: new Date().toISOString(),
      name: tgUser ? [tgUser.first_name, tgUser.last_name].filter(Boolean).join(" ") : "",
      telegram_id: tgUser ? tgUser.id : "",
      username: tgUser && tgUser.username ? "@" + tgUser.username : "",
      topic: topic.value,
      text: question.value.trim(),
      initData: tg ? tg.initData : "",
    };

    submit.disabled = true;
    try {
      if (CFG.questionsEndpoint) {
        // text/plain — чтобы Google Apps Script принял запрос без лишних проверок браузера
        await fetch(CFG.questionsEndpoint, { method: "POST", mode: "no-cors", headers: { "Content-Type": "text/plain;charset=utf-8" }, body: JSON.stringify(payload) });
      } else {
        console.log("Вопрос (таблица ещё не подключена):", payload);
      }
      track("question_sent", payload.topic);
      tg && tg.HapticFeedback && tg.HapticFeedback.notificationOccurred("success");
      $screen.innerHTML = renderAskSuccess();
    } catch (err) {
      submit.disabled = false;
      hint.textContent = "Не удалось отправить. Проверьте интернет и попробуйте ещё раз.";
    }
  });
}

/* ---------- Служебные экраны ---------- */
function renderNoAccess() {
  const id = tgUser ? `<p class="tg-id">Ваш Telegram ID: <b>${tgUser.id}</b></p>` : "";
  return `
    <div class="service">
      <img class="service-img" src="img/boxes/12.jpg" alt="">
      <h1 class="title title-sm">Доступ не активирован</h1>
      <p class="lead lead-dark">Чтобы получить доступ к урокам и практическим материалам PRO.BUFET, необходимо приобрести обучение.</p>
      <button class="btn" data-ext="buyUrl">Купить обучение ${I.chev}</button>
      <button class="btn btn-outline" data-ext="siteUrl">Узнать подробнее</button>
      <button class="link-btn" data-ext="buyUrl">Я уже оплатил</button>
      ${id}
    </div>`;
}

function renderExpired() {
  return `
    <div class="service">
      <img class="croissant" src="img/croissant.jpg" alt="">
      <h1 class="title title-sm">Срок доступа завершён</h1>
      <p class="lead lead-dark">Срок вашего доступа к обучению завершён. Спасибо, что проходили этот путь вместе с нами!</p>
      <button class="btn" data-ext="contactUrl">Связаться с нами ${I.chev}</button>
    </div>`;
}

/* ---------- Маршрутизация ---------- */
const ROUTES = {
  home:        { render: renderHome,      tab: "home" },
  lessons:     { render: renderLessons,   tab: "lessons" },
  lesson:      { render: renderLesson,    tab: "lessons",   parent: "#/lessons" },
  materials:   { render: renderMaterials, tab: "materials" },
  material:    { render: renderMaterial,  tab: "materials", parent: "#/materials" },
  ask:         { render: renderAsk,       tab: "ask" },
  "no-access": { render: renderNoAccess,  service: true },
  expired:     { render: renderExpired,   service: true },
};

/* Пока проверка доступа ручная: режим берётся из config.js.
   Позже здесь будет запрос к таблице покупателей по Telegram ID. */
function accessScreen() {
  if (CFG.accessMode === "none") return "no-access";
  if (CFG.accessMode === "expired") return "expired";
  return null;
}

let currentParent = null;

function router() {
  let [, name = "home", param] = location.hash.replace(/^#/, "").split("/");
  const blocked = accessScreen();
  if (blocked) name = blocked;
  const route = ROUTES[name] || ROUTES.home;

  $screen.innerHTML = route.render(param);
  $screen.style.animation = "none"; void $screen.offsetWidth; $screen.style.animation = "";
  window.scrollTo(0, 0);

  $tabbar.hidden = !!route.service;
  document.body.classList.toggle("no-tabbar", !!route.service);
  document.querySelectorAll(".tabbar a").forEach((a) => a.classList.toggle("active", a.dataset.tab === route.tab));

  currentParent = route.parent || null;
  if (tg && tg.BackButton) currentParent ? tg.BackButton.show() : tg.BackButton.hide();

  if (name === "ask") bindAskForm();
}

/* ---------- Обработка нажатий ---------- */
document.addEventListener("click", (e) => {
  const dl = e.target.closest("[data-download]");
  if (dl) { e.stopPropagation(); return downloadFile(mat(dl.dataset.download)); }

  const op = e.target.closest("[data-open]");
  if (op) return openFile(mat(op.dataset.open));

  const ext = e.target.closest("[data-ext]");
  if (ext) {
    haptic();
    const key = ext.dataset.ext;
    const url = CFG[key] || (key === "siteUrl" ? CFG.buyUrl : "");
    return openExternal(url);
  }

  const act = e.target.closest("[data-action]");
  if (act) {
    const a = act.dataset.action;
    if (a === "no-video") { haptic(); return toast("Видео появится после загрузки в Kinescope"); }
    if (a === "reset-ask") { $screen.innerHTML = renderAsk(); bindAskForm(); return; }
  }

  const link = e.target.closest("[data-go]");
  if (link) { haptic(); go(link.dataset.go); }
});

document.addEventListener("keydown", (e) => {
  if (e.key === "Enter" && e.target.matches("[data-go][tabindex]")) go(e.target.dataset.go);
});

/* ---------- Запуск ---------- */
if (tg) {
  tg.ready();
  tg.expand();
  try {
    tg.setHeaderColor("#FBF4EC");
    tg.setBackgroundColor("#FBF4EC");
    tg.setBottomBarColor && tg.setBottomBarColor("#FBF4EC");
  } catch (_) {}
  tg.BackButton && tg.BackButton.onClick(() => currentParent && go(currentParent));
}
track("app_open");

window.addEventListener("hashchange", router);
router();
