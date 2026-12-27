import {getDb} from '@/lib/db'
import type {Article} from './types'

type ArticleRow = {
  slug: string
  title: string
  summary: string
  content: string
  cover_image: string
  published_at: string
  updated_at: string
  draft: number
}

const COLUMNS = 'slug, title, summary, content, cover_image, published_at, updated_at, draft'
const SLUG_PATTERN = /^[a-z0-9]+(?:-[a-z0-9]+)*$/
const MAX_TITLE = 180
const MAX_SUMMARY = 320
const MAX_CONTENT = 200_000

function mapRow(row: ArticleRow): Article {
  return {
    slug: row.slug,
    title: row.title,
    summary: row.summary,
    content: row.content,
    coverImage: row.cover_image,
    publishedAt: row.published_at,
    updatedAt: row.updated_at,
    draft: Boolean(row.draft),
  }
}

export function slugify(input: string): string {
  return input
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 80)
}

function sanitizeCoverImage(value: unknown): string {
  const text = typeof value === 'string' ? value.trim() : ''
  if (!text) return ''
  if (text.startsWith('/') && !text.startsWith('//')) return text
  if (/^https?:\/\//i.test(text)) return text
  return ''
}

function normalizeDate(value: unknown): string {
  const text = typeof value === 'string' ? value.trim() : ''
  if (/^\d{4}-\d{2}-\d{2}$/.test(text)) return text
  const parsed = new Date(text)
  if (!Number.isNaN(parsed.getTime())) return parsed.toISOString().slice(0, 10)
  return new Date().toISOString().slice(0, 10)
}

export type ArticleInput = Omit<Article, 'updatedAt'>

export function validateArticle(input: unknown): ArticleInput {
  if (!input || typeof input !== 'object') throw new Error('Artigo inválido.')
  const raw = input as Record<string, unknown>
  const title = typeof raw.title === 'string' ? raw.title.trim() : ''
  if (!title) throw new Error('O título do artigo é obrigatório.')
  if (title.length > MAX_TITLE) throw new Error('O título deve ter no máximo 180 caracteres.')
  const slug = typeof raw.slug === 'string' && raw.slug.trim() ? raw.slug.trim().toLowerCase() : slugify(title)
  if (!SLUG_PATTERN.test(slug) || slug.length > 80) {
    throw new Error('Endereço do artigo inválido. Use letras minúsculas, números e hífens.')
  }
  const summary = typeof raw.summary === 'string' ? raw.summary.trim() : ''
  if (summary.length > MAX_SUMMARY) throw new Error('O resumo deve ter no máximo 320 caracteres.')
  const content = typeof raw.content === 'string' ? raw.content.replace(/\r\n?/g, '\n').trim() : ''
  if (content.length > MAX_CONTENT) throw new Error('O conteúdo do artigo é muito grande.')
  const draft = raw.draft === true || raw.draft === 1 || raw.draft === '1' || raw.draft === 'true'
  if (!draft && !content) throw new Error('Um artigo publicado precisa ter conteúdo.')
  return {
    slug,
    title,
    summary,
    content,
    coverImage: sanitizeCoverImage(raw.coverImage),
    publishedAt: normalizeDate(raw.publishedAt),
    draft,
  }
}

export async function listArticles(includeDrafts = false): Promise<Article[]> {
  const db = await getDb()
  if (!db) return []
  try {
    const {results} = await db
      .prepare(`SELECT ${COLUMNS} FROM articles ${includeDrafts ? '' : 'WHERE draft = 0'} ORDER BY published_at DESC, updated_at DESC`)
      .all<ArticleRow>()
    return results.map(mapRow)
  } catch {
    return []
  }
}

export async function getPublishedArticle(slug: string): Promise<Article | null> {
  const db = await getDb()
  if (!db) return null
  try {
    const row = await db
      .prepare(`SELECT ${COLUMNS} FROM articles WHERE slug = ?1 AND draft = 0`)
      .bind(slug)
      .first<ArticleRow>()
    return row ? mapRow(row) : null
  } catch {
    return null
  }
}

export async function getArticleForAdmin(slug: string): Promise<Article | null> {
  const db = await getDb()
  if (!db) return null
  const row = await db
    .prepare(`SELECT ${COLUMNS} FROM articles WHERE slug = ?1`)
    .bind(slug)
    .first<ArticleRow>()
  return row ? mapRow(row) : null
}

export async function createArticle(input: unknown): Promise<Article> {
  const article = validateArticle(input)
  const db = await getDb()
  if (!db) throw new Error('Banco de dados indisponível.')
  const existing = await db.prepare('SELECT slug FROM articles WHERE slug = ?1').bind(article.slug).first<{slug: string}>()
  if (existing) throw new Error('Já existe um artigo com este endereço.')
  const now = new Date().toISOString()
  await db
    .prepare('INSERT INTO articles (slug, title, summary, content, cover_image, published_at, updated_at, draft) VALUES (?1, ?2, ?3, ?4, ?5, ?6, ?7, ?8)')
    .bind(article.slug, article.title, article.summary, article.content, article.coverImage, article.publishedAt, now, article.draft ? 1 : 0)
    .run()
  return {...article, updatedAt: now}
}

export async function updateArticle(input: unknown): Promise<Article> {
  const article = validateArticle(input)
  const db = await getDb()
  if (!db) throw new Error('Banco de dados indisponível.')
  const existing = await db.prepare('SELECT slug FROM articles WHERE slug = ?1').bind(article.slug).first<{slug: string}>()
  if (!existing) throw new Error('Artigo não encontrado.')
  const now = new Date().toISOString()
  await db
    .prepare('UPDATE articles SET title = ?2, summary = ?3, content = ?4, cover_image = ?5, published_at = ?6, updated_at = ?7, draft = ?8 WHERE slug = ?1')
    .bind(article.slug, article.title, article.summary, article.content, article.coverImage, article.publishedAt, now, article.draft ? 1 : 0)
    .run()
  return {...article, updatedAt: now}
}

export async function deleteArticle(slug: string): Promise<void> {
  const db = await getDb()
  if (!db) throw new Error('Banco de dados indisponível.')
  const result = await db.prepare('DELETE FROM articles WHERE slug = ?1').bind(slug).run()
  if (!result.meta.changes) throw new Error('Artigo não encontrado.')
}
