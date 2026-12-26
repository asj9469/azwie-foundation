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

// StarterKit v3 bundles its own Link; disable it so CustomLink is the only one
const extensions = [StarterKit.configure({ link: false }), Image, CustomLink]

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

const stripTags = (s) => s.replace(/<[^>]*>/g, '').replace(/&nbsp;/g, ' ').trim()

/**
 * Find where each person's entry starts. Prefers the top-most heading level;
 * falls back to paragraphs that contain only bold text (e.g. <p><strong>Jane Doe</strong></p>).
 */
function findNameMarkers(html) {
  const levels = [...html.matchAll(/<h([1-6])[\s>]/gi)].map((m) => Number(m[1]))
  if (levels.length > 0) {
    const level = Math.min(...levels)
    const re = new RegExp(`<h${level}[^>]*>([\\s\\S]*?)</h${level}>`, 'gi')
    return [...html.matchAll(re)]
  }
  const boldParaRe = /<p[^>]*>\s*<(strong|b)>([\s\S]*?)<\/\1>\s*<\/p>/gi
  return [...html.matchAll(boldParaRe)].map((m) => Object.assign([m[0], m[2]], { index: m.index }))
}

/**
 * Pull a short role line (e.g. "Executive Director") off the top of a card body:
 * the first block, if it is a heading or a short paragraph without links.
 */
function extractRole(body) {
  const m = body.match(/^\s*<(h[1-6]|p)[^>]*>([\s\S]*?)<\/\1>/i)
  if (!m) return { role: '', body }
  const text = stripTags(m[2])
  const isHeading = m[1].toLowerCase() !== 'p'
  if (!text || /<a\s/i.test(m[2]) || (!isHeading && text.length > 80)) return { role: '', body }
  return { role: m[2], body: body.slice(m[0].length) }
}

/**
 * Split rich-text HTML into one card per person.
 * Returns { intro, cards: [{ title, role, body }] }, or null when no names are found.
 */
function splitIntoCards(html) {
  if (!html) return null
  // Drop blank spacer lines (empty headings / empty bold paragraphs) so they don't become empty cards
  html = html
    .replace(/<h([1-6])[^>]*>(?:\s|&nbsp;|<br\s*\/?>|<\/?(?:strong|b|em|i)>)*<\/h\1>/gi, '')
    .replace(/<p[^>]*>\s*<(strong|b)>(?:\s|&nbsp;|<br\s*\/?>)*<\/\1>\s*<\/p>/gi, '')
  const matches = findNameMarkers(html).filter((m) => stripTags(m[1]))
  if (matches.length === 0) return null

  const intro = html.slice(0, matches[0].index)
  const cards = matches.map((m, i) => {
    const start = m.index + m[0].length
    const end = i + 1 < matches.length ? matches[i + 1].index : html.length
    const rawBody = html.slice(start, end)
    // "Name - Role" in the name line: show the role on its own line under the name
    const dash = m[1].match(/^([\s\S]*?)\s+[-–—]\s+([\s\S]+)$/)
    if (dash && stripTags(dash[1])) return { title: dash[1], role: dash[2], body: rawBody }
    const { role, body } = extractRole(rawBody)
    return { title: m[1], role, body }
  })
  return { intro, cards }
}

const richTextClasses = '[&_p]:text-text-secondary [&_p]:leading-[1.8] [&_p]:mb-4 [&_h2]:font-display [&_h2]:text-green-deep [&_h2]:text-2xl [&_h2]:mb-4 [&_h3]:font-display [&_h3]:text-green-deep [&_h3]:text-xl [&_h3]:mb-3 [&_a]:text-[#5B9BD5] [&_a]:underline [&_a.icon-link-linkedin]:text-[#0077B5] [&_a.icon-link-portfolio]:text-green-deep [&_a.icon-link-website]:text-green-deep [&_a.icon-link-email]:text-green-deep [&_a]:transition-colors [&_a:hover]:text-[#3D7AB8] [&_a.icon-link-linkedin:hover]:text-[#005885] [&_img]:rounded-md [&_img]:my-4 [&_ul]:list-disc [&_ul]:pl-6 [&_ol]:list-decimal [&_ol]:pl-6'

function CollapsibleCards({ intro, cards }) {
  return (
    <div className={`reveal ${richTextClasses}`}>
      {intro && intro.trim() && <div dangerouslySetInnerHTML={{ __html: intro }} />}
      <div className="flex flex-col gap-4">
        {cards.map((card, i) => (
          <details
            key={i}
            className="group bg-white border border-green-deep/15 rounded-sm shadow-sm transition-shadow duration-smooth ease-smooth hover:shadow-md open:shadow-md"
          >
            <summary className="flex items-center justify-between gap-4 px-6 py-5 cursor-pointer list-none [&::-webkit-details-marker]:hidden">
              <span className="flex flex-col gap-1 min-w-0">
                <span
                  className="font-display text-green-deep text-xl leading-snug [&_a]:no-underline [&_strong]:font-normal"
                  dangerouslySetInnerHTML={{ __html: card.title }}
                />
                {card.role && (
                  <span
                    className="text-[0.85rem] font-semibold tracking-[0.08em] uppercase text-gold [&_strong]:font-semibold [&_em]:not-italic"
                    dangerouslySetInnerHTML={{ __html: card.role }}
                  />
                )}
              </span>
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="shrink-0 text-green-mid transition-transform duration-smooth ease-smooth group-open:rotate-180"
                aria-hidden="true"
              >
                <polyline points="6 9 12 15 18 9" />
              </svg>
            </summary>
            <div
              className="px-6 pb-5 border-t border-green-deep/10 pt-4 [&_hr]:hidden [&>*:last-child]:mb-0"
              dangerouslySetInnerHTML={{ __html: card.body }}
            />
          </details>
        ))}
      </div>
    </div>
  )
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
  // Team sections always show each person as a collapsible card
  const isTeamSection = /\bteam\b/i.test(section.title || '')
  const cardLayout = isTeamSection ? splitIntoCards(processedHtml) : null

  return (
    <section className={`${sectionBgCream} ${sectionBase}`} id={section.section_id}>
      <div className={`${sectionContainer} reveal`}>
        {section.label && <div className={sectionLabel}>{section.label}</div>}
        <div className={sectionTitle}>{section.title}</div>
        {section.subtitle && <p className={sectionDesc}>{section.subtitle}</p>}
      </div>
      {processedHtml && (
        <div className={academicContent}>
          {cardLayout ? (
            <CollapsibleCards intro={cardLayout.intro} cards={cardLayout.cards} />
          ) : (
            <div className={`reveal ${richTextClasses}`} dangerouslySetInnerHTML={{ __html: processedHtml }} />
          )}
        </div>
      )}
    </section>
  )
}
