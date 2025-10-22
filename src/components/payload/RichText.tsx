import React from 'react'

interface RichTextContent {
  root: {
    type: string
    children: {
      type: string
      version: number
      [k: string]: unknown
    }[]
    direction: ('ltr' | 'rtl') | null
    format: 'left' | 'start' | 'center' | 'right' | 'end' | 'justify' | ''
    indent: number
    version: number
  }
  [k: string]: unknown
}

interface RichTextProps {
  content?: RichTextContent | null
  className?: string
}

export function RichText({ content, className = '' }: RichTextProps) {
  if (!content?.root?.children) {
    return null
  }

  const renderNode = (node: any, index: number): React.ReactNode => {
    if (!node) return null

    switch (node.type) {
      case 'paragraph':
        return (
          <p key={index} className="mb-2">
            {node.children?.map((child: any, i: number) => renderNode(child, i))}
          </p>
        )

      case 'heading':
        const headingLevel = node.tag || 2
        const headingClassName = 'font-semibold mb-2'
        const headingContent = node.children?.map((child: any, i: number) => renderNode(child, i))

        switch (headingLevel) {
          case 1:
            return (
              <h1 key={index} className={headingClassName}>
                {headingContent}
              </h1>
            )
          case 2:
            return (
              <h2 key={index} className={headingClassName}>
                {headingContent}
              </h2>
            )
          case 3:
            return (
              <h3 key={index} className={headingClassName}>
                {headingContent}
              </h3>
            )
          case 4:
            return (
              <h4 key={index} className={headingClassName}>
                {headingContent}
              </h4>
            )
          case 5:
            return (
              <h5 key={index} className={headingClassName}>
                {headingContent}
              </h5>
            )
          case 6:
            return (
              <h6 key={index} className={headingClassName}>
                {headingContent}
              </h6>
            )
          default:
            return (
              <h2 key={index} className={headingClassName}>
                {headingContent}
              </h2>
            )
        }

      case 'text':
        let textContent: React.ReactNode = node.text || ''

        if (node.format) {
          if (node.format & 1) {
            textContent = <strong>{textContent}</strong>
          }
          if (node.format & 2) {
            textContent = <em>{textContent}</em>
          }
          if (node.format & 8) {
            textContent = <u>{textContent}</u>
          }
          if (node.format & 16) {
            textContent = <code className="bg-muted px-1 rounded">{textContent}</code>
          }
        }

        return <React.Fragment key={index}>{textContent}</React.Fragment>

      case 'list':
        const ListTag = node.listType === 'number' ? 'ol' : 'ul'
        return (
          <ListTag key={index} className="list-disc ml-6 mb-2">
            {node.children?.map((child: any, i: number) => renderNode(child, i))}
          </ListTag>
        )

      case 'listitem':
        return (
          <li key={index}>{node.children?.map((child: any, i: number) => renderNode(child, i))}</li>
        )

      case 'link':
        return (
          <a
            key={index}
            href={node.url}
            target={node.newTab ? '_blank' : undefined}
            rel={node.newTab ? 'noopener noreferrer' : undefined}
            className="text-primary underline hover:text-primary/80"
          >
            {node.children?.map((child: any, i: number) => renderNode(child, i))}
          </a>
        )

      default:
        if (node.children) {
          return (
            <React.Fragment key={index}>
              {node.children.map((child: any, i: number) => renderNode(child, i))}
            </React.Fragment>
          )
        }
        return null
    }
  }

  return (
    <div className={className}>
      {content.root.children.map((node, index) => renderNode(node, index))}
    </div>
  )
}
