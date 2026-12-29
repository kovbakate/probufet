/* PRO.BUFET — административная часть (прототип).
   Сейчас данные демонстрационные и хранятся только в этом браузере (localStorage).
   Следующий шаг — подключить общее хранилище (Google Таблица / база), чтобы
   изменения видели мини-приложение и бот. Вся работа с данными собрана в load/save. */

const STORE_KEY = "pb_admin_v1";
const AUTH_KEY = "pb_admin_auth";
const DEMO_PASSWORD = "probufet";      // ⚠️ только для демо; в рабочей версии — настоящий вход
const ACCESS_MONTHS = 6;

const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
const esc = (v) => String(v ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

/* ---------- Даты ---------- */
const DAY = 86400000;
const now = () => new Date();
const daysAgo = (n) => new Date(Date.now() - n * DAY).toISOString();
const addMonths = (iso, m) => { const d = new Date(iso); d.setMonth(d.getMonth() + m); return d.toISOString(); };
const fmt = (iso) => iso ? new Date(iso).toLocaleDateString("ru-RU") : "—";
const fmtTime = (iso) => new Date(iso).toLocaleString("ru-RU", { day: "2-digit", month: "2-digit", hour: "2-digit", minute: "2-digit" });

/* ---------- Демо-данные ---------- */
function seed() {
  const buyer = (name, username, tgId, boughtDaysAgo, extra = {}) => {
    const bought = daysAgo(boughtDaysAgo);
    return { id: tgId, name, username, tgId, bought, until: addMonths(bought, ACCESS_MONTHS), disabled: false, activated: true, ...extra };
  };
  return {
    buyers: [
      buyer("Анна Смирнова", "anna_cook", "512340981", 3),
      buyer("Елена Петрова", "lena_buffet", "604118230", 12),
      buyer("Ольга Иванова", "", "733902114", 25, { activated: false }),
      buyer("Ирина Козлова", "irina_k", "455671203", 61),
      buyer("Мария Соколова", "masha_s", "380012557", 120),
      buyer("Татьяна Морозова", "tanya_m", "291774006", 170),
      buyer("Наталья Волкова", "nata_v", "640385512", 196),
      buyer("Светлана Лебедева", "sveta_l", "577200918", 90, { disabled: true }),
    ],
    questions: [
      { id: 1, date: daysAgo(0.2), name: "Анна Смирнова", username: "anna_cook", tgId: "512340981", topic: "Себестоимость и цены", text: "Как в калькуляторе учесть стоимость доставки до клиента?", status: "new", comment: "" },
      { id: 2, date: daysAgo(1), name: "Елена Петрова", username: "lena_buffet", tgId: "604118230", topic: "Закупки и упаковка", text: "Где лучше заказывать коробки 25×25 небольшими партиями?", status: "new", comment: "" },
      { id: 3, date: daysAgo(2), name: "Ольга Иванова", username: "", tgId: "733902114", topic: "Технический вопрос", text: "Не могу скачать калькулятор на телефоне, что делать?", status: "work", comment: "Проверить, открывается ли в Google Таблицах" },
      { id: 4, date: daysAgo(4), name: "Ирина Козлова", username: "irina_k", tgId: "455671203", topic: "Приготовление и рецептуры", text: "Можно ли заменить творожный сыр на рикотту в брускеттах?", status: "done", comment: "Да, ответила в личке" },
      { id: 5, date: daysAgo(6), name: "Мария Соколова", username: "masha_s", tgId: "380012557", topic: "Поиск клиентов", text: "Сколько фото лучше выкладывать в объявление на Авито?", status: "done", comment: "" },
    ],
    lessons: [
      { id: 1, title: "Как начать своё дело с фуршетных боксов", text: "В этом уроке вы познакомитесь с опытом Марьям, узнаете об особенностях ниши, разберётесь, с чего начать и как подготовиться к работе без лишних вложений.", kinescope: "", materials: ["rules", "inventory", "plan"], opens: 42 },
      { id: 2, title: "Что продавать и где искать первые заказы", text: "В этом уроке вы узнаете, как сформировать ассортимент, оптимизировать закупки, подготовить продукт к продаже и начать поиск первых клиентов.", kinescope: "", materials: ["menu", "techcards", "purchases", "portions", "calc"], opens: 35 },
      { id: 3, title: "Как создать каталог своего меню с помощью ИИ", text: "В этом уроке вы узнаете, как самостоятельно создать красивый каталог продукции с фотографиями, описаниями и ценами с помощью искусственного интеллекта.", kinescope: "", materials: ["menu", "techcards"], opens: 27 },
    ],
    materials: [
      { id: "rules", title: "Основные правила работы фуршетного мастера", text: "Санитарные требования, самозанятость, правила хранения продуктов и заготовок.", file: "01-pravila.pdf", updated: daysAgo(1), downloads: 31 },
      { id: "inventory", title: "Чек-лист инвентаря", text: "Готовый список оборудования и кухонного инвентаря, который понадобится для начала работы.", file: "02-inventar.pdf", updated: daysAgo(1), downloads: 28 },
      { id: "plan", title: "Пошаговый план запуска", text: "Последовательность действий от подготовки продукта до поиска первых клиентов.", file: "03-plan-zapuska.pdf", updated: daysAgo(1), downloads: 26 },
      { id: "menu", title: "Меню фуршетных боксов и детское меню", text: "14 видов фуршетных боксов и 5 позиций детского меню с составом и описаниями.", file: "04-menu.pdf", updated: daysAgo(1), downloads: 39 },
      { id: "techcards", title: "Сборник технологических карт", text: "Готовые рецептуры, граммовки и пошаговые инструкции по приготовлению закусок и полуфабрикатов.", file: "05-tehkarty.pdf", updated: daysAgo(1), downloads: 33 },
      { id: "purchases", title: "Список закупки продуктов и упаковки", text: "Что и в каком количестве приобрести для пробного приготовления, расходные материалы и ссылки на маркетплейсы.", file: "06-zakupki.pdf", updated: daysAgo(1), downloads: 22 },
      { id: "portions", title: "Памятка «Сколько закусок предложить?»", text: "Рекомендации по составлению меню в зависимости от формата мероприятия и количества гостей.", file: "07-skolko-zakusok.pdf", updated: daysAgo(1), downloads: 19 },
      { id: "calc", title: "Автоматический калькулятор себестоимости", text: "Готовая редактируемая Excel-таблица, которая поможет рассчитать себестоимость продукции и определить цену продажи.", file: "08-kalkulyator.xlsx", updated: daysAgo(1), downloads: 37 },
    ],
    settings: { price: 4900, months: ACCESS_MONTHS, buyUrl: "", contactUrl: "", notifyTelegram: "" },
  };
}

/* ---------- Хранилище (сейчас — браузер) ---------- */
let db;
function load() {
  try { db = JSON.parse(localStorage.getItem(STORE_KEY)) || seed(); } catch (_) { db = seed(); }
}
function save() {
  try { localStorage.setItem(STORE_KEY, JSON.stringify(db)); } catch (_) {}
}

/* ---------- Уведомления ---------- */
let toastTimer;
function toast(text) {
  const el = $("#toast");
  el.textContent = text;
  el.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove("show"), 2400);
}

