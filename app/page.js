'use client'

import { useState, useEffect, useCallback } from 'react'
import { createClient, getCategories, getSubcategories, getQuestions, getMockQuestions, saveProgress, getUserStats } from '../lib/supabase'
import { CATEGORY_META, t, PLANS } from '../lib/constants'

// ── Utility ──────────────────────────────────────────────
const supabase = createClient()

function getQ(q, lang) {
  return {
    text: lang === 'uz' ? q.question_uz : (q.question_ru || q.question_uz),
    options: lang === 'uz' ? q.options_uz : (q.options_ru?.length ? q.options_ru : q.options_uz),
    tip: lang === 'uz' ? q.tip_uz : q.tip_ru,
  }
}

async function fetchAITip(question, selectedIndex, lang) {
  try {
    const res = await fetch('/api/ai-tip', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ question, selectedIndex, lang })
    })
    const data = await res.json()
    return data.tip
  } catch {
    return null
  }
}

// ── Small Components ──────────────────────────────────────
function Logo() {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
      <div style={{ width: 32, height: 32, background: '#1DB954', borderRadius: 8, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: 'Syne, sans-serif', fontWeight: 900, fontSize: 18, color: '#000' }}>E</div>
      <span style={{ fontFamily: 'Syne, sans-serif', fontWeight: 800, fontSize: 20, color: '#fff', letterSpacing: -0.5 }}>EZ <span style={{ color: '#1DB954' }}>Prava</span></span>
    </div>
  )
}

function ProgressRing({ value, max, color, size = 56 }) {
  const pct = max > 0 ? value / max : 0
  const r = (size - 6) / 2
  const circ = 2 * Math.PI * r
  return (
    <div style={{ position: 'relative', width: size, height: size }}>
      <svg width={size} height={size} style={{ transform: 'rotate(-90deg)', position: 'absolute' }}>
        <circle cx={size/2} cy={size/2} r={r} fill="none" stroke="#1e2e1e" strokeWidth={4} />
        <circle cx={size/2} cy={size/2} r={r} fill="none" stroke={color} strokeWidth={4}
          strokeDasharray={circ} strokeDashoffset={circ * (1 - pct)}
          strokeLinecap="round" style={{ transition: 'stroke-dashoffset 0.6s ease' }} />
      </svg>
      <div style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 11, fontWeight: 700, color, fontFamily: 'Syne, sans-serif' }}>
        {Math.round(pct * 100)}%
      </div>
    </div>
  )
}

function Spinner() {
  return <div style={{ width: 20, height: 20, border: '2px solid #1e2e1e', borderTopColor: '#1DB954', borderRadius: '50%' }} className="spin" />
}

function BackBtn({ onClick, lang }) {
  return (
    <button onClick={onClick} style={{ background: 'none', border: 'none', color: '#4a6b4a', cursor: 'pointer', fontSize: 14, display: 'flex', alignItems: 'center', gap: 6, marginBottom: 24, padding: 0 }}>
      ← {t('back', lang)}
    </button>
  )
}

