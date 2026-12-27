import {NextResponse} from 'next/server'
import {revalidatePath} from 'next/cache'
import {currentAdmin} from '@/lib/auth'
import {createArticle, deleteArticle, listArticles, updateArticle} from '@/lib/content/articles'

export const dynamic = 'force-dynamic'

function errorResponse(error: unknown) {
  const message = error instanceof Error ? error.message : ''
  const known = /obrigat|inválid|endereço|existe|encontrado|conteúdo|resumo|título|publicado|banco/i.test(message)
  return NextResponse.json({error: known ? message : 'Falha ao salvar artigo.'}, {status: 400})
}

export async function GET() {
  if (!(await currentAdmin())) return NextResponse.json({error: 'Não autorizado.'}, {status: 401})
  return NextResponse.json({articles: await listArticles(true)})
}

export async function POST(request: Request) {
  if (!(await currentAdmin())) return NextResponse.json({error: 'Não autorizado.'}, {status: 401})
  try {
    const article = await createArticle(await request.json())
    revalidatePath('/artigos', 'layout')
    return NextResponse.json({article})
  } catch (error) {
    return errorResponse(error)
  }
}

export async function PUT(request: Request) {
  if (!(await currentAdmin())) return NextResponse.json({error: 'Não autorizado.'}, {status: 401})
  try {
    const article = await updateArticle(await request.json())
    revalidatePath('/artigos', 'layout')
    return NextResponse.json({article})
  } catch (error) {
    return errorResponse(error)
  }
}

export async function DELETE(request: Request) {
  if (!(await currentAdmin())) return NextResponse.json({error: 'Não autorizado.'}, {status: 401})
  const slug = new URL(request.url).searchParams.get('slug') ?? ''
  try {
    await deleteArticle(slug)
    revalidatePath('/artigos', 'layout')
    return NextResponse.json({ok: true})
  } catch (error) {
    return errorResponse(error)
  }
}