/* ---------- Статусы доступа ---------- */
function status(b) {
  if (b.disabled) return { key: "off", label: "Отключён" };
  const left = new Date(b.until) - now();
  if (left < 0) return { key: "expired", label: "Срок истёк" };
  if (left < 14 * DAY) return { key: "soon", label: `Истекает через ${Math.ceil(left / DAY)} дн.` };
  return { key: "active", label: "Активен" };
}
const Q_STATUS = { new: "Новый", work: "В работе", done: "Отвечен" };
const TOPICS = ["Начало работы", "Приготовление и рецептуры", "Закупки и упаковка", "Себестоимость и цены", "Поиск клиентов", "Создание каталога", "Технический вопрос", "Другое"];

/* =================== Экраны =================== */

function viewDashboard() {
  const bs = db.buyers;
  const active = bs.filter((b) => ["active", "soon"].includes(status(b).key)).length;
  const soon = bs.filter((b) => status(b).key === "soon").length;
  const activated = bs.filter((b) => b.activated).length;
  const newQ = db.questions.filter((q) => q.status === "new").length;
  const maxOpen = Math.max(...db.lessons.map((l) => l.opens), 1);
  const maxDl = Math.max(...db.materials.map((m) => m.downloads), 1);
  const topics = TOPICS.map((t) => [t, db.questions.filter((q) => q.topic === t).length]).filter(([, n]) => n);
  const maxT = Math.max(...topics.map(([, n]) => n), 1);
  const bar = (label, n, max) => `<div class="bar-row"><span>${esc(label)}</span><div class="bar"><i style="width:${(n / max) * 100}%"></i></div><b>${n}</b></div>`;

  return `
    <div class="page-head"><div><h1>Обзор</h1><p>Покупатели, активность учеников и вопросы</p></div></div>
    <div class="kpis">
      <div class="kpi"><span>Покупателей</span><b>${bs.length}</b><small>всего оплатили доступ</small></div>
      <div class="kpi"><span>Активный доступ</span><b>${active}</b><small>${soon ? `у ${soon} истекает скоро` : "истекающих нет"}</small></div>
      <div class="kpi"><span>Открыли приложение</span><b>${activated}</b><small>из ${bs.length} покупателей</small></div>
      <div class="kpi"><span>Новые вопросы</span><b>${newQ}</b><small><a href="#/questions">перейти к вопросам</a></small></div>
    </div>
    <div class="grid2">
      <div class="card"><h2>Открытия уроков</h2><div class="bars">${db.lessons.map((l) => bar("Урок " + l.id, l.opens, maxOpen)).join("")}</div></div>
      <div class="card"><h2>Темы вопросов</h2><div class="bars">${topics.length ? topics.map(([t, n]) => bar(t, n, maxT)).join("") : '<p class="muted">Вопросов пока нет</p>'}</div></div>
    </div>
    <div class="card"><h2>Скачивания материалов</h2><div class="bars">${db.materials.map((m) => bar(m.title, m.downloads, maxDl)).join("")}</div></div>`;
}