// ── Quiz Engine ───────────────────────────────────────────
function QuizEngine({ questions, lang, color, onFinish, onBack, userId }) {
  const [idx, setIdx] = useState(0)
  const [selected, setSelected] = useState(null)
  const [confirmed, setConfirmed] = useState(false)
  const [tip, setTip] = useState('')
  const [loadingTip, setLoadingTip] = useState(false)
  const [score, setScore] = useState(0)
  const [done, setDone] = useState(false)

  const q = questions[idx]
  const { text, options, tip: staticTip } = getQ(q, lang)

  const confirm = async () => {
    if (selected === null) return
    const correct = selected === q.correct_index
    setConfirmed(true)
    if (correct) setScore(s => s + 1)

    // Save progress
    if (userId) saveProgress(userId, q.id, correct)

    // Get AI tip
    setLoadingTip(true)
    const aiTip = await fetchAITip(q, selected, lang)
    setTip(aiTip || staticTip || '')
    setLoadingTip(false)
  }

  const next = () => {
    if (idx + 1 >= questions.length) { setDone(true); return }
    setIdx(i => i + 1)
    setSelected(null)
    setConfirmed(false)
    setTip('')
  }

  if (done) {
    const pct = Math.round((score / questions.length) * 100)
    const passed = pct >= 70
    return (
      <div style={{ textAlign: 'center', padding: '40px 0' }} className="fade-up">
        <div style={{ fontSize: 72, marginBottom: 16 }}>{passed ? '🎉' : '📚'}</div>
        <div style={{ fontFamily: 'Syne, sans-serif', fontSize: 52, fontWeight: 900, color: passed ? '#1DB954' : '#ef4444', marginBottom: 4 }}>
          {score}/{questions.length}
        </div>
        <div style={{ fontSize: 15, color: '#4a6b4a', marginBottom: 8 }}>{pct}%</div>
        <div style={{ display: 'inline-block', padding: '6px 18px', borderRadius: 99, background: passed ? '#051a05' : '#1a0505', border: `1px solid ${passed ? '#1DB954' : '#ef4444'}`, color: passed ? '#1DB954' : '#ef4444', fontSize: 13, fontWeight: 700, marginBottom: 36 }}>
          {passed ? t('passed', lang) : t('failed', lang)}
        </div>
        <div style={{ display: 'flex', gap: 12, justifyContent: 'center', flexWrap: 'wrap' }}>
          <button onClick={() => { setIdx(0); setScore(0); setDone(false); setSelected(null); setConfirmed(false); setTip('') }} style={primaryBtn(color)}>
            {t('again', lang)}
          </button>
          <button onClick={onFinish} style={secondaryBtn}>{t('back', lang)}</button>
        </div>
      </div>
    )
  }

  return (
    <div className="fade-up">
      {/* Progress bar */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 24 }}>
        <button onClick={onBack} style={{ background: 'none', border: 'none', color: '#4a6b4a', cursor: 'pointer', fontSize: 22, padding: 0, lineHeight: 1 }}>←</button>
        <div style={{ flex: 1, height: 4, background: '#1e2e1e', borderRadius: 99, overflow: 'hidden' }}>
          <div style={{ width: `${((idx + 1) / questions.length) * 100}%`, height: '100%', background: color, borderRadius: 99, transition: 'width 0.4s ease' }} />
        </div>
        <div style={{ fontSize: 12, color: '#4a6b4a', minWidth: 42, textAlign: 'right' }}>{idx + 1}/{questions.length}</div>
      </div>

      {/* Image */}
      {q.image_url && (
        <div style={{ marginBottom: 20, borderRadius: 12, overflow: 'hidden', background: '#fff', padding: 8 }}>
          <img src={q.image_url} alt="" style={{ width: '100%', maxHeight: 200, objectFit: 'contain', display: 'block' }} />
        </div>
      )}

      {/* Question */}
      <div style={{ fontFamily: 'Syne, sans-serif', fontSize: 18, fontWeight: 700, color: '#f0f0f0', lineHeight: 1.55, marginBottom: 24 }}>
        {text}
      </div>

      {/* Options */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
        {options.map((opt, i) => {
          let bg = '#111811', border = '#1e2e1e', textColor = '#ccc'
          if (confirmed) {
            if (i === q.correct_index) { bg = '#051a05'; border = '#1DB954'; textColor = '#1DB954' }
            else if (i === selected) { bg = '#1a0505'; border = '#ef4444'; textColor = '#ef4444' }
          } else if (selected === i) { border = color; textColor = '#fff'; bg = `${color}11` }

          return (
            <button key={i} onClick={() => !confirmed && setSelected(i)} style={{
              background: bg, border: `1.5px solid ${border}`, borderRadius: 12,
              padding: '14px 16px', textAlign: 'left', cursor: confirmed ? 'default' : 'pointer',
              color: textColor, fontSize: 15, fontFamily: 'Outfit, sans-serif',
              transition: 'all 0.15s', display: 'flex', alignItems: 'center', gap: 12,
            }}>
              <span style={{ width: 26, height: 26, borderRadius: 6, background: `${border}22`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 11, fontWeight: 700, color: border, flexShrink: 0, fontFamily: 'Syne, sans-serif' }}>
                {String.fromCharCode(65 + i)}
              </span>
              {opt}
            </button>
          )
        })}
      </div>

      {/* Confirm */}
      {!confirmed && (
        <button onClick={confirm} disabled={selected === null} style={{ ...primaryBtn(color), width: '100%', marginTop: 20, opacity: selected === null ? 0.4 : 1 }}>
          {t('confirm', lang)}
        </button>
      )}

      {/* AI Tip */}
      {confirmed && (
        <div style={{ marginTop: 20, background: '#050f05', border: `1px solid ${selected === q.correct_index ? '#1DB95433' : '#ef444433'}`, borderRadius: 16, padding: 20 }} className="fade-in">
          <div style={{ fontSize: 11, color: '#4a6b4a', marginBottom: 8, textTransform: 'uppercase', letterSpacing: 1.5, display: 'flex', alignItems: 'center', gap: 6 }}>
            🤖 {t('aiTip', lang)}
          </div>
          {loadingTip
            ? <div style={{ display: 'flex', alignItems: 'center', gap: 10, color: '#4a6b4a', fontSize: 14 }}><Spinner />{t('analyzing', lang)}</div>
            : <div style={{ color: '#d0d0d0', fontSize: 15, lineHeight: 1.65 }}>{tip}</div>
          }
          <button onClick={next} style={{ ...primaryBtn(color), marginTop: 16 }}>
            {idx + 1 >= questions.length ? t('results', lang) : t('next', lang)}
          </button>
        </div>
      )}
    </div>
  )
}

