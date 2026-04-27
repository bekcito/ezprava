import Anthropic from '@anthropic-ai/sdk'

const client = new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY })

export async function POST(request) {
  try {
    const { days, lang } = await request.json()

    const prompt = lang === 'uz'
      ? `Sen haydovchilik imtihoniga tayyorgarlik bo'yicha mutaxassissan. Imtihonga ${days} kun qoldi.

O'zbek tilida ${days} kunlik o'qish rejasini tuz. Faqat JSON qaytarish shart:
{
  "phases": [
    {
      "title": "bosqich nomi",
      "days": "1-N",
      "emoji": "emoji",
      "focus": "asosiy mavzu",
      "daily": "kunlik vazifa",
      "tip": "esda qolarli maslahat"
    }
  ]
}

3-4 bosqich. Faqat JSON, boshqa hech narsa yozma.`
      : `Ты специалист по подготовке к экзамену по вождению. До экзамена ${days} дней.

Составь план подготовки. Верни только JSON:
{
  "phases": [
    {
      "title": "название этапа",
      "days": "1-N",
      "emoji": "emoji",
      "focus": "основная тема",
      "daily": "ежедневное задание",
      "tip": "запоминающийся совет"
    }
  ]
}

3-4 этапа. Только JSON, ничего больше.`

    const message = await client.messages.create({
      model: 'claude-haiku-4-5-20251001',
      max_tokens: 800,
      messages: [{ role: 'user', content: prompt }],
    })

    const text = message.content[0].text.trim()
    const json = JSON.parse(text.replace(/```json|```/g, '').trim())

    return Response.json(json)
  } catch (error) {
    console.error('Study plan error:', error)
    // Fallback plan
    const { days, lang } = await request.json().catch(() => ({ days: 30, lang: 'uz' }))
    const isUz = lang === 'uz'
    return Response.json({
      phases: [
        { title: isUz ? "Yo'l belgilari" : "Дорожные знаки", days: `1–${Math.floor(days*0.3)}`, emoji: "🚦", focus: isUz ? "Barcha belgilarni o'rganing" : "Изучите все знаки", daily: isUz ? "Kuniga 20 ta belgi" : "20 знаков в день", tip: isUz ? "Ranglar va shakllarni eslab qoling" : "Запомните цвета и формы" },
        { title: isUz ? "YHQ Qoidalari" : "Правила ПДД", days: `${Math.floor(days*0.3)+1}–${Math.floor(days*0.65)}`, emoji: "📋", focus: isUz ? "Tezlik va chorrahalar" : "Скорость и перекрёстки", daily: isUz ? "Kuniga 15 ta savol" : "15 вопросов в день", tip: isUz ? "O'ng qo'l qoidasini yodlang" : "Правило правой руки" },
        { title: isUz ? "Amaliy savollar" : "Практика", days: `${Math.floor(days*0.65)+1}–${Math.floor(days*0.85)}`, emoji: "🔧", focus: isUz ? "Xavfsizlik qoidalari" : "Правила безопасности", daily: isUz ? "Zaif savollarni qaytaring" : "Повторяйте слабые темы", tip: isUz ? "Xato qilgan savollarga e'tibor bering" : "Сосредоточьтесь на ошибках" },
        { title: isUz ? "Mock imtihon" : "Пробный тест", days: `${Math.floor(days*0.85)+1}–${days}`, emoji: "🎯", focus: isUz ? "To'liq testlar" : "Полные тесты", daily: isUz ? "Kuniga 2 ta to'liq test" : "2 полных теста в день", tip: isUz ? "70% dan past bo'lsa qayta o'rganing" : "Ниже 70% — повторите тему" },
      ]
    })
  }
}
