'use client'

import { useState } from 'react'
import MediaModal from '../MediaModal'
import Carousel from '../Carousel'

function getImages(item) {
  if (item.images && item.images.length > 0) return item.images
  if (item.image_url) return [{ image_url: item.image_url, alt_text: item.title }]
  return []
}

export default function MediaSection({ section, mediaItems }) {
  const [selectedItem, setSelectedItem] = useState(null)

  return (
    <section className="media" id="media">
      <div className="section-container reveal">
        <div className="section-label reveal">{section?.label}</div>
        <div className="section-title">{section?.title || 'In the Spotlight'}</div>
      </div>
      <div className="media-grid">
        {(mediaItems || []).map((item, i) => {
          const images = getImages(item)
          return (
            <div
              key={item.id || i}
              className="media-card reveal"
              onClick={() => setSelectedItem(item)}
              onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); setSelectedItem(item) } }}
              role="button"
              tabIndex={0}
              style={{ cursor: 'pointer' }}
            >
              <div className="media-card-image">
                {images.length > 1 ? (
                  <Carousel
                    slides={images.map((img) => ({
                      image: img.image_url,
                      alt: img.alt_text || item.title,
                    }))}
                    autoPlay={true}
                    interval={4000}
                  />
                ) : images.length === 1 ? (
                  <img src={images[0].image_url} alt={images[0].alt_text || item.title} />
                ) : (
                  <span>Media Photo</span>
                )}
              </div>
              <div className="media-card-body">
                <h4>{item.title}</h4>
                <p>{item.description}</p>
                <div className="media-date">{item.date}</div>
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
