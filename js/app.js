// ============================================================
// 6. СОХРАНЕНИЕ В БРАУЗЕРЕ
// ============================================================
function save() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify({
      interests: [...state.interests], liked: [...state.liked], disliked: [...state.disliked]
    }));
  } catch { /* хранилище может быть запрещено, сайт работает и без него */ }
}

function load() {
  try {
    const lang = localStorage.getItem(LANG_KEY);
    if (Object.hasOwn(UI, lang)) state.lang = lang;
    const data = JSON.parse(localStorage.getItem(STORAGE_KEY)) || {};
    state.interests = new Set((data.interests || []).filter(tag => Object.hasOwn(TOPICS, tag)));
    state.liked = new Set((data.liked || []).filter(id => byId.has(id)));
    state.disliked = new Set((data.disliked || []).filter(id => byId.has(id)));
  } catch { /* повреждённые данные просто игнорируем */ }
}

// ============================================================
// 7. ИНТЕРФЕЙС
// ============================================================
const $ = id => document.getElementById(id);
let shownBefore = new Set(); // чтобы анимировать только новые рекомендации

const topicNames = item => item.tags.map(topicLabel).join(", ");

function coverHtml(item) {
  const text = textOf(item);
  return `
    <button type="button" class="cover" data-open="${item.id}" data-type="${item.type}"
            style="--tone:${TOPICS[item.tags[0]][1]}" aria-label="${text.title}: ${t().more}">
      <strong>${text.title}</strong>
      <small>${text.info}</small>
    </button>`;
}

function cardHtml(item, area, extra = {}) {
  const liked = state.liked.has(item.id), disliked = state.disliked.has(item.id);
  return `
    <article class="card${extra.enter ? " enter" : ""}">
      ${coverHtml(item)}
      <div class="meta">
        <span>${topicNames(item)}</span>
        ${extra.score ? `<span class="match">${Math.round(extra.score * 100)}% ${t().match}</span>` : ""}
      </div>
      <p class="desc">${textOf(item).description}</p>
      ${extra.why ? `<p class="why">${extra.why}</p>` : ""}
      <div class="actions">
        <button type="button" class="like" data-like="${item.id}" data-area="${area}" aria-pressed="${liked}">${t().like}</button>
        <button type="button" class="dislike" data-dislike="${item.id}" data-area="${area}" aria-pressed="${disliked}">${t().dislike}</button>
      </div>
    </article>`;
}

// Постоянные надписи страницы
function renderTexts() {
  document.documentElement.lang = state.lang;
  document.title = t().pageTitle;
  document.querySelectorAll("[data-i18n]").forEach(el => el.innerHTML = t()[el.dataset.i18n]);
  $("search").placeholder = t().search;
  $("search").setAttribute("aria-label", t().searchLabel);
  $("tabs").setAttribute("aria-label", t().navLabel);
  $("langs").innerHTML = [["kk", "KZ"], ["ru", "RU"], ["en", "EN"]].map(([code, label]) =>
    `<button type="button" data-lang="${code}" aria-pressed="${state.lang === code}">${label}</button>`).join("");
}

function renderControls() {
  $("tabs").innerHTML = Object.keys(SECTIONS).map(type =>
    `<button type="button" data-section="${type}" aria-pressed="${state.section === type}">${t()[type]}</button>`
  ).join("");

  // показываем только темы, которые есть в текущем разделе, и уже выбранные
  const present = new Set(items.filter(i => i.type === state.section).flatMap(i => i.tags));
  $("chips").innerHTML = Object.entries(TOPICS)
    .filter(([tag]) => present.has(tag) || state.interests.has(tag))
    .map(([tag]) =>
      `<button type="button" class="chip" data-tag="${tag}" aria-pressed="${state.interests.has(tag)}">${topicLabel(tag)}</button>`)
    .join("");

  const total = state.interests.size + state.liked.size + state.disliked.size;
  $("profileInfo").textContent = total
    ? t().profile(state.interests.size, state.liked.size, state.disliked.size)
    : "";
  $("resetBtn").hidden = total === 0;
}