// ── Category Card ─────────────────────────────────────────
function CategoryCard({ cat, meta, lang, correct, total, onClick }) {
  const [hov, setHov] = useState(false)
  return (
    <button onClick={onClick}
      onMouseEnter={() => setHov(true)}
      onMouseLeave={() => setHov(false)}
      style={{
        background: '#111811', border: `1px solid ${hov ? meta.color : '#1e2e1e'}`,
        borderRadius: 16, padding: '20px 18px', cursor: 'pointer', textAlign: 'left',
        transition: 'all 0.2s', transform: hov ? 'translateY(-2px)' : 'none',
        position: 'relative', overflow: 'hidden', width: '100%',
      }}>
      <div style={{ position: 'absolute', top: 0, right: 0, width: 70, height: 70, background: `${meta.color}08`, borderRadius: '0 16px 0 70px' }} />
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
        <div>
          <div style={{ fontSize: 26, marginBottom: 8 }}>{meta.icon}</div>
          <div style={{ fontFamily: 'Syne, sans-serif', fontSize: 14, fontWeight: 700, color: '#fff', marginBottom: 3 }}>
            {lang === 'uz' ? cat.label_uz : cat.label_ru}
          </div>
          <div style={{ fontSize: 12, color: '#4a6b4a' }}>{total} {t('questions', lang)}</div>
        </div>
        <ProgressRing value={correct} max={total} color={meta.color} />
      </div>
      <div style={{ marginTop: 14, height: 3, background: '#1e2e1e', borderRadius: 99, overflow: 'hidden' }}>
        <div style={{ width: total > 0 ? `${(correct/total)*100}%` : '0%', height: '100%', background: meta.color, borderRadius: 99, transition: 'width 0.6s ease' }} />
      </div>
    </button>
  )
}

