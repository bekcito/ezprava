export const BRAND = {
  green: '#1DB954',
  dark: '#0a0f0a',
  card: '#111811',
  border: '#1e2e1e',
  muted: '#4a6b4a',
}

export const CATEGORY_META = {
  road_signs:     { icon: '🚦', color: '#1DB954', order: 1 },
  traffic_rules:  { icon: '📋', color: '#3B82F6', order: 2 },
  vehicle_safety: { icon: '🔧', color: '#F59E0B', order: 3 },
  practical:      { icon: '🚗', color: '#8B5CF6', order: 4 },
}

export const LANGS = [
  { code: 'uz', label: "O'zbekcha" },
  { code: 'ru', label: 'Русский' },
]

export function getQuestion(q, lang) {
  return {
    text: lang === 'uz' ? q.question_uz : (q.question_ru || q.question_uz),
    options: lang === 'uz' ? q.options_uz : (q.options_ru?.length ? q.options_ru : q.options_uz),
    tip: lang === 'uz' ? q.tip_uz : q.tip_ru,
  }
}

export function formatPrice(amount, lang) {
  return lang === 'uz'
    ? `${amount.toLocaleString()} UZS`
    : `${amount.toLocaleString()} сум`
}

export const PLANS = [
  {
    id: 'monthly',
    price_uzs: 29000,
    label: { uz: '1 oy', ru: '1 месяц' },
    desc: { uz: 'Oylik obuna', ru: 'Месячная подписка' },
    popular: false,
  },
  {
    id: 'quarterly',
    price_uzs: 69000,
    label: { uz: '3 oy', ru: '3 месяца' },
    desc: { uz: 'Eng mashhur', ru: 'Самый популярный' },
    popular: true,
    save: 20,
  },
  {
    id: 'lifetime',
    price_uzs: 149000,
    label: { uz: 'Umrbod', ru: 'Навсегда' },
    desc: { uz: 'Bir martalik to\'lov', ru: 'Единовременная оплата' },
    popular: false,
  },
]

export const T = {
  // Nav
  topics:     { uz: "Mavzular",    ru: "Темы" },
  mock:       { uz: "Test",        ru: "Тест" },
  study:      { uz: "Reja",        ru: "План" },
  stats:      { uz: "Natija",      ru: "Итоги" },
  // Quiz
  confirm:    { uz: "Tasdiqlash",  ru: "Подтвердить" },
  next:       { uz: "Keyingisi →", ru: "Следующий →" },
  results:    { uz: "Natijalar →", ru: "Результаты →" },
  back:       { uz: "Orqaga",      ru: "Назад" },
  again:      { uz: "Qayta",       ru: "Ещё раз" },
  aiTip:      { uz: "AI Maslahat", ru: "AI Совет" },
  analyzing:  { uz: "AI tahlil qilmoqda...", ru: "AI анализирует..." },
  passed:     { uz: "✓ O'tdingiz!", ru: "✓ Сдали!" },
  failed:     { uz: "70% kerak",   ru: "Нужно 70%" },
  // Home
  questions:  { uz: "savol",       ru: "вопросов" },
  correct:    { uz: "to'g'ri",     ru: "верных" },
  start:      { uz: "Boshlash →",  ru: "Начать →" },
  dailyTip:   { uz: "Bugungi maslahat", ru: "Совет дня" },
  // Study plan
  planTitle:  { uz: "O'quv Rejasi",ru: "План обучения" },
  planSub:    { uz: "AI sizga shaxsiy reja tuzadi", ru: "AI составит персональный план" },
  examDate:   { uz: "Imtihon sanasi", ru: "Дата экзамена" },
  generatePlan:{ uz: "AI reja tuzsin →", ru: "Составить план →" },
  generating: { uz: "AI reja tuzmoqda...", ru: "AI составляет план..." },
  daysLeft:   { uz: "kun qoldi",   ru: "дней осталось" },
  day:        { uz: "Kun",         ru: "День" },
  // Stats
  myStats:    { uz: "Natijalarim", ru: "Мои результаты" },
  overall:    { uz: "Umumiy natija", ru: "Общий результат" },
  wrongs:     { uz: "Xato",        ru: "Ошибок" },
  noStats:    { uz: "Hali hech qanday savol ishlanmagan. Boshlang! 🚀", ru: "Вопросы ещё не решались. Начните! 🚀" },
  // Mock
  mockTitle:  { uz: "Mock Imtihon", ru: "Пробный экзамен" },
  mockCount:  { uz: "Savollar",    ru: "Вопросов" },
  passMark:   { uz: "O'tish bali", ru: "Проходной балл" },
  aiAnalysis: { uz: "AI tahlil",   ru: "AI анализ" },
  yes:        { uz: "Ha",          ru: "Да" },
  // Auth
  login:      { uz: "Kirish",      ru: "Войти" },
  signup:     { uz: "Ro'yxatdan o'tish", ru: "Регистрация" },
  email:      { uz: "Email",       ru: "Email" },
  password:   { uz: "Parol",       ru: "Пароль" },
  // PRO
  proLabel:   { uz: "PRO",         ru: "PRO" },
  proDesc:    { uz: "AI maslahat + barcha savollar", ru: "AI советы + все вопросы" },
  getpro:     { uz: "29,000 UZS/oy", ru: "29 000 сум/мес" },
}

export function t(key, lang) {
  return T[key]?.[lang] || T[key]?.uz || key
}