let buyerFilter = "all", buyerSearch = "";
function viewBuyers() {
  const today = new Date().toISOString().slice(0, 10);
  const list = db.buyers
    .filter((b) => buyerFilter === "all" || status(b).key === buyerFilter || (buyerFilter === "active" && status(b).key === "soon"))
    .filter((b) => !buyerSearch || `${b.name} ${b.username} ${b.tgId}`.toLowerCase().includes(buyerSearch.toLowerCase()))
    .sort((a, b) => new Date(b.bought) - new Date(a.bought));
  const chip = (k, t) => `<button class="chip ${buyerFilter === k ? "on" : ""}" data-action="buyer-filter" data-k="${k}">${t}</button>`;
  const rows = list.map((b) => {
    const st = status(b);
    return `<tr>
      <td><div class="who"><b>${esc(b.name)}</b><span>${b.username ? "@" + esc(b.username) : "без username"}</span></div></td>
      <td class="mono">${esc(b.tgId)}</td>
      <td class="mono">${fmt(b.bought)}</td>
      <td class="mono">${fmt(b.until)}</td>
      <td><span class="badge b-${st.key}">${st.label}</span></td>
      <td><div class="actions">
        <button class="btn btn-ghost btn-sm" data-action="extend" data-id="${esc(b.id)}" data-m="1">+1 мес.</button>
        <button class="btn btn-ghost btn-sm" data-action="extend" data-id="${esc(b.id)}" data-m="${db.settings.months}">+${db.settings.months} мес.</button>
        <button class="btn btn-ghost btn-sm" data-action="toggle" data-id="${esc(b.id)}">${b.disabled ? "Включить" : "Отключить"}</button>
      </div></td></tr>`;
  }).join("");

  return `
    <div class="page-head"><div><h1>Покупатели</h1><p>Выдача, продление и отключение доступа. Доступ привязан к Telegram ID.</p></div></div>
    <form class="card add-form" id="add-buyer">
      <div><label for="nb-name">Имя</label><input id="nb-name" type="text" placeholder="Имя покупателя" required /></div>
      <div><label for="nb-tg">Telegram ID</label><input id="nb-tg" type="text" inputmode="numeric" placeholder="Например, 512340981" required /></div>
      <div><label for="nb-user">Username</label><input id="nb-user" type="text" placeholder="без @, если есть" /></div>
      <div><label for="nb-date">Дата оплаты</label><input id="nb-date" type="date" value="${today}" required /></div>
      <button class="btn" type="submit">Выдать доступ на ${db.settings.months} мес.</button>
    </form>
    <div class="toolbar" style="margin-top:16px">
      <input type="text" id="buyer-search" placeholder="Поиск по имени, @username или ID" value="${esc(buyerSearch)}" />
      <div class="chips">${chip("all", "Все")}${chip("active", "Активные")}${chip("soon", "Истекают")}${chip("expired", "Истёк")}${chip("off", "Отключены")}</div>
    </div>
    <div class="table-wrap"><table>
      <thead><tr><th>Покупатель</th><th>Telegram ID</th><th>Оплата</th><th>Доступ до</th><th>Статус</th><th>Действия</th></tr></thead>
      <tbody>${rows || `<tr><td colspan="6" class="empty">Никого не найдено</td></tr>`}</tbody>
    </table></div>`;
}

