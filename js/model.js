// ============================================================
// 2. ОБРАБОТКА ТЕКСТА (NLP)
// ============================================================
const STOP_WORDS = new Set([
  "және", "мен", "пен", "бен", "үшін", "туралы", "оның", "өзі", "өзінің", "бір", "бұл",
  "деп", "арқылы", "кейін", "дейін", "бірге", "бірақ", "қалай", "неге", "екі", "жаңа"
]);

// Токенизация: текст -> список основ слов
function tokenize(text) {
  return text
    .toLowerCase()
    .replace(/[^\p{L}\p{N}\s]/gu, " ")  // убираем знаки препинания
    .split(/\s+/)
    .filter(word => word.length > 2 && !STOP_WORDS.has(word))
    .map(word => word.slice(0, 5));     // упрощённый стемминг: первые 5 букв
}

// ============================================================
// 3. ВЕКТОРЫ ОБЪЕКТОВ: темы (70%) + слова описания по TF-IDF (30%)
// ============================================================
// Приводим вектор к длине 1, чтобы длинные описания не имели преимущества
function normalize(vector) {
  const length = Math.hypot(...Object.values(vector));
  const result = {};
  for (const key in vector) result[key] = length ? vector[key] / length : 0;
  return result;
}

const documents = items.map(item => tokenize(item.description));

// IDF: чем реже слово в каталоге, тем оно важнее
const docCount = {};
documents.forEach(words => new Set(words).forEach(w => docCount[w] = (docCount[w] || 0) + 1));
const idf = word => Math.log(items.length / docCount[word]) + 1;

const TAG_SHARE = 0.7;
const TEXT_SHARE = 0.3;

const vectors = new Map(items.map((item, i) => {
  const tags = {}, words = {};
  item.tags.forEach((tag, n) => tags["tag:" + tag] = n === 0 ? 1.4 : 1); // главная тема весит больше
  documents[i].forEach(w => words["word:" + w] = (words["word:" + w] || 0) + idf(w));

  const vector = {};
  for (const [key, value] of Object.entries(normalize(tags)))  vector[key] = value * Math.sqrt(TAG_SHARE);
  for (const [key, value] of Object.entries(normalize(words))) vector[key] = value * Math.sqrt(TEXT_SHARE);
  return [item.id, vector];
}));

// ============================================================
// 4. КОСИНУСНОЕ СХОДСТВО: (A · B) / (|A| * |B|), от 0 до 1
// ============================================================
function cosine(a, b) {
  let dot = 0;
  for (const key in a) if (key in b) dot += a[key] * b[key];
  const divider = Math.hypot(...Object.values(a)) * Math.hypot(...Object.values(b));
  return divider ? dot / divider : 0;
}

// ============================================================
// 5. ПРОФИЛЬ ПОЛЬЗОВАТЕЛЯ (метод Роккио) И РЕКОМЕНДАЦИИ
// ============================================================
const STORAGE_KEY = "talgam-profile";
const LANG_KEY = "talgam-lang";
const state = { lang: "kk", section: "film", query: "", interests: new Set(), liked: new Set(), disliked: new Set() };

// профиль = выбранные темы + понравившееся - 0.5 * не понравившееся
function buildProfile() {
  const profile = {};
  const add = (vector, weight) => {
    for (const key in vector) profile[key] = (profile[key] || 0) + vector[key] * weight;
  };

  const interestVector = {};
  state.interests.forEach(tag => interestVector["tag:" + tag] = 1);
  add(normalize(interestVector), 1);

  state.liked.forEach(id => add(vectors.get(id), 1 / state.liked.size));
  state.disliked.forEach(id => add(vectors.get(id), -0.5 / state.disliked.size));

  // отрицательные веса отбрасываем
  for (const key in profile) if (profile[key] <= 0) delete profile[key];
  return profile;
}

const MIN_SCORE = 0.12; // совсем слабые совпадения не показываем
const TOP_N = 4;

function recommend(type) {
  const profile = buildProfile();
  return items
    .filter(item => item.type === type && !state.liked.has(item.id) && !state.disliked.has(item.id))
    .map(item => ({ item, score: cosine(profile, vectors.get(item.id)) }))
    .filter(result => result.score >= MIN_SCORE)
    .sort((a, b) => b.score - a.score)
    .slice(0, TOP_N);
}

// Похожие на конкретный объект (контентная фильтрация "объект - объект")
function similarTo(id, filter, count) {
  return items
    .filter(item => item.id !== id && filter(item))
    .map(item => ({ item, score: cosine(vectors.get(id), vectors.get(item.id)) }))
    .filter(result => result.score >= MIN_SCORE)
    .sort((a, b) => b.score - a.score)
    .slice(0, count);
}

// Тексты на выбранном языке
const t = () => UI[state.lang];
const topicLabel = tag => state.lang === "kk" ? TOPICS[tag][0] : TOPIC_TR[tag][state.lang === "ru" ? 0 : 1];
function textOf(item) {
  if (state.lang === "kk") return item;
  const [title, info, description] = TR[state.lang][item.type][Number(item.id.split("-")[1])];
  return { title, info, description };
}

// Объяснение: почему объект попал в рекомендации
function explain(item) {
  const reasons = [];
  const chosen = item.tags.filter(tag => state.interests.has(tag)).map(tag => topicLabel(tag).toLowerCase());
  if (chosen.length) reasons.push(t().whyTopic(chosen.join(", ")));

  // самый близкий из понравившихся
  const closest = [...state.liked]
    .map(id => ({ liked: byId.get(id), score: cosine(vectors.get(id), vectors.get(item.id)) }))
    .sort((a, b) => b.score - a.score)[0];
  if (closest && closest.score >= MIN_SCORE) reasons.push(t().whyLiked(textOf(closest.liked).title));

  return reasons.join(". ") || t().whyOther;
}
