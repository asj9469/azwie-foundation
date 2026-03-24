import { generateHTML } from '@tiptap/html'
import StarterKit from '@tiptap/starter-kit'
import Image from '@tiptap/extension-image'
import Link from '@tiptap/extension-link'

const extensions = [StarterKit, Image, Link]

export default function CustomSection({ section }) {
  const content = section.static_content

  let html = ''
  if (content?.tiptap) {
    try {
      html = generateHTML(content.tiptap, extensions)
    } catch {
      html = content.html || ''
    }
  } else if (content?.html) {
    html = content.html
  }

  return (
    <section className="academic" id={section.slug}>
      <div className="section-container reveal">
        {section.label && <div className="section-label">{section.label}</div>}
        <div className="section-title">{section.title}</div>
        {section.subtitle && <p className="section-desc">{section.subtitle}</p>}
      </div>
      {html && (
        <div className="academic-content">
          <div className="reveal" dangerouslySetInnerHTML={{ __html: html }} />
        </div>
      )}
    </section>
  )
}