let qFilter = "all";
function viewQuestions() {
  const chip = (k, t) => `<button class="chip ${qFilter === k ? "on" : ""}" data-action="q-filter" data-k="${k}">${t}</button>`;
  const list = db.questions.filter((q) => qFilter === "all" || q.status === qFilter).sort((a, b) => new Date(b.date) - new Date(a.date));
  const items = list.map((q) => `
    <div class="card q">
      <div>
        <div class="q-meta"><span class="q-topic">${esc(q.topic)}</span>·<span>${fmtTime(q.date)}</span>·<span>${esc(q.name)}${q.username ? " (@" + esc(q.username) + ")" : ""}</span>·<span class="mono">ID ${esc(q.tgId)}</span></div>
        <p class="q-text">${esc(q.text)}</p>
      </div>
      <div class="q-side">
        <label for="qs-${q.id}">Статус</label>
        <select id="qs-${q.id}" data-action="q-status" data-id="${q.id}">
          ${Object.entries(Q_STATUS).map(([k, t]) => `<option value="${k}" ${q.status === k ? "selected" : ""}>${t}</option>`).join("")}
        </select>
        <label for="qc-${q.id}">Комментарий Марьям</label>
        <textarea id="qc-${q.id}" data-action="q-comment" data-id="${q.id}" placeholder="Заметка для себя">${esc(q.comment)}</textarea>
      </div>
    </div>`).join("");
  return `
    <div class="page-head"><div><h1>Вопросы</h1><p>Всё, что ученики прислали через раздел «Задать вопрос». Изменения сохраняются сразу.</p></div></div>
    <div class="toolbar"><div class="chips">${chip("all", "Все")}${chip("new", "Новые")}${chip("work", "В работе")}${chip("done", "Отвечены")}</div></div>
    ${items || '<div class="card empty">Вопросов нет</div>'}`;
}

function viewLessons() {
  const cards = db.lessons.map((l) => `
    <form class="card" data-form="lesson" data-id="${l.id}">
      <div class="lesson-head"><span class="num">0${l.id}</span><h2>Урок ${l.id}</h2></div>
      <div class="row">
        <div><label for="lt-${l.id}">Название</label><input id="lt-${l.id}" name="title" type="text" value="${esc(l.title)}" /></div>
        <div><label for="ld-${l.id}">Краткое описание</label><textarea id="ld-${l.id}" name="text">${esc(l.text)}</textarea></div>
        <div class="grid2">
          <div><label for="lk-${l.id}">Видео в Kinescope (ссылка или ID)</label><input id="lk-${l.id}" name="kinescope" type="text" value="${esc(l.kinescope)}" placeholder="https://kinescope.io/abc123" /></div>
          <div><label>Состояние</label><div class="video-box"><span class="dot ${l.kinescope ? "ok" : "no"}"></span>${l.kinescope ? `Видео подключено · <a href="https://kinescope.io/${esc(l.kinescope)}" target="_blank" rel="noopener">открыть</a>` : "Видео ещё не загружено"}</div></div>
        </div>
        <div><label>Материалы к уроку</label><div class="checks">
          ${db.materials.map((m) => `<label><input type="checkbox" name="materials" value="${m.id}" ${l.materials.includes(m.id) ? "checked" : ""} />${esc(m.title)}</label>`).join("")}
        </div></div>
      </div>
      <div class="save-row"><span class="muted" style="margin-right:auto;align-self:center">Открыли урок: ${l.opens} раз</span><button class="btn" type="submit">Сохранить урок</button></div>
    </form>`).join("");
  return `<div class="page-head"><div><h1>Видеоуроки</h1><p>Замена видео, названий, описаний и материалов к урокам</p></div></div>${cards}`;
}

