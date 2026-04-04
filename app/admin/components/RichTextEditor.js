'use client'

import { useEditor, EditorContent } from '@tiptap/react'
import StarterKit from '@tiptap/starter-kit'
import Image from '@tiptap/extension-image'
import Link from '@tiptap/extension-link'
import Placeholder from '@tiptap/extension-placeholder'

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

function MenuBar({ editor }) {
  if (!editor) return null

  const btnClass = (active) =>
    `px-2 py-1 text-sm rounded ${active ? 'bg-green-700 text-white' : 'bg-gray-100 hover:bg-gray-200 text-gray-700'}`

  const addIconLink = () => {
    const iconType = window.prompt(
      'Select icon type:\n1 = LinkedIn\n2 = Portfolio\n3 = Website\n4 = Email\n5 = None (regular link)\n\nEnter number:'
    )

    const iconMap = {
      '1': 'linkedin',
      '2': 'portfolio',
      '3': 'website',
      '4': 'email',
      '5': ''
    }

    const icon = iconMap[iconType]
    if (icon === undefined) return // Invalid selection

    const url = window.prompt('Enter link URL:')
    if (!url) return

    const className = icon ? `icon-link-${icon}` : ''
    editor.chain().focus().extendMarkRange('link').setLink({
      href: url,
      class: className
    }).run()
  }

  return (
    <div className="flex flex-wrap gap-1 p-2 border-b bg-gray-50">
      <button onClick={() => editor.chain().focus().toggleBold().run()} className={btnClass(editor.isActive('bold'))} type="button">B</button>
      <button onClick={() => editor.chain().focus().toggleItalic().run()} className={btnClass(editor.isActive('italic'))} type="button">I</button>
      <span className="w-px bg-gray-300 mx-1" />
      <button onClick={() => editor.chain().focus().toggleHeading({ level: 2 }).run()} className={btnClass(editor.isActive('heading', { level: 2 }))} type="button">H2</button>
      <button onClick={() => editor.chain().focus().toggleHeading({ level: 3 }).run()} className={btnClass(editor.isActive('heading', { level: 3 }))} type="button">H3</button>
      <span className="w-px bg-gray-300 mx-1" />
      <button onClick={() => editor.chain().focus().toggleBulletList().run()} className={btnClass(editor.isActive('bulletList'))} type="button">List</button>
      <button onClick={() => editor.chain().focus().toggleOrderedList().run()} className={btnClass(editor.isActive('orderedList'))} type="button">1.</button>
      <span className="w-px bg-gray-300 mx-1" />
      <button
        onClick={() => {
          const url = window.prompt('Enter link URL:')
          if (url) editor.chain().focus().extendMarkRange('link').setLink({ href: url }).run()
        }}
        className={btnClass(editor.isActive('link'))}
        type="button"
      >Link</button>
      <button
        onClick={addIconLink}
        className={btnClass(false)}
        type="button"
        title="Add link with icon (LinkedIn, Portfolio, etc.)"
      >Icon Link</button>
      <button
        onClick={() => {
          const url = window.prompt('Enter image URL:')
          if (url) editor.chain().focus().setImage({ src: url }).run()
        }}
        className={btnClass(false)}
        type="button"
      >Image</button>
      <span className="w-px bg-gray-300 mx-1" />
      <button onClick={() => editor.chain().focus().setHorizontalRule().run()} className={btnClass(false)} type="button">---</button>
    </div>
  )
}

export default function RichTextEditor({ content, onChange, placeholder }) {
  const editor = useEditor({
    extensions: [
      StarterKit,
      Image,
      CustomLink.configure({ openOnClick: false }),
      Placeholder.configure({ placeholder: placeholder || 'Start writing...' }),
    ],
    content: content || '',
    immediatelyRender: false,
    onUpdate: ({ editor }) => {
      onChange?.({ json: editor.getJSON(), html: editor.getHTML() })
    },
  })

  return (
    <div className="border rounded-lg overflow-hidden">
      <MenuBar editor={editor} />
      <EditorContent
        editor={editor}
        className="prose max-w-none p-4 min-h-[200px] focus:outline-none [&_.ProseMirror]:outline-none [&_.ProseMirror]:min-h-[180px] [&_.ProseMirror_a]:text-blue-600 [&_.ProseMirror_a]:underline [&_.ProseMirror_a]:font-medium [&_.ProseMirror_a:hover]:text-blue-800 [&_.ProseMirror_a.icon-link-linkedin]:text-[#0077B5] [&_.ProseMirror_a.icon-link-portfolio]:text-green-600 [&_.ProseMirror_a.icon-link-website]:text-green-600 [&_.ProseMirror_a.icon-link-email]:text-green-600"
      />
    </div>
  )
}
