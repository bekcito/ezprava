import Anthropic from '@anthropic-ai/sdk'

const client = new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY })

export async function POST(request) {
  try {
    const { question, selectedIndex, lang } = await request.json()

    const isUz = lang === 'uz'
    const qText = isUz ? question.question_uz : (question.question_ru || question.question_uz)
    const opts = isUz ? question.options_uz : (question.options_ru?.length ? question.options_ru : question.options_uz)
    const correctAnswer = opts[question.correct_index]
    const wrongAnswer = opts[selectedIndex]
    const isCorrect = selectedIndex === question.correct_index

    const prompt = isUz
      ? `Sen O'zbekistonda haydovchilik imtihoniga tayyorgarlik bo'yicha AI assistantsan.

Savol: ${qText}
To'g'ri javob: ${correctAnswer}
${!isCorrect ? `O'quvchi tanlagan (noto'g'ri): ${wrongAnswer}` : ''}

${isCorrect
  ? "O'quvchi to'g'ri javob berdi! Nima uchun bu javob to'g'ri ekanini 1-2 gapda tasdiqlang va esda qolarli qo'shimcha ma'lumot bering."
  : "O'quvchi noto'g'ri javob berdi. 1-2 gapda nima uchun to'g'ri javob shu ekanini tushuntiring. Do'stona va rag'batlantiruvchi ohangda."
}
Faqat maslahatingizni yozing, hech qanday kirish so'zi yoki prefiks ishlatmang.`
      : `Ты AI-ассистент для подготовки к экзамену по вождению в Узбекистане.

Вопрос: ${qText}
Правильный ответ: ${correctAnswer}
${!isCorrect ? `Ответ студента (неверный): ${wrongAnswer}` : ''}

${isCorrect
  ? 'Студент ответил правильно! Подтверди и добавь 1-2 запоминающихся факта.'
  : 'Студент ответил неверно. Объясни в 1-2 предложениях почему правильный ответ именно такой. Тон дружелюбный.'
}
Пиши только совет, без вводных слов и префиксов.`

    const message = await client.messages.create({
      model: 'claude-haiku-4-5-20251001',
      max_tokens: 200,
      messages: [{ role: 'user', content: prompt }],
    })

    return Response.json({ tip: message.content[0].text.trim() })
  } catch (error) {
    console.error('AI tip error:', error)
    return Response.json({ tip: null }, { status: 500 })
  }
}