function viewMaterials() {
  const cards = db.materials.map((m) => `
    <form class="card" data-form="material" data-id="${m.id}">
      <div class="row">
        <div><label for="mt-${m.id}">Название</label><input id="mt-${m.id}" name="title" type="text" value="${esc(m.title)}" /></div>
        <div><label for="md-${m.id}">Описание</label><textarea id="md-${m.id}" name="text">${esc(m.text)}</textarea></div>
        <div class="file-line">
          <span>Файл: <b>${esc(m.file)}</b></span><span class="muted">обновлён ${fmt(m.updated)} · скачан ${m.downloads} раз</span>
          <span class="file-pick btn btn-ghost btn-sm" style="margin-left:auto">Заменить файл<input type="file" data-action="file" data-id="${m.id}" accept=".pdf,.xlsx,.xls,.doc,.docx" /></span>
        </div>
      </div>
      <div class="save-row"><button class="btn" type="submit">Сохранить</button></div>
    </form>`).join("");
  return `<div class="page-head"><div><h1>Материалы</h1><p>Один файл используется и в уроках, и в общей библиотеке — менять нужно только здесь</p></div></div>${cards}`;
}

function viewSettings() {
  const s = db.settings;
  return `
    <div class="page-head"><div><h1>Настройки</h1><p>Цена, срок доступа, ссылки и уведомления</p></div></div>
    <form class="card" id="settings-form">
      <div class="grid2">
        <div><label for="s-price">Стоимость, ₽</label><input id="s-price" name="price" type="number" min="0" step="100" value="${esc(s.price)}" /></div>
        <div><label for="s-months">Срок доступа, месяцев</label><input id="s-months" name="months" type="number" min="1" max="24" value="${esc(s.months)}" /></div>
        <div><label for="s-buy">Ссылка для покупки (Telegram-канал или оплата)</label><input id="s-buy" name="buyUrl" type="url" placeholder="https://t.me/..." value="${esc(s.buyUrl)}" /></div>
        <div><label for="s-contact">Ссылка «Связаться с нами»</label><input id="s-contact" name="contactUrl" type="url" placeholder="https://t.me/..." value="${esc(s.contactUrl)}" /></div>
        <div><label for="s-notify">Куда присылать уведомления о новых вопросах (Telegram)</label><input id="s-notify" name="notifyTelegram" type="text" placeholder="@username Марьям" value="${esc(s.notifyTelegram)}" /></div>
      </div>
      <div class="save-row"><button class="btn" type="submit">Сохранить настройки</button></div>
    </form>
    <div class="card">
      <h2>Демо-данные</h2>
      <p class="muted">Сейчас админка работает на примерах: изменения видны только в этом браузере. После подключения общего хранилища здесь будут настоящие покупатели и вопросы.</p>
      <div class="save-row" style="justify-content:flex-start"><button class="btn btn-ghost" type="button" data-action="reset">Вернуть демо-данные к началу</button></div>
    </div>`;
}

/* =================== Маршрутизация =================== */
const VIEWS = { dashboard: viewDashboard, buyers: viewBuyers, questions: viewQuestions, lessons: viewLessons, materials: viewMaterials, settings: viewSettings };