// ── Study Plan ────────────────────────────────────────────
function StudyPlan({ lang }) {
  const [examDate, setExamDate] = useState('')
  const [plan, setPlan] = useState(null)
  const [loading, setLoading] = useState(false)

  const generate = async () => {
    if (!examDate) return
    setLoading(true)
    const days = Math.max(1, Math.ceil((new Date(examDate) - new Date()) / 86400000))
    try {
      const res = await fetch('/api/study-plan', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ days, lang })
      })
      const data = await res.json()
      setPlan({ days, phases: data.phases })
    } catch (e) {
      console.error(e)
    }
    setLoading(false)
  }

  return (
    <div>
      <div style={{ fontFamily: 'Syne, sans-serif', fontSize: 22, fontWeight: 800, color: '#fff', marginBottom: 6 }}>
        📅 {t('planTitle', lang)}
      </div>
      <div style={{ color: '#4a6b4a', fontSize: 14, marginBottom: 24 }}>{t('planSub', lang)}</div>

      <label style={{ display: 'block', fontSize: 11, color: '#4a6b4a', marginBottom: 8, textTransform: 'uppercase', letterSpacing: 1.5 }}>
        {t('examDate', lang)}
      </label>
      <input type="date" value={examDate} onChange={e => setExamDate(e.target.value)}
        min={new Date().toISOString().split('T')[0]}
        style={{ background: '#111811', border: '1px solid #1e2e1e', borderRadius: 10, padding: '12px 16px', color: '#fff', fontSize: 15, width: '100%', marginBottom: 16, outline: 'none' }}
      />
      <button onClick={generate} disabled={!examDate || loading}
        style={{ ...primaryBtn('#1DB954'), width: '100%', color: '#000', opacity: !examDate ? 0.4 : 1, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8 }}>
        {loading ? <><Spinner />{t('generating', lang)}</> : t('generatePlan', lang)}
      </button>

      {plan && (
        <div style={{ marginTop: 28 }} className="fade-up">
          <div style={{ fontSize: 13, color: '#4a6b4a', marginBottom: 16, padding: '10px 14px', background: '#0a1a0a', border: '1px solid #1e2e1e', borderRadius: 8, display: 'flex', alignItems: 'center', gap: 8 }}>
            📅 <span style={{ color: '#1DB954', fontWeight: 700 }}>{plan.days}</span> {t('daysLeft', lang)}
          </div>
          {plan.phases.map((p, i) => (
            <div key={i} style={{ background: '#111811', border: '1px solid #1e2e1e', borderRadius: 14, padding: '18px 20px', marginBottom: 12, borderLeft: '3px solid #1DB954' }}>
              <div style={{ fontSize: 11, color: '#1DB954', fontWeight: 700, textTransform: 'uppercase', letterSpacing: 1.5, marginBottom: 6 }}>
                {t('day', lang)} {p.days}
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 6 }}>
                <span style={{ fontSize: 22 }}>{p.emoji}</span>
                <div style={{ fontFamily: 'Syne, sans-serif', fontSize: 16, fontWeight: 700, color: '#fff' }}>{p.title || p.focus}</div>
              </div>
              <div style={{ fontSize: 13, color: '#4a6b4a', marginBottom: 10 }}>{p.daily}</div>
              <div style={{ fontSize: 13, color: '#a0c4a0', background: '#0a150a', borderRadius: 8, padding: '8px 12px' }}>💡 {p.tip}</div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

// ── Button styles ─────────────────────────────────────────
function primaryBtn(color) {
  return {
    background: color, border: 'none', borderRadius: 10, padding: '13px 22px',
    color: color === '#1DB954' ? '#000' : '#fff', fontSize: 14, fontWeight: 700,
    cursor: 'pointer', fontFamily: 'Syne, sans-serif', transition: 'opacity 0.15s',
  }
}

const secondaryBtn = {
  background: 'transparent', border: '1px solid #1e2e1e', borderRadius: 10,
  padding: '13px 22px', color: '#fff', fontSize: 14, fontWeight: 600,
  cursor: 'pointer', fontFamily: 'Outfit, sans-serif',
}

// ── Main App ──────────────────────────────────────────────
export default function App() {
  const [lang, setLang] = useState('uz')
  const [tab, setTab] = useState('home')
  const [screen, setScreen] = useState('main')
  const [user, setUser] = useState(null)

  // Data
  const [categories, setCategories] = useState([])
  const [subcategories, setSubcategories] = useState([])
  const [questions, setQuestions] = useState([])
  const [mockQuestions, setMockQuestions] = useState([])
  const [stats, setStats] = useState({ total: 0, correct: 0, percentage: 0 })
  const [catProgress, setCatProgress] = useState({})

  // Navigation state
  const [activeCat, setActiveCat] = useState(null)
  const [activeSub, setActiveSub] = useState(null)
  const [loading, setLoading] = useState(false)

  // Auth
  useEffect(() => {
    supabase.auth.getUser().then(({ data }) => setUser(data.user))
    supabase.auth.onAuthStateChange((_, session) => setUser(session?.user || null))
  }, [])

  // Load categories
  useEffect(() => {
    getCategories().then(setCategories).catch(console.error)
  }, [])

  // Load subcategories when category selected
  useEffect(() => {
    if (activeCat) {
      setLoading(true)
      getSubcategories(activeCat.id).then(data => { setSubcategories(data); setLoading(false) }).catch(console.error)
    }
  }, [activeCat])

  // Load questions when subcategory selected
  useEffect(() => {
    if (activeSub) {
      setLoading(true)
      getQuestions(activeSub.id).then(data => { setQuestions(data); setLoading(false) }).catch(console.error)
    }
  }, [activeSub])

  // Load mock questions
  useEffect(() => {
    if (tab === 'mock') {
      getMockQuestions(20).then(setMockQuestions).catch(console.error)
    }
  }, [tab])

  // Load stats
  useEffect(() => {
    if (user && tab === 'stats') {
      getUserStats(user.id).then(setStats).catch(console.error)
    }
  }, [user, tab])

  const TABS = [
    { key: 'home',  icon: '◉', label: t('topics', lang) },
    { key: 'mock',  icon: '◎', label: t('mock', lang) },
    { key: 'study', icon: '◈', label: t('study', lang) },
    { key: 'stats', icon: '◇', label: t('stats', lang) },
  ]

  return (
    <>
      <div style={{ minHeight: '100vh', background: '#0a0f0a', maxWidth: 480, margin: '0 auto', paddingBottom: 100 }}>

        {/* Header */}
        <div style={{ padding: '20px 20px 0', display: 'flex', alignItems: 'center', justifyContent: 'space-between', position: 'sticky', top: 0, background: '#0a0f0a', zIndex: 10, paddingBottom: 0 }}>
          <Logo />
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            {/* Lang switcher */}
            <div style={{ display: 'flex', gap: 3, background: '#111811', borderRadius: 99, padding: 3, border: '1px solid #1e2e1e' }}>
              {[{ code: 'uz', label: 'UZ' }, { code: 'ru', label: 'RU' }].map(l => (
                <button key={l.code} onClick={() => setLang(l.code)} style={{
                  background: lang === l.code ? '#1DB954' : 'transparent',
                  border: 'none', borderRadius: 99, padding: '4px 12px',
                  color: lang === l.code ? '#000' : '#4a6b4a',
                  fontSize: 11, fontWeight: 700, cursor: 'pointer', transition: 'all 0.2s',
                  fontFamily: 'Syne, sans-serif'
                }}>{l.label}</button>
              ))}
            </div>
            {/* Auth button */}
            {!user && (
              <button onClick={() => setTab('auth')} style={{ background: 'transparent', border: '1px solid #1e2e1e', borderRadius: 8, padding: '6px 14px', color: '#fff', fontSize: 12, cursor: 'pointer', fontFamily: 'Outfit, sans-serif' }}>
                {t('login', lang)}
              </button>
            )}
          </div>
        </div>

        {/* Tab Nav */}
        <div style={{ display: 'flex', padding: '14px 20px 0', borderBottom: '1px solid #1e2e1e', marginTop: 14, position: 'sticky', top: 52, background: '#0a0f0a', zIndex: 9 }}>
          {TABS.map(tb => (
            <button key={tb.key} onClick={() => { setTab(tb.key); setScreen('main') }} style={{
              flex: 1, background: 'none', border: 'none',
              borderBottom: tab === tb.key ? '2px solid #1DB954' : '2px solid transparent',
              color: tab === tb.key ? '#1DB954' : '#4a6b4a',
              padding: '6px 4px 10px', fontSize: 10, fontWeight: 700,
              cursor: 'pointer', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 3,
              transition: 'all 0.15s', fontFamily: 'Outfit, sans-serif'
            }}>
              <span style={{ fontSize: 14 }}>{tb.icon}</span>
              {tb.label}
            </button>
          ))}
        </div>

        <div style={{ padding: '24px 20px' }} key={tab + screen}>

          {/* ── HOME ── */}
          {tab === 'home' && screen === 'main' && (
            <div className="fade-up">
              <div style={{ fontFamily: 'Syne, sans-serif', fontSize: 22, fontWeight: 800, color: '#fff', marginBottom: 4 }}>
                {t('topics', lang)}
              </div>
              <div style={{ fontSize: 13, color: '#4a6b4a', marginBottom: 16 }}>
                {stats.correct}/{stats.total || '—'} {t('correct', lang)}
              </div>

              {categories.length === 0 ? (
                <div style={{ display: 'flex', justifyContent: 'center', padding: 40 }}><Spinner /></div>
              ) : (
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12, marginBottom: 20 }}>
                  {categories.map(cat => {
                    const meta = CATEGORY_META[cat.id] || { icon: '📚', color: '#1DB954' }
                    const prog = catProgress[cat.id] || { correct: 0, total: 0 }
                    return (
                      <CategoryCard key={cat.id} cat={cat} meta={meta} lang={lang}
                        correct={prog.correct} total={prog.total || 0}
                        onClick={() => { setActiveCat(cat); setScreen('category') }}
                      />
                    )
                  })}
                </div>
              )}

              {/* Daily tip */}
              <div style={{ background: '#111811', border: '1px solid #1e2e1e', borderRadius: 16, padding: '18px 20px', borderLeft: '3px solid #1DB954' }}>
                <div style={{ fontSize: 11, color: '#1DB954', fontWeight: 700, textTransform: 'uppercase', letterSpacing: 1.5, marginBottom: 8 }}>
                  💡 {t('dailyTip', lang)}
                </div>
                <div style={{ fontSize: 14, color: '#c0d0c0', lineHeight: 1.65 }}>
                  {lang === 'uz'
                    ? "Tezlik 2 barobar oshganda tormoz yo'li 4 barobar uzayadi. Shu sababli shahar ichida sekin haydash juda muhim!"
                    : "При увеличении скорости в 2 раза тормозной путь увеличивается в 4 раза. Поэтому в городе так важна низкая скорость!"}
                </div>
              </div>
            </div>
          )}

          {/* Category screen */}
          {tab === 'home' && screen === 'category' && activeCat && (
            <div className="fade-up">
              <BackBtn onClick={() => setScreen('main')} lang={lang} />
              <div style={{ fontSize: 32, marginBottom: 8 }}>{CATEGORY_META[activeCat.id]?.icon}</div>
              <div style={{ fontFamily: 'Syne, sans-serif', fontSize: 22, fontWeight: 800, color: '#fff', marginBottom: 20 }}>
                {lang === 'uz' ? activeCat.label_uz : activeCat.label_ru}
              </div>
              {loading ? (
                <div style={{ display: 'flex', justifyContent: 'center', padding: 40 }}><Spinner /></div>
              ) : (
                <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                  {subcategories.map(sub => (
                    <button key={sub.id} onClick={() => { setActiveSub(sub); setScreen('quiz') }}
                      style={{ background: '#111811', border: '1px solid #1e2e1e', borderRadius: 14, padding: '16px 18px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', cursor: 'pointer', transition: 'border-color 0.2s', textAlign: 'left' }}
                      onMouseEnter={e => e.currentTarget.style.borderColor = CATEGORY_META[activeCat.id]?.color}
                      onMouseLeave={e => e.currentTarget.style.borderColor = '#1e2e1e'}
                    >
                      <div>
                        <div style={{ fontFamily: 'Syne, sans-serif', fontSize: 15, fontWeight: 700, color: '#fff', marginBottom: 2 }}>
                          {lang === 'uz' ? sub.label_uz : sub.label_ru}
                        </div>
                        <div style={{ fontSize: 12, color: '#4a6b4a' }}>{t('questions', lang)}</div>
                      </div>
                      <span style={{ color: CATEGORY_META[activeCat.id]?.color, fontSize: 20 }}>→</span>
                    </button>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* Quiz screen */}
          {tab === 'home' && screen === 'quiz' && questions.length > 0 && (
            <QuizEngine
              questions={questions}
              lang={lang}
              color={CATEGORY_META[activeCat?.id]?.color || '#1DB954'}
              userId={user?.id}
              onFinish={() => setScreen('category')}
              onBack={() => setScreen('category')}
            />
          )}

          {/* ── MOCK TEST ── */}
          {tab === 'mock' && screen === 'main' && (
            <div className="fade-up">
              <div style={{ fontFamily: 'Syne, sans-serif', fontSize: 22, fontWeight: 800, color: '#fff', marginBottom: 20 }}>
                {t('mockTitle', lang)}
              </div>
              <div style={{ background: '#111811', border: '1px solid #1e2e1e', borderRadius: 16, padding: 24, marginBottom: 20 }}>
                {[
                  { icon: '❓', label: t('mockCount', lang), val: mockQuestions.length || 20 },
                  { icon: '✅', label: t('passMark', lang), val: '70%' },
                  { icon: '🤖', label: t('aiAnalysis', lang), val: t('yes', lang) },
                ].map((item, i) => (
                  <div key={i} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '12px 0', borderBottom: i < 2 ? '1px solid #1e2e1e' : 'none' }}>
                    <span style={{ color: '#4a6b4a', fontSize: 14 }}>{item.icon} {item.label}</span>
                    <span style={{ color: '#fff', fontWeight: 700, fontFamily: 'Syne, sans-serif' }}>{item.val}</span>
                  </div>
                ))}
              </div>
              <button onClick={() => setScreen('quiz')} style={{ ...primaryBtn('#1DB954'), width: '100%', fontSize: 15, padding: 15, color: '#000' }}>
                {t('start', lang)}
              </button>
            </div>
          )}

          {tab === 'mock' && screen === 'quiz' && mockQuestions.length > 0 && (
            <QuizEngine
              questions={mockQuestions}
              lang={lang}
              color="#1DB954"
              userId={user?.id}
              onFinish={() => { setScreen('main'); getMockQuestions(20).then(setMockQuestions) }}
              onBack={() => setScreen('main')}
            />
          )}

          {/* ── STUDY PLAN ── */}
          {tab === 'study' && <StudyPlan lang={lang} />}

          {/* ── STATS ── */}
          {tab === 'stats' && (
            <div className="fade-up">
              <div style={{ fontFamily: 'Syne, sans-serif', fontSize: 22, fontWeight: 800, color: '#fff', marginBottom: 20 }}>
                {t('myStats', lang)}
              </div>

              {!user ? (
                <div style={{ textAlign: 'center', padding: '40px 20px' }}>
                  <div style={{ fontSize: 48, marginBottom: 16 }}>🔐</div>
                  <div style={{ color: '#4a6b4a', fontSize: 15, marginBottom: 24 }}>
                    {lang === 'uz' ? "Natijalaringizni saqlash uchun kiring" : "Войдите чтобы сохранить результаты"}
                  </div>
                  <button onClick={() => setTab('auth')} style={primaryBtn('#1DB954')}>
                    {t('login', lang)}
                  </button>
                </div>
              ) : (
                <>
                  {/* Overall */}
                  <div style={{ background: '#111811', border: '1px solid #1e2e1e', borderRadius: 16, padding: 24, marginBottom: 20, textAlign: 'center' }}>
                    <div style={{ fontFamily: 'Syne, sans-serif', fontSize: 56, fontWeight: 900, color: '#1DB954' }}>{stats.percentage}%</div>
                    <div style={{ color: '#4a6b4a', fontSize: 13, marginTop: 4 }}>{t('overall', lang)}</div>
                    <div style={{ display: 'flex', justifyContent: 'center', gap: 40, marginTop: 20 }}>
                      <div>
                        <div style={{ fontFamily: 'Syne, sans-serif', fontSize: 28, fontWeight: 800, color: '#1DB954' }}>{stats.correct}</div>
                        <div style={{ fontSize: 11, color: '#4a6b4a' }}>{t('correct', lang)}</div>
                      </div>
                      <div>
                        <div style={{ fontFamily: 'Syne, sans-serif', fontSize: 28, fontWeight: 800, color: '#ef4444' }}>{stats.total - stats.correct}</div>
                        <div style={{ fontSize: 11, color: '#4a6b4a' }}>{t('wrongs', lang)}</div>
                      </div>
                    </div>
                  </div>

                  {/* By category */}
                  {categories.map(cat => {
                    const meta = CATEGORY_META[cat.id] || { color: '#1DB954' }
                    const prog = catProgress[cat.id] || { correct: 0, total: 0 }
                    const pct = prog.total > 0 ? Math.round((prog.correct / prog.total) * 100) : 0
                    return (
                      <div key={cat.id} style={{ background: '#111811', border: '1px solid #1e2e1e', borderRadius: 14, padding: '14px 18px', marginBottom: 10 }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8 }}>
                          <span style={{ fontSize: 14, fontWeight: 600 }}>{CATEGORY_META[cat.id]?.icon} {lang === 'uz' ? cat.label_uz : cat.label_ru}</span>
                          <span style={{ fontSize: 13, color: meta.color, fontWeight: 700 }}>{pct}%</span>
                        </div>
                        <div style={{ height: 3, background: '#1e2e1e', borderRadius: 99, overflow: 'hidden' }}>
                          <div style={{ width: `${pct}%`, height: '100%', background: meta.color, borderRadius: 99, transition: 'width 0.6s ease' }} />
                        </div>
                      </div>
                    )
                  })}

                  {stats.total === 0 && (
                    <div style={{ textAlign: 'center', marginTop: 32, color: '#4a6b4a', fontSize: 14 }}>
                      {t('noStats', lang)}
                    </div>
                  )}
                </>
              )}
            </div>
          )}

          {/* ── AUTH ── */}
          {tab === 'auth' && <AuthScreen lang={lang} onSuccess={() => setTab('home')} />}

        </div>

        {/* PRO CTA */}
        <div style={{ position: 'fixed', bottom: 0, left: '50%', transform: 'translateX(-50%)', width: '100%', maxWidth: 480, background: 'linear-gradient(to top, #0a0f0a 60%, transparent)', padding: '20px 20px 16px', pointerEvents: 'none', zIndex: 20 }}>
          <div style={{ background: '#0a1a0a', border: '1px solid #1DB95433', borderRadius: 14, padding: '12px 18px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', pointerEvents: 'all' }}>
            <div>
              <div style={{ fontSize: 13, fontWeight: 700, color: '#fff', fontFamily: 'Syne, sans-serif' }}>PRO</div>
              <div style={{ fontSize: 11, color: '#4a6b4a' }}>{t('proDesc', lang)}</div>
            </div>
            <button onClick={() => setTab('pricing')} style={{ background: '#1DB954', border: 'none', borderRadius: 8, padding: '8px 16px', color: '#000', fontWeight: 700, fontSize: 12, cursor: 'pointer', fontFamily: 'Syne, sans-serif', whiteSpace: 'nowrap' }}>
              {lang === 'uz' ? '29,000 UZS/oy' : '29 000 сум/мес'}
            </button>
          </div>
        </div>

      </div>
    </>
  )
}

// ── Auth Screen ───────────────────────────────────────────
function AuthScreen({ lang, onSuccess }) {
  const [mode, setMode] = useState('login')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')

  const handleSubmit = async () => {
    setLoading(true)
    setError('')
    const supabase = createClient()
    try {
      if (mode === 'login') {
        const { error } = await supabase.auth.signInWithPassword({ email, password })
        if (error) throw error
        onSuccess()
      } else {
        const { error } = await supabase.auth.signUp({ email, password })
        if (error) throw error
        setSuccess(lang === 'uz' ? "Email tekshiring! Tasdiqlash havolasi yuborildi." : "Проверьте email! Отправлена ссылка подтверждения.")
      }
    } catch (e) {
      setError(e.message)
    }
    setLoading(false)
  }

  const inputStyle = {
    background: '#111811', border: '1px solid #1e2e1e', borderRadius: 10,
    padding: '13px 16px', color: '#fff', fontSize: 15, width: '100%',
    outline: 'none', fontFamily: 'Outfit, sans-serif', marginBottom: 12
  }

  return (
    <div className="fade-up">
      <div style={{ fontFamily: 'Syne, sans-serif', fontSize: 22, fontWeight: 800, color: '#fff', marginBottom: 6 }}>
        {mode === 'login' ? t('login', lang) : t('signup', lang)}
      </div>
      <div style={{ color: '#4a6b4a', fontSize: 14, marginBottom: 28 }}>
        {lang === 'uz' ? "Natijalaringiz saqlansin uchun kiring" : "Войдите чтобы сохранять результаты"}
      </div>

      <input type="email" placeholder={t('email', lang)} value={email} onChange={e => setEmail(e.target.value)} style={inputStyle} />
      <input type="password" placeholder={t('password', lang)} value={password} onChange={e => setPassword(e.target.value)} style={inputStyle} />

      {error && <div style={{ color: '#ef4444', fontSize: 13, marginBottom: 12 }}>{error}</div>}
      {success && <div style={{ color: '#1DB954', fontSize: 13, marginBottom: 12 }}>{success}</div>}

      <button onClick={handleSubmit} disabled={loading || !email || !password}
        style={{ ...primaryBtn('#1DB954'), width: '100%', color: '#000', opacity: loading || !email || !password ? 0.5 : 1, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8, marginBottom: 16 }}>
        {loading ? <Spinner /> : (mode === 'login' ? t('login', lang) : t('signup', lang))}
      </button>

      <button onClick={() => setMode(m => m === 'login' ? 'signup' : 'login')} style={{ background: 'none', border: 'none', color: '#4a6b4a', cursor: 'pointer', fontSize: 14, width: '100%', textAlign: 'center' }}>
        {mode === 'login'
          ? (lang === 'uz' ? "Akkount yo'qmi? Ro'yxatdan o'ting" : "Нет аккаунта? Зарегистрируйтесь")
          : (lang === 'uz' ? "Allaqachon akkount bormi? Kiring" : "Уже есть аккаунт? Войдите")}
      </button>
    </div>
  )
}
