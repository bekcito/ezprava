import { createBrowserClient } from '@supabase/ssr'

export function createClient() {
  return createBrowserClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
  )
}

// Fetch all categories with question counts
export async function getCategories() {
  const supabase = createClient()
  const { data, error } = await supabase
    .from('categories')
    .select('*')
    .order('sort_order')
  if (error) throw error
  return data
}

// Fetch subcategories for a category
export async function getSubcategories(categoryId) {
  const supabase = createClient()
  const { data, error } = await supabase
    .from('subcategories')
    .select('*')
    .eq('category_id', categoryId)
    .order('sort_order')
  if (error) throw error
  return data
}

// Fetch questions for a subcategory
export async function getQuestions(subcategoryId) {
  const supabase = createClient()
  const { data, error } = await supabase
    .from('questions')
    .select('*')
    .eq('subcategory_id', subcategoryId)
    .order('sort_order')
  if (error) throw error
  return data
}

// Fetch random questions for mock exam
export async function getMockQuestions(count = 20) {
  const supabase = createClient()
  const { data, error } = await supabase
    .from('questions')
    .select('*')
    .limit(200)
  if (error) throw error
  // Shuffle and take count
  return data.sort(() => Math.random() - 0.5).slice(0, count)
}

// Save user progress
export async function saveProgress(userId, questionId, correct) {
  const supabase = createClient()
  const { error } = await supabase
    .from('user_progress')
    .insert({ user_id: userId, question_id: questionId, correct })
  if (error) console.error('Progress save error:', error)
}

// Get user stats
export async function getUserStats(userId) {
  const supabase = createClient()
  const { data, error } = await supabase
    .from('user_progress')
    .select('question_id, correct, attempted_at')
    .eq('user_id', userId)
    .order('attempted_at', { ascending: false })
  if (error) throw error

  const total = data.length
  const correct = data.filter(r => r.correct).length
  const byCategory = {}

  return { total, correct, percentage: total > 0 ? Math.round((correct / total) * 100) : 0, recent: data.slice(0, 50) }
}

// Get user profile
export async function getProfile(userId) {
  const supabase = createClient()
  const { data, error } = await supabase
    .from('profiles')
    .select('*')
    .eq('id', userId)
    .single()
  if (error && error.code !== 'PGRST116') throw error
  return data
}

// Update user profile
export async function updateProfile(userId, updates) {
  const supabase = createClient()
  const { error } = await supabase
    .from('profiles')
    .upsert({ id: userId, ...updates })
  if (error) throw error
}
