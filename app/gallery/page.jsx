'use client'

import { useEffect } from 'react'

export default function KgnGalleryPage() {
  useEffect(() => {
    const reveals = document.querySelectorAll('.kgn-reveal')
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('kgn-active')
          }
        })
      },
      { threshold: 0.1, rootMargin: '0px 0px -50px 0px' }
    )
    reveals.forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [])

  const galleryItems = [
    {
      src: '/images/kgn/hero_bottling_plant.png',
      alt: 'Water bottling plant packaging line',
      title: 'Bottling Facility',
      desc: 'Modern automated water packaging',
      className: 'kgn-wide'
    },
    {
      src: '/images/kgn/purification_plant.png',
      alt: 'Industrial reverse osmosis water purification plant',
      title: 'Water Purification',
      desc: 'Reverse osmosis purification tubes',
      className: 'kgn-tall'
    },
    {
      src: '/images/kgn/water_cans.png',
      alt: 'Stacks of clean blue 20L water cans',
      title: '20L Cans Inventory',
      desc: 'Sterilized water cans ready for supply',
      className: ''
    },
    {
      src: '/images/kgn/packaged_water.png',
      alt: 'Packaged drinking water bottles stacked',
      title: 'Packaged Mineral Water',
      desc: 'Fresh cases for wholesale dispatch',
      className: ''
    },
    {
      src: '/images/kgn/bottle_stacks.png',
      alt: 'Vast warehouse supply of drinking water bottles',
      title: 'Beverage Warehouse',
      desc: 'Stock distribution floor',
      className: ''
    },
    {
      src: '/images/kgn/delivery_truck.png',
      alt: 'Modern logistics beverage delivery truck',
      title: 'Delivery Fleet',
      desc: 'Clean transport logistics vehicles',
      className: 'kgn-wide'
    },
    {
      src: '/images/kgn/cold_drinks.png',
      alt: 'Condensed cold soft drink bottles',
      title: 'Cold Soft Drinks',
      desc: 'Assorted beverages served fresh',
      className: ''
    },
    {
      src: '/images/kgn/event_water.png',
      alt: 'Elegant outdoor wedding event water setup',
      title: 'Event Water Setup',
      desc: 'Banquet hydration arrangements',
      className: ''
    }
  ]

  return (
    <>
      {/* Page Header Banner */}
      <section className="kgn-page-header">
        <div className="kgn-container">
          <h1 className="kgn-reveal">Visual Gallery</h1>
          <p className="kgn-reveal" style={{ transitionDelay: '0.1s' }}>
            Take a look inside our clean water purification, packaging, and logistics setup.
          </p>
        </div>
      </section>

      {/* Gallery Masonry */}
      <section className="kgn-section">
        <div className="kgn-container">
          <div className="kgn-gallery-grid">
            {galleryItems.map((item, index) => (
              <div 
                key={index} 
                className={`kgn-gallery-item ${item.className} kgn-reveal`}
                style={{ transitionDelay: `${(index % 3) * 0.1}s` }}
              >
                <img 
                  src={item.src} 
                  alt={item.alt} 
                  className="kgn-gallery-img"
                />
                <div className="kgn-gallery-overlay">
                  <div className="kgn-gallery-caption">
                    <h4>{item.title}</h4>
                    <p>{item.desc}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
