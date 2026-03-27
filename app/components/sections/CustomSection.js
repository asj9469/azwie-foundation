import { generateHTML } from '@tiptap/html'
import StarterKit from '@tiptap/starter-kit'
import Image from '@tiptap/extension-image'
import Link from '@tiptap/extension-link'
import { sectionBase, sectionBgCream, sectionContainer, sectionLabel, sectionTitle, sectionDesc, academicContent } from './sectionClasses'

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
    <section className={`${sectionBgCream} ${sectionBase}`} id={section.section_id}>
      <div className={`${sectionContainer} reveal`}>
        {section.label && <div className={sectionLabel}>{section.label}</div>}
        <div className={sectionTitle}>{section.title}</div>
        {section.subtitle && <p className={sectionDesc}>{section.subtitle}</p>}
      </div>
      {html && (
        <div className={academicContent}>
          <div className="reveal [&_p]:text-text-secondary [&_p]:leading-[1.8] [&_p]:mb-4 [&_h2]:font-display [&_h2]:text-green-deep [&_h2]:text-2xl [&_h2]:mb-4 [&_h3]:font-display [&_h3]:text-green-deep [&_h3]:text-xl [&_h3]:mb-3 [&_a]:text-green-mid [&_a]:underline [&_img]:rounded-md [&_img]:my-4 [&_ul]:list-disc [&_ul]:pl-6 [&_ol]:list-decimal [&_ol]:pl-6" dangerouslySetInnerHTML={{ __html: html }} />
        </div>
      )}
    </section>
  )
}
