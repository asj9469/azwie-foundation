'use client'

import { useState } from 'react'
import MediaModal from '../MediaModal'
import Carousel from '../Carousel'
import { sectionBase, sectionBg, cardBg, sectionContainer, sectionLabel, sectionTitle } from './sectionClasses'

function getImages(item) {
  if (item.images && item.images.length > 0) return item.images
  if (item.image_url) return [{ image_url: item.image_url, alt_text: item.title }]
  return []
}

export default function MediaSection({ section, mediaItems }) {
  const [selectedItem, setSelectedItem] = useState(null)

  return (
    <section className={`${sectionBg(section)} ${sectionBase}`} id={section.section_id}>
      <div className={`${sectionContainer} reveal`}>
        <div className={`${sectionLabel} reveal`}>{section?.label}</div>
        <div className={sectionTitle}>{section?.title}</div>
      </div>
      <div className="grid grid-cols-[repeat(auto-fit,minmax(300px,1fr))] gap-6 max-w-[1100px] mx-auto">
        {(mediaItems || []).map((item, i) => {
          const images = getImages(item)
          return (
            <div
              key={item.id || i}
              className={`${cardBg(section)} border border-[rgba(45,90,61,0.06)] rounded-md overflow-hidden transition-all duration-smooth ease-smooth hover:-translate-y-1 hover:shadow-medium hover:bg-[#FFFDF8] hover:border-gold-pale cursor-pointer reveal`}
              onClick={() => setSelectedItem(item)}
              onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); setSelectedItem(item) } }}
              role="button"
              tabIndex={0}
            >
              <div className="w-full aspect-video bg-gradient-to-br from-green-mist to-cream-dark flex items-center justify-center text-text-muted font-display italic border-b-2 border-dashed border-green-pale [&_.carousel-container]:rounded-none">
                {images.length > 1 ? (
                  <Carousel
                    slides={images.map((img) => ({
                      image: img.image_url,
                      alt: img.alt_text || item.title,
                    }))}
                    autoPlay={true}
                    interval={3000}
                  />
                ) : images.length === 1 ? (
                  <img src={images[0].image_url} alt={images[0].alt_text || item.title} className="w-full h-full object-cover" />
                ) : (
                  <span>Media Photo</span>
                )}
              </div>
              <div className="p-5">
                <h4 className="font-display text-[1.15rem] text-green-deep mb-1.5">{item.title}</h4>
                <p className="text-[0.88rem] text-text-secondary leading-relaxed">{item.description}</p>
                <div className="text-[0.78rem] text-gold font-medium mt-3 tracking-[0.05em]">{item.date}</div>
              </div>
            </div>
          )
        })}
      </div>

      {selectedItem && (
        <MediaModal item={selectedItem} onClose={() => setSelectedItem(null)} />
      )}
    </section>
  )
}
