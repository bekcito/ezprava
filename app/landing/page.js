'use client'
import { useState } from 'react'

export default function Landing() {
  const [lang, setLang] = useState('uz')

  const T = {
    hero:    { uz: "Prava olish — oson!", ru: "Права получить — легко!" },
    sub:     { uz: "AI yordamida 1057 ta savol, shaxsiy o'quv rejasi va har bir xatoga tushuntirish", ru: "1057 вопросов с AI-поддержкой, персональный план и объяснение каждой ошибки" },
    cta:     { uz: "Bepul boshlash →", ru: "Начать бесплатно →" },
    f1t:     { uz: "1057 Savol", ru: "1057 Вопросов" },
    f1d:     { uz: "Barcha rasmiy YHQ savollari", ru: "Все официальные вопросы ПДД" },
    f2t:     { uz: "AI Maslahat", ru: "AI Советы" },
    f2d:     { uz: "Har bir xatoga tushuntirish", ru: "Объяснение каждой ошибки" },
    f3t:     { uz: "O'quv Rejasi", ru: "План обучения" },
    f3d:     { uz: "Imtihon sanasiga qarab shaxsiy reja", ru: "Персональный план по дате экзамена" },
    f4t:     { uz: "2 Tilda", ru: "2 Языка" },
    f4d:     { uz: "O'zbek va Rus tillarida", ru: "На узбекском и русском" },
    stats1:  { uz: "savol", ru: "вопросов" },
    stats2:  { uz: "mavzu", ru: "тем" },
    stats3:  { uz: "AI maslahat", ru: "AI советов" },
    howt:    { uz: "Qanday ishlaydi?", ru: "Как это работает?" },
    s1t:     { uz: "Mavzu tanlang", ru: "Выберите тему" },
    s1d:     { uz: "4 ta kategoriya va 31 ta mavzudan birini tanlang", ru: "Выберите из 4 категорий и 31 темы" },
    s2t:     { uz: "Savolga javob bering", ru: "Отвечайте на вопросы" },
    s2d:     { uz: "Har bir savol uchun eng to'g'ri javobni tanlang", ru: "Выбирайте правильный ответ на каждый вопрос" },
    s3t:     { uz: "AI tushuntiradi", ru: "AI объясняет" },
    s3d:     { uz: "Xato yoki to'g'ri — AI doim maslahat beradi", ru: "Верно или нет — AI всегда даёт совет" },
    s4t:     { uz: "Imtihonga tayyor bo'ling", ru: "Готовьтесь к экзамену" },
    s4d:     { uz: "Shaxsiy reja bilan sistemali tayyorlaning", ru: "Системная подготовка по персональному плану" },
    pricet:  { uz: "Narxlar", ru: "Цены" },
    free:    { uz: "Bepul", ru: "Бесплатно" },
    freed:   { uz: "Har doim", ru: "Навсегда" },
    pro:     { uz: "PRO", ru: "PRO" },
    prod:    { uz: "Oylik", ru: "В месяц" },
    prolife: { uz: "Umrbod", ru: "Навсегда" },
    freefeatures: {
      uz: ["Mock imtihon (3 ta/kun)", "Asosiy savollar", "O'zbek va Rus tili"],
      ru: ["Пробный тест (3/день)", "Базовые вопросы", "Узбекский и русский"]
    },
    profeatures: {
      uz: ["Barcha 1057 ta savol", "Har bir savolga AI maslahat", "Shaxsiy o'quv rejasi", "Zaif tomonlar tahlili", "Cheksiz mock imtihon", "Rasm va diagrammalar"],
      ru: ["Все 1057 вопросов", "AI совет к каждому вопросу", "Персональный план учёбы", "Анализ слабых мест", "Неограниченный пробный тест", "Изображения и диаграммы"]
    },
  }

  const features = [
    { icon: '📚', title: T.f1t[lang], desc: T.f1d[lang] },
    { icon: '🤖', title: T.f2t[lang], desc: T.f2d[lang] },
    { icon: '📅', title: T.f3t[lang], desc: T.f3d[lang] },
    { icon: '🌐', title: T.f4t[lang], desc: T.f4d[lang] },
  ]

  const steps = [
    { n: '01', icon: '🚦', title: T.s1t[lang], desc: T.s1d[lang] },
    { n: '02', icon: '✏️', title: T.s2t[lang], desc: T.s2d[lang] },
    { n: '03', icon: '🤖', title: T.s3t[lang], desc: T.s3d[lang] },
    { n: '04', icon: '🎯', title: T.s4t[lang], desc: T.s4d[lang] },
  ]

  return (
    <div style={{ background: '#0a0f0a', minHeight: '100vh', fontFamily: 'Outfit, sans-serif' }}>

      {/* Nav */}
      <nav style={{ maxWidth: 1200, margin: '0 auto', padding: '20px 24px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <div style={{ width: 36, height: 36, background: '#1DB954', borderRadius: 9, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: 'Syne, sans-serif', fontWeight: 900, fontSize: 20, color: '#000' }}>E</div>
          <span style={{ fontFamily: 'Syne, sans-serif', fontWeight: 800, fontSize: 22, color: '#fff' }}>EZ <span style={{ color: '#1DB954' }}>Prava</span></span>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
          <div style={{ display: 'flex', gap: 3, background: '#111811', borderRadius: 99, padding: 3, border: '1px solid #1e2e1e' }}>
            {['uz', 'ru'].map(l => (
              <button key={l} onClick={() => setLang(l)} style={{ background: lang === l ? '#1DB954' : 'transparent', border: 'none', borderRadius: 99, padding: '4px 14px', color: lang === l ? '#000' : '#4a6b4a', fontSize: 12, fontWeight: 700, cursor: 'pointer', fontFamily: 'Syne, sans-serif' }}>{l.toUpperCase()}</button>
            ))}
          </div>
          <a href="/app" style={{ background: '#1DB954', border: 'none', borderRadius: 8, padding: '9px 20px', color: '#000', fontWeight: 700, fontSize: 14, cursor: 'pointer', textDecoration: 'none', fontFamily: 'Syne, sans-serif' }}>
            {lang === 'uz' ? 'Kirish' : 'Войти'}
          </a>
        </div>
      </nav>

      {/* Hero */}
      <section style={{ maxWidth: 1200, margin: '0 auto', padding: '80px 24px 60px', textAlign: 'center' }}>
        <div style={{ display: 'inline-block', background: '#0a1a0a', border: '1px solid #1DB95433', borderRadius: 99, padding: '6px 16px', fontSize: 13, color: '#1DB954', fontWeight: 600, marginBottom: 24 }}>
          🇺🇿 O'zbekiston #{lang === 'uz' ? '1' : '1'} YHQ test platformasi
        </div>
        <h1 style={{ fontFamily: 'Syne, sans-serif', fontSize: 'clamp(36px, 8vw, 80px)', fontWeight: 900, color: '#fff', marginBottom: 20, lineHeight: 1.1, letterSpacing: -2 }}>
          {T.hero[lang]}
        </h1>
        <p style={{ fontSize: 'clamp(16px, 3vw, 20px)', color: '#4a6b4a', maxWidth: 600, margin: '0 auto 40px', lineHeight: 1.6 }}>
          {T.sub[lang]}
        </p>
        <a href="/app" style={{ display: 'inline-block', background: '#1DB954', borderRadius: 12, padding: '16px 36px', color: '#000', fontWeight: 800, fontSize: 18, textDecoration: 'none', fontFamily: 'Syne, sans-serif', transition: 'opacity 0.2s' }}
          onMouseEnter={e => e.target.style.opacity = '0.85'}
          onMouseLeave={e => e.target.style.opacity = '1'}>
          {T.cta[lang]}
        </a>
        {/* Stats */}
        <div style={{ display: 'flex', justifyContent: 'center', gap: 48, marginTop: 60, flexWrap: 'wrap' }}>
          {[['1057', T.stats1[lang]], ['31', T.stats2[lang]], ['1057', T.stats3[lang]]].map(([n, l], i) => (
            <div key={i} style={{ textAlign: 'center' }}>
              <div style={{ fontFamily: 'Syne, sans-serif', fontSize: 36, fontWeight: 900, color: '#1DB954' }}>{n}</div>
              <div style={{ fontSize: 13, color: '#4a6b4a' }}>{l}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Features */}
      <section style={{ maxWidth: 1200, margin: '0 auto', padding: '60px 24px' }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: 20 }}>
          {features.map((f, i) => (
            <div key={i} style={{ background: '#111811', border: '1px solid #1e2e1e', borderRadius: 16, padding: '28px 24px' }}>
              <div style={{ fontSize: 32, marginBottom: 12 }}>{f.icon}</div>
              <div style={{ fontFamily: 'Syne, sans-serif', fontSize: 18, fontWeight: 700, color: '#fff', marginBottom: 6 }}>{f.title}</div>
              <div style={{ fontSize: 14, color: '#4a6b4a', lineHeight: 1.6 }}>{f.desc}</div>
            </div>
          ))}
        </div>
      </section>

      {/* How it works */}
      <section style={{ maxWidth: 1200, margin: '0 auto', padding: '60px 24px' }}>
        <h2 style={{ fontFamily: 'Syne, sans-serif', fontSize: 32, fontWeight: 800, color: '#fff', textAlign: 'center', marginBottom: 48 }}>{T.howt[lang]}</h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 20 }}>
          {steps.map((s, i) => (
            <div key={i} style={{ background: '#111811', border: '1px solid #1e2e1e', borderRadius: 16, padding: '24px', position: 'relative', overflow: 'hidden' }}>
              <div style={{ fontFamily: 'Syne, sans-serif', fontSize: 48, fontWeight: 900, color: '#1e2e1e', position: 'absolute', top: 12, right: 16 }}>{s.n}</div>
              <div style={{ fontSize: 28, marginBottom: 12 }}>{s.icon}</div>
              <div style={{ fontFamily: 'Syne, sans-serif', fontSize: 16, fontWeight: 700, color: '#fff', marginBottom: 6 }}>{s.title}</div>
              <div style={{ fontSize: 13, color: '#4a6b4a', lineHeight: 1.6 }}>{s.desc}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Pricing */}
      <section style={{ maxWidth: 1200, margin: '0 auto', padding: '60px 24px' }}>
        <h2 style={{ fontFamily: 'Syne, sans-serif', fontSize: 32, fontWeight: 800, color: '#fff', textAlign: 'center', marginBottom: 48 }}>{T.pricet[lang]}</h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 20, maxWidth: 900, margin: '0 auto' }}>

          {/* Free */}
          <div style={{ background: '#111811', border: '1px solid #1e2e1e', borderRadius: 20, padding: '32px 28px' }}>
            <div style={{ fontFamily: 'Syne, sans-serif', fontSize: 20, fontWeight: 800, color: '#fff', marginBottom: 4 }}>{T.free[lang]}</div>
            <div style={{ fontSize: 13, color: '#4a6b4a', marginBottom: 24 }}>{T.freed[lang]}</div>
            <div style={{ fontFamily: 'Syne, sans-serif', fontSize: 36, fontWeight: 900, color: '#fff', marginBottom: 28 }}>0</div>
            {T.freefeatures[lang].map((f, i) => (
              <div key={i} style={{ display: 'flex', gap: 10, marginBottom: 12, fontSize: 14, color: '#888' }}>
                <span style={{ color: '#4a6b4a' }}>✓</span>{f}
              </div>
            ))}
            <a href="/app" style={{ display: 'block', marginTop: 28, textAlign: 'center', background: 'transparent', border: '1px solid #1e2e1e', borderRadius: 10, padding: '12px', color: '#fff', fontWeight: 700, textDecoration: 'none', fontFamily: 'Syne, sans-serif' }}>
              {lang === 'uz' ? 'Boshlash' : 'Начать'}
            </a>
          </div>

          {/* Pro Monthly - featured */}
          <div style={{ background: '#0a1a0a', border: '2px solid #1DB954', borderRadius: 20, padding: '32px 28px', position: 'relative' }}>
            <div style={{ position: 'absolute', top: -12, left: '50%', transform: 'translateX(-50%)', background: '#1DB954', borderRadius: 99, padding: '4px 16px', fontSize: 11, fontWeight: 700, color: '#000', whiteSpace: 'nowrap' }}>
              {lang === 'uz' ? '⭐ Eng mashhur' : '⭐ Популярный'}
            </div>
            <div style={{ fontFamily: 'Syne, sans-serif', fontSize: 20, fontWeight: 800, color: '#fff', marginBottom: 4 }}>{T.pro[lang]}</div>
            <div style={{ fontSize: 13, color: '#4a6b4a', marginBottom: 24 }}>{T.prod[lang]}</div>
            <div style={{ marginBottom: 28 }}>
              <span style={{ fontFamily: 'Syne, sans-serif', fontSize: 36, fontWeight: 900, color: '#1DB954' }}>29,000</span>
              <span style={{ color: '#4a6b4a', fontSize: 14, marginLeft: 4 }}>UZS</span>
            </div>
            {T.profeatures[lang].map((f, i) => (
              <div key={i} style={{ display: 'flex', gap: 10, marginBottom: 12, fontSize: 14, color: '#d0d0d0' }}>
                <span style={{ color: '#1DB954' }}>✓</span>{f}
              </div>
            ))}
            <a href="/app" style={{ display: 'block', marginTop: 28, textAlign: 'center', background: '#1DB954', borderRadius: 10, padding: '13px', color: '#000', fontWeight: 700, textDecoration: 'none', fontFamily: 'Syne, sans-serif' }}>
              {lang === 'uz' ? 'PRO olish →' : 'Получить PRO →'}
            </a>
          </div>

          {/* Lifetime */}
          <div style={{ background: '#111811', border: '1px solid #1e2e1e', borderRadius: 20, padding: '32px 28px' }}>
            <div style={{ fontFamily: 'Syne, sans-serif', fontSize: 20, fontWeight: 800, color: '#fff', marginBottom: 4 }}>{T.prolife[lang]}</div>
            <div style={{ fontSize: 13, color: '#4a6b4a', marginBottom: 24 }}>{lang === 'uz' ? 'Bir martalik to\'lov' : 'Единовременная оплата'}</div>
            <div style={{ marginBottom: 28 }}>
              <span style={{ fontFamily: 'Syne, sans-serif', fontSize: 36, fontWeight: 900, color: '#fff' }}>149,000</span>
              <span style={{ color: '#4a6b4a', fontSize: 14, marginLeft: 4 }}>UZS</span>
            </div>
            {T.profeatures[lang].map((f, i) => (
              <div key={i} style={{ display: 'flex', gap: 10, marginBottom: 12, fontSize: 14, color: '#d0d0d0' }}>
                <span style={{ color: '#1DB954' }}>✓</span>{f}
              </div>
            ))}
            <a href="/app" style={{ display: 'block', marginTop: 28, textAlign: 'center', background: 'transparent', border: '1px solid #1DB954', borderRadius: 10, padding: '12px', color: '#1DB954', fontWeight: 700, textDecoration: 'none', fontFamily: 'Syne, sans-serif' }}>
              {lang === 'uz' ? 'Umrbod olish →' : 'Купить навсегда →'}
            </a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer style={{ maxWidth: 1200, margin: '0 auto', padding: '40px 24px', borderTop: '1px solid #1e2e1e', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 16 }}>
        <div style={{ fontFamily: 'Syne, sans-serif', fontWeight: 800, fontSize: 18, color: '#fff' }}>EZ <span style={{ color: '#1DB954' }}>Prava</span></div>
        <div style={{ fontSize: 13, color: '#4a6b4a' }}>
          {lang === 'uz' ? '© 2026 EZ Prava. Barcha huquqlar himoyalangan.' : '© 2026 EZ Prava. Все права защищены.'}
        </div>
      </footer>

    </div>
  )
}