function render() {
  const name = (location.hash.replace(/^#\/?/, "") || "dashboard").split("/")[0];
  const view = VIEWS[name] || viewDashboard;
  const main = $("#main");
  main.innerHTML = view();
  main.style.animation = "none"; void main.offsetWidth; main.style.animation = "";
  $$("[data-nav]").forEach((a) => a.classList.toggle("active", a.dataset.nav === (VIEWS[name] ? name : "dashboard")));
  const nq = db.questions.filter((q) => q.status === "new").length;
  $("#q-count").textContent = nq || "";
}

/* =================== Действия =================== */
document.addEventListener("click", (e) => {
  const t = e.target.closest("[data-action]");
  if (!t) return;
  const a = t.dataset.action;
  if (a === "logout") { try { sessionStorage.removeItem(AUTH_KEY); } catch (_) {} return boot(); }
  if (a === "buyer-filter") { buyerFilter = t.dataset.k; return render(); }
  if (a === "q-filter") { qFilter = t.dataset.k; return render(); }
  if (a === "extend") {
    const b = db.buyers.find((x) => x.id === t.dataset.id);
    const base = new Date(b.until) > now() ? b.until : now().toISOString();
    b.until = addMonths(base, Number(t.dataset.m)); b.disabled = false;
    save(); render(); return toast(`${b.name}: доступ продлён до ${fmt(b.until)}`);
  }
  if (a === "toggle") {
    const b = db.buyers.find((x) => x.id === t.dataset.id);
    b.disabled = !b.disabled; save(); render();
    return toast(b.disabled ? `${b.name}: доступ отключён` : `${b.name}: доступ включён`);
  }
  if (a === "reset") { db = seed(); save(); render(); return toast("Демо-данные восстановлены"); }
});

document.addEventListener("input", (e) => {
  const t = e.target;
  if (t.id === "buyer-search") {
    buyerSearch = t.value;
    const pos = t.selectionStart; render();
    const s = $("#buyer-search"); s.focus(); s.setSelectionRange(pos, pos);
  }
  if (t.dataset.action === "q-comment") { const q = db.questions.find((x) => x.id === Number(t.dataset.id)); q.comment = t.value; save(); }
});

document.addEventListener("change", (e) => {
  const t = e.target;
  if (t.dataset.action === "q-status") {
    const q = db.questions.find((x) => x.id === Number(t.dataset.id)); q.status = t.value; save(); render();
    toast(`Статус: ${Q_STATUS[q.status]}`);
  }
  if (t.dataset.action === "file" && t.files[0]) {
    const m = db.materials.find((x) => x.id === t.dataset.id);
    m.file = t.files[0].name; m.updated = now().toISOString(); save(); render();
    toast(`Файл «${m.file}» выбран. В рабочей версии он заменит старый у всех учеников`);
  }
});

document.addEventListener("submit", (e) => {
  e.preventDefault();
  const f = e.target;
  if (f.id === "login-form") {
    if ($("#pass").value.trim() === DEMO_PASSWORD) { try { sessionStorage.setItem(AUTH_KEY, "1"); } catch (_) {} return boot(); }
    const h = $("#login-hint"); h.textContent = "Неверный пароль. Попробуйте ещё раз."; h.classList.add("err"); return;
  }
  if (f.id === "add-buyer") {
    const tgId = $("#nb-tg").value.trim().replace(/\D/g, "");
    const name = $("#nb-name").value.trim();
    if (!tgId || !name) return toast("Укажите имя и Telegram ID");
    if (db.buyers.some((b) => b.tgId === tgId)) return toast("Покупатель с таким Telegram ID уже есть — продлите ему доступ в таблице");
    const bought = new Date($("#nb-date").value || Date.now()).toISOString();
    db.buyers.push({ id: tgId, tgId, name, username: $("#nb-user").value.trim().replace(/^@/, ""), bought, until: addMonths(bought, db.settings.months), disabled: false, activated: false });
    buyerFilter = "all"; save(); render();
    return toast(`${name}: доступ выдан до ${fmt(addMonths(bought, db.settings.months))}`);
  }
  if (f.dataset.form === "lesson") {
    const l = db.lessons.find((x) => x.id === Number(f.dataset.id));
    const fd = new FormData(f);
    l.title = fd.get("title").trim(); l.text = fd.get("text").trim();
    l.kinescope = fd.get("kinescope").trim().replace(/^https?:\/\/kinescope\.io\/(embed\/)?/, "").replace(/\/.*$/, "");
    l.materials = fd.getAll("materials");
    save(); render(); return toast(`Урок ${l.id} сохранён`);
  }
  if (f.dataset.form === "material") {
    const m = db.materials.find((x) => x.id === f.dataset.id);
    const fd = new FormData(f);
    m.title = fd.get("title").trim(); m.text = fd.get("text").trim();
    save(); render(); return toast("Материал сохранён");
  }
  if (f.id === "settings-form") {
    const fd = new FormData(f);
    db.settings = { price: Number(fd.get("price")) || 0, months: Number(fd.get("months")) || ACCESS_MONTHS, buyUrl: fd.get("buyUrl").trim(), contactUrl: fd.get("contactUrl").trim(), notifyTelegram: fd.get("notifyTelegram").trim() };
    save(); render(); return toast("Настройки сохранены");
  }
});

/* =================== Запуск =================== */
function boot() {
  let authed = false;
  try { authed = sessionStorage.getItem(AUTH_KEY) === "1"; } catch (_) {}
  $("#login").hidden = authed;
  $("#app").hidden = !authed;
  if (authed) { load(); render(); }
  else setTimeout(() => $("#pass") && $("#pass").focus(), 50);
}
window.addEventListener("hashchange", () => { if (!$("#app").hidden) render(); });
boot();
