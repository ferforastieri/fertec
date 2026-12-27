import type {ReactNode} from 'react'

const SAFE_URL = /^(https?:\/\/|mailto:|\/|#)/i

function renderInline(text: string, keyPrefix: string): ReactNode[] {
  const nodes: ReactNode[] = []
  const pattern = /(\*\*[^*]+\*\*|`[^`]+`|\*[^*\n]+\*|\[[^\]]+\]\([^)\s]+\))/g
  let lastIndex = 0
  let match: RegExpExecArray | null
  let index = 0
  while ((match = pattern.exec(text))) {
    if (match.index > lastIndex) nodes.push(text.slice(lastIndex, match.index))
    const token = match[0]
    const key = `${keyPrefix}-${index++}`
    if (token.startsWith('**')) {
      nodes.push(<strong key={key}>{renderInline(token.slice(2, -2), key)}</strong>)
    } else if (token.startsWith('`')) {
      nodes.push(<code key={key}>{token.slice(1, -1)}</code>)
    } else if (token.startsWith('*')) {
      nodes.push(<em key={key}>{renderInline(token.slice(1, -1), key)}</em>)
    } else {
      const link = /^\[([^\]]+)\]\(([^)\s]+)\)$/.exec(token)
      if (link) {
        const [, label, url] = link
        if (SAFE_URL.test(url)) {
          const external = /^https?:\/\//i.test(url)
          nodes.push(
            <a key={key} href={url} {...(external ? {target: '_blank', rel: 'noreferrer noopener'} : {})}>
              {renderInline(label, key)}
            </a>,
          )
        } else {
          nodes.push(label)
        }
      } else {
        nodes.push(token)
      }
    }
    lastIndex = pattern.lastIndex
  }
  if (lastIndex < text.length) nodes.push(text.slice(lastIndex))
  return nodes
}

const BLOCK_START = /^(#{1,6}\s|```|>\s?|[-*]\s+|\d+\.\s+|---+\s*$)/

export function renderMarkdown(markdown: string): ReactNode[] {
  const lines = markdown.replace(/\r\n?/g, '\n').split('\n')
  const blocks: ReactNode[] = []
  let index = 0
  let key = 0

  while (index < lines.length) {
    const line = lines[index]
    if (!line.trim()) {
      index++
      continue
    }

    if (line.startsWith('```')) {
      const lang = line.slice(3).trim()
      const code: string[] = []
      index++
      while (index < lines.length && !lines[index].startsWith('```')) code.push(lines[index++])
      index++
      blocks.push(
        <pre key={key++} data-lang={lang || undefined}>
          <code>{code.join('\n')}</code>
        </pre>,
      )
      continue
    }

    const heading = /^(#{1,6})\s+(.*)$/.exec(line)
    if (heading) {
      const level = heading[1].length
      const content = renderInline(heading[2].trim(), `h${key}`)
      const blockKey = key++
      if (level <= 2) blocks.push(<h2 key={blockKey}>{content}</h2>)
      else if (level === 3) blocks.push(<h3 key={blockKey}>{content}</h3>)
      else blocks.push(<h4 key={blockKey}>{content}</h4>)
      index++
      continue
    }

    if (/^---+\s*$/.test(line)) {
      blocks.push(<hr key={key++} />)
      index++
      continue
    }

    if (/^>\s?/.test(line)) {
      const quote: string[] = []
      while (index < lines.length && /^>\s?/.test(lines[index])) quote.push(lines[index++].replace(/^>\s?/, ''))
      blocks.push(<blockquote key={key++}>{renderInline(quote.join(' '), `q${key}`)}</blockquote>)
      continue
    }

    if (/^[-*]\s+/.test(line)) {
      const items: string[] = []
      while (index < lines.length && /^[-*]\s+/.test(lines[index])) items.push(lines[index++].replace(/^[-*]\s+/, ''))
      const blockKey = key++
      blocks.push(
        <ul key={blockKey}>
          {items.map((item, itemIndex) => <li key={itemIndex}>{renderInline(item, `ul${blockKey}-${itemIndex}`)}</li>)}
        </ul>,
      )
      continue
    }

    if (/^\d+\.\s+/.test(line)) {
      const items: string[] = []
      while (index < lines.length && /^\d+\.\s+/.test(lines[index])) items.push(lines[index++].replace(/^\d+\.\s+/, ''))
      const blockKey = key++
      blocks.push(
        <ol key={blockKey}>
          {items.map((item, itemIndex) => <li key={itemIndex}>{renderInline(item, `ol${blockKey}-${itemIndex}`)}</li>)}
        </ol>,
      )
      continue
    }

    const paragraph: string[] = [line.trim()]
    index++
    while (index < lines.length && lines[index].trim() && !BLOCK_START.test(lines[index])) {
      paragraph.push(lines[index].trim())
      index++
    }
    const blockKey = key++
    blocks.push(<p key={blockKey}>{renderInline(paragraph.join(' '), `p${blockKey}`)}</p>)
  }

  return blocks
}