function renderRecommendations() {
  const list = recommend(state.section);
  const hasSignal = state.interests.size + state.liked.size > 0;

  $("recGrid").innerHTML = list.map(r => cardHtml(r.item, "rec", {
    score: r.score, why: explain(r.item), enter: !shownBefore.has(r.item.id)
  })).join("");
  shownBefore = new Set(list.map(r => r.item.id));

  $("recEmpty").hidden = list.length > 0;
  $("recEmpty").textContent = hasSignal ? t().recNone : t().recStart;
}

function renderCatalog() {
  const all = items.filter(item => item.type === state.section);
  const query = state.query.trim().toLowerCase();
  const found = all.filter(item =>
    {
    const { title, info, description } = textOf(item);
    return `${title} ${info} ${description} ${topicNames(item)}`.toLowerCase().includes(query);
  });

  $("catTitle").textContent = `${t().catalog}: ${t()[state.section].toLowerCase()}`;
  $("catCount").textContent = query ? `${t().found}: ${found.length} / ${all.length}` : `${t().total}: ${all.length}`;
  $("catEmpty").hidden = found.length > 0;
  $("catGrid").innerHTML = found.map(item => cardHtml(item, "cat")).join("");
}

function render() {
  renderTexts();
  renderControls();
  renderRecommendations();
  renderCatalog();
}

function openDialog(id) {
  const item = byId.get(id);
  const list = results => results.length
    ? `<ul class="similar">${results.map(r => `
        <li><button type="button" data-open="${r.item.id}">
          <span>${textOf(r.item).title}</span><span class="match">${Math.round(r.score * 100)}%</span>
        </button></li>`).join("")}</ul>`
    : `<p class="desc">${t().noSim}</p>`;

  $("dialog").innerHTML = `
    <button type="button" class="link close" data-close>${t().close}</button>
    <h3 id="dlgTitle">${textOf(item).title}</h3>
    <p class="meta">${textOf(item).info}, ${topicNames(item)}</p>
    <p>${textOf(item).description}</p>
    <h4>${t().simSame}</h4>
    ${list(similarTo(id, other => other.type === item.type, 3))}
    <h4>${t().simOther}</h4>
    ${list(similarTo(id, other => other.type !== item.type, 3))}`;
  if (!$("dialog").open) $("dialog").showModal();
}

// Оценка: повторное нажатие снимает отметку, "ұнайды" и "ұнамайды" взаимно исключаются
function rate(id, set, opposite) {
  if (set.has(id)) set.delete(id);
  else { set.add(id); opposite.delete(id); }
}

document.addEventListener("click", event => {
  const button = event.target.closest("button");
  if (!button) {
    if (event.target === $("dialog")) $("dialog").close(); // клик по затемнению
    return;
  }
  const data = button.dataset;

  if (data.open) return openDialog(data.open);
  if ("close" in data) return $("dialog").close();

  let focusSelector = "";
  if (data.lang) {
    state.lang = data.lang;
    try { localStorage.setItem(LANG_KEY, state.lang); } catch { /* не критично */ }
    focusSelector = `[data-lang="${data.lang}"]`;
  } else if (data.section) {
    state.section = data.section;
    state.query = "";
    $("search").value = "";
    shownBefore = new Set();
    focusSelector = `[data-section="${data.section}"]`;
  } else if (data.tag) {
    state.interests.has(data.tag) ? state.interests.delete(data.tag) : state.interests.add(data.tag);
    focusSelector = `[data-tag="${data.tag}"]`;
  } else if (data.like) {
    rate(data.like, state.liked, state.disliked);
    focusSelector = `[data-like="${data.like}"][data-area="${data.area}"]`;
  } else if (data.dislike) {
    rate(data.dislike, state.disliked, state.liked);
    focusSelector = `[data-dislike="${data.dislike}"][data-area="${data.area}"]`;
  } else if (button.id === "resetBtn") {
    state.interests.clear(); state.liked.clear(); state.disliked.clear();
  } else return;

  // Чтобы страница не прыгала, когда блок рекомендаций меняет высоту,
  // держим нажатую кнопку на прежнем месте экрана
  const before = button.getBoundingClientRect().top;
  save();
  render();
  const again = focusSelector && document.querySelector(focusSelector);
  if (again) {
    again.focus({ preventScroll: true });
    window.scrollBy({ top: again.getBoundingClientRect().top - before, behavior: "instant" });
  }
});

$("search").addEventListener("input", event => {
  state.query = event.target.value;
  renderCatalog();
});

load();
render();
