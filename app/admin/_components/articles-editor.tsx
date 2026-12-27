'use client'

import {useEffect, useState, type FormEvent} from 'react'
import type {Article} from '@/lib/content/types'

type ArticleForm = {
  originalSlug: string | null
  slug: string
  slugTouched: boolean
  title: string
  summary: string
  content: string
  coverImage: string
  publishedAt: string
  draft: boolean
}

const inputClass = 'w-full rounded-lg border border-line bg-card px-3 py-2 text-sm text-paper outline-none focus:border-paper'
const labelClass = 'mb-1 block text-[10px] font-bold tracking-[.14em] uppercase text-muted'
const buttonClass = 'inline-flex items-center gap-2 rounded-lg border border-paper bg-paper px-3 py-2 text-[11px] font-bold tracking-[.09em] uppercase text-ink disabled:opacity-50'
const ghostButton = 'inline-flex items-center gap-1.5 rounded-lg border border-line-strong px-2.5 py-1.5 text-[11px] font-bold tracking-[.08em] uppercase text-soft hover:text-paper'

function today() {
  return new Date().toISOString().slice(0, 10)
}

function slugify(value: string) {
  return value
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 80)
}

function emptyForm(): ArticleForm {
  return {originalSlug: null, slug: '', slugTouched: false, title: '', summary: '', content: '', coverImage: '', publishedAt: today(), draft: true}
}

function articleToForm(article: Article): ArticleForm {
  return {
    originalSlug: article.slug,
    slug: article.slug,
    slugTouched: true,
    title: article.title,
    summary: article.summary,
    content: article.content,
    coverImage: article.coverImage,
    publishedAt: article.publishedAt.slice(0, 10),
    draft: article.draft,
  }
}

