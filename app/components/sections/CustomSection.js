import { generateHTML } from '@tiptap/html'
import StarterKit from '@tiptap/starter-kit'
import Image from '@tiptap/extension-image'
import Link from '@tiptap/extension-link'
import { sectionBase, sectionBgCream, sectionContainer, sectionLabel, sectionTitle, sectionDesc, academicContent } from './sectionClasses'
import { LinkedInIcon, PortfolioIcon, WebsiteIcon, EmailIcon } from '../icons/SocialIcons'

// Custom Link extension that supports class attribute
const CustomLink = Link.extend({
  addAttributes() {
    return {
      ...this.parent?.(),
      class: {
        default: null,
        parseHTML: element => element.getAttribute('class'),
        renderHTML: attributes => {
          if (!attributes.class) {
            return {}
          }
          return {
            class: attributes.class,
          }
        },
      },
    }
  },
})

const extensions = [StarterKit, Image, CustomLink]

function renderIconLinks(html) {
  // Parse HTML and inject icon SVGs for icon-link-* classes
  if (!html) return ''

  // Map icon types to SVG strings
  const iconSvgs = {
    linkedin: '<svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="currentColor" class="inline-block ml-1.5"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>',
    portfolio: '<svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="inline-block ml-1.5"><rect x="2" y="7" width="20" height="14" rx="2" ry="2"></rect><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"></path></svg>',
    website: '<svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="inline-block ml-1.5"><circle cx="12" cy="12" r="10"></circle><line x1="2" y1="12" x2="22" y2="12"></line><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"></path></svg>',
    email: '<svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="inline-block ml-1.5"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path><polyline points="22,6 12,13 2,6"></polyline></svg>'
  }

  let processedHtml = html

  // Process each icon type
  Object.entries(iconSvgs).forEach(([iconType, svg]) => {
    const className = `icon-link-${iconType}`

    // Find all links with this class and inject the icon
    // Match patterns like: <a href="..." class="icon-link-linkedin">Text</a>
    // or: <a class="icon-link-linkedin" href="...">Text</a>
    const regex = new RegExp(`(<a[^>]*class="[^"]*${className}[^"]*"[^>]*>)(.*?)(</a>)`, 'gi')

    processedHtml = processedHtml.replace(regex, (match, opening, content, closing) => {
      // Add icon-link wrapper class to the opening tag
      const modifiedOpening = opening.replace(/class="([^"]*)"/, `class="$1 inline-flex items-center"`)

      // If content is empty or whitespace, just add icon; otherwise add after content
      const iconHtml = content.trim() ? content + svg : svg

      return modifiedOpening + iconHtml + closing
    })
  })

  return processedHtml
}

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

  // Process icon links
  const processedHtml = renderIconLinks(html)

  return (
    <section className={`${sectionBgCream} ${sectionBase}`} id={section.section_id}>
      <div className={`${sectionContainer} reveal`}>
        {section.label && <div className={sectionLabel}>{section.label}</div>}
        <div className={sectionTitle}>{section.title}</div>
        {section.subtitle && <p className={sectionDesc}>{section.subtitle}</p>}
      </div>
      {processedHtml && (
        <div className={academicContent}>
          <div className="reveal [&_p]:text-text-secondary [&_p]:leading-[1.8] [&_p]:mb-4 [&_h2]:font-display [&_h2]:text-green-deep [&_h2]:text-2xl [&_h2]:mb-4 [&_h3]:font-display [&_h3]:text-green-deep [&_h3]:text-xl [&_h3]:mb-3 [&_a]:text-green-mid [&_a]:underline [&_a.icon-link-linkedin]:text-[#0077B5] [&_a.icon-link-portfolio]:text-green-deep [&_a.icon-link-website]:text-green-deep [&_a.icon-link-email]:text-green-deep [&_a]:transition-colors [&_a:hover]:text-green-deep [&_a.icon-link-linkedin:hover]:text-[#005885] [&_img]:rounded-md [&_img]:my-4 [&_ul]:list-disc [&_ul]:pl-6 [&_ol]:list-decimal [&_ol]:pl-6" dangerouslySetInnerHTML={{ __html: processedHtml }} />
        </div>
      )}
    </section>
  )
}