export function ArticlesEditor() {
  const [articles, setArticles] = useState<Article[]>([])
  const [loading, setLoading] = useState(true)
  const [form, setForm] = useState<ArticleForm>(emptyForm)
  const [status, setStatus] = useState('')
  const [saving, setSaving] = useState(false)

  const loadArticles = async () => {
    try {
      const response = await fetch('/api/admin/articles')
      const data = (await response.json()) as {articles?: Article[]; error?: string}
      if (!response.ok) throw new Error(data.error ?? 'Falha ao carregar artigos.')
      setArticles(data.articles ?? [])
    } catch (error) {
      setStatus(error instanceof Error ? error.message : 'Falha ao carregar artigos.')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => { void loadArticles() }, [])

  const update = (change: Partial<ArticleForm>) => {
    setForm(current => ({...current, ...change}))
    setStatus('')
  }

  const save = async (event: FormEvent) => {
    event.preventDefault()
    setSaving(true)
    setStatus('Salvando artigo…')
    try {
      const slug = form.slug.trim().toLowerCase() || slugify(form.title)
      const method = form.originalSlug ? 'PUT' : 'POST'
      const response = await fetch('/api/admin/articles', {
        method,
        headers: {'content-type': 'application/json'},
        body: JSON.stringify({
          slug,
          title: form.title,
          summary: form.summary,
          content: form.content,
          coverImage: form.coverImage,
          publishedAt: form.publishedAt,
          draft: form.draft,
        }),
      })
      const data = (await response.json()) as {article?: Article; error?: string}
      if (!response.ok || !data.article) throw new Error(data.error ?? 'Falha ao salvar artigo.')
      await loadArticles()
      setForm(articleToForm(data.article))
      setStatus(data.article.draft ? 'Rascunho salvo.' : 'Artigo publicado e disponível pelo link.')
    } catch (error) {
      setStatus(error instanceof Error ? error.message : 'Falha ao salvar artigo.')
    } finally {
      setSaving(false)
    }
  }

  const remove = async () => {
    if (!form.originalSlug) return
    if (!window.confirm(`Excluir o artigo "${form.title || form.originalSlug}"? O link público deixará de funcionar.`)) return
    setSaving(true)
    try {
      const response = await fetch(`/api/admin/articles?slug=${encodeURIComponent(form.originalSlug)}`, {method: 'DELETE'})
      const data = (await response.json()) as {error?: string}
      if (!response.ok) throw new Error(data.error ?? 'Falha ao excluir artigo.')
      setForm(emptyForm())
      await loadArticles()
      setStatus('Artigo excluído.')
    } catch (error) {
      setStatus(error instanceof Error ? error.message : 'Falha ao excluir artigo.')
    } finally {
      setSaving(false)
    }
  }

  const copyLink = async () => {
    if (!form.originalSlug) return
    try {
      await navigator.clipboard.writeText(`${window.location.origin}/artigos/${form.originalSlug}/`)
      setStatus('Link público copiado.')
    } catch {
      setStatus(`Copie o link: ${window.location.origin}/artigos/${form.originalSlug}/`)
    }
  }

  return (
    <div className="grid gap-6">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h2 className="m-0 font-display text-2xl font-normal">Artigos</h2>
          <p className="mt-1 mb-0 max-w-[62ch] text-sm leading-relaxed text-muted">
            Artigos ficam públicos apenas pelo link direto. Eles não aparecem na landing page, na navegação nem no sitemap.
          </p>
        </div>
        <button className={ghostButton} type="button" onClick={() => { setForm(emptyForm()); setStatus('') }}>
          + Novo artigo
        </button>
      </div>

      {status && <p className="m-0 text-sm text-soft">{status}</p>}

      <div className="grid gap-5 lg:grid-cols-[260px_minmax(0,1fr)]">
        <aside className="grid content-start gap-2">
          {loading && <p className="m-0 text-sm text-muted">Carregando artigos…</p>}
          {!loading && articles.length === 0 && <p className="m-0 text-sm text-muted">Nenhum artigo criado ainda.</p>}
          {articles.map(article => (
            <button
              key={article.slug}
              type="button"
              onClick={() => { setForm(articleToForm(article)); setStatus('') }}
              className={`rounded-lg border px-3 py-2.5 text-left transition-colors ${form.originalSlug === article.slug ? 'border-paper bg-card-hover' : 'border-line hover:bg-card'}`}
            >
              <span className="block truncate text-sm font-bold text-paper">{article.title}</span>
              <span className="mt-1 flex flex-wrap items-center gap-x-1.5 text-[11px] text-muted">
                <span>{article.draft ? 'Rascunho' : 'Publicado'}</span>
                <span aria-hidden="true">·</span>
                <span>{article.publishedAt}</span>
              </span>
            </button>
          ))}
        </aside>

        <form className="grid min-w-0 gap-4 rounded-xl border border-line p-4" onSubmit={save}>
          <div className="flex flex-wrap items-center justify-between gap-2">
            <strong className="text-[11px] font-bold tracking-[.12em] uppercase text-muted">
              {form.originalSlug ? 'Editar artigo' : 'Novo artigo'}
            </strong>
            {form.originalSlug && !form.draft && (
              <button className={ghostButton} type="button" onClick={copyLink}>Copiar link público</button>
            )}
          </div>

          <label className="block">
            <span className={labelClass}>Título</span>
            <input
              className={inputClass}
              value={form.title}
              onChange={event => {
                const title = event.target.value
                update({title, ...(form.originalSlug === null && !form.slugTouched ? {slug: slugify(title)} : {})})
              }}
              required
            />
          </label>

          <label className="block">
            <span className={labelClass}>Endereço (slug)</span>
            <input
              className={inputClass}
              value={form.slug}
              disabled={Boolean(form.originalSlug)}
              onChange={event => update({slug: event.target.value.toLowerCase().replace(/[^a-z0-9-]/g, '-'), slugTouched: true})}
              placeholder="meu-artigo"
            />
            <span className="mt-1 block text-[11px] text-muted">
              {form.originalSlug ? 'O endereço não pode ser alterado depois de criado para não quebrar links.' : `Link público: /artigos/${form.slug || 'meu-artigo'}/`}
            </span>
          </label>

          <label className="block">
            <span className={labelClass}>Resumo</span>
            <textarea className={`${inputClass} min-h-20`} value={form.summary} onChange={event => update({summary: event.target.value})} />
            <span className="mt-1 block text-[11px] text-muted">Até 320 caracteres. Aparece abaixo do título e na prévia do link.</span>
          </label>

          <label className="block">
            <span className={labelClass}>Conteúdo (Markdown)</span>
            <textarea
              className={`${inputClass} min-h-[420px] font-mono text-[13px] leading-relaxed`}
              value={form.content}
              onChange={event => update({content: event.target.value})}
            />
            <span className="mt-1 block text-[11px] leading-relaxed text-muted">
              Use # para títulos, ## para subtítulos, - para listas, **negrito**, [texto](https://exemplo.com) para links e blocos de código entre crases triplas. HTML não é interpretado.
            </span>
          </label>

          <div className="grid gap-3 sm:grid-cols-2">
            <label className="block">
              <span className={labelClass}>Imagem de capa (opcional)</span>
              <input className={inputClass} value={form.coverImage} onChange={event => update({coverImage: event.target.value})} placeholder="https://... ou /assets/..." />
            </label>
            <label className="block">
              <span className={labelClass}>Data de publicação</span>
              <input className={inputClass} type="date" value={form.publishedAt} onChange={event => update({publishedAt: event.target.value})} />
            </label>
          </div>

          <label className="flex items-start gap-2.5 text-sm text-soft">
            <input className="mt-1 accent-current" type="checkbox" checked={form.draft} onChange={event => update({draft: event.target.checked})} />
            <span>Rascunho (o link público continua respondendo 404 até desmarcar)</span>
          </label>

          <div className="flex flex-wrap items-center gap-2 border-t border-line pt-4">
            <button className={buttonClass} type="submit" disabled={saving}>{saving ? 'Salvando…' : 'Salvar artigo'}</button>
            {form.originalSlug && (
              <button className={ghostButton} type="button" onClick={remove} disabled={saving}>Excluir artigo</button>
            )}
          </div>
        </form>
      </div>
    </div>
  )
}
