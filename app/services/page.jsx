'use client'

import { useEffect, useState } from 'react'
import {
  Droplet,
  Truck,
  Sparkles,
  ShoppingBag,
  Building,
  Calendar,
  ChevronDown,
  ChevronUp
} from 'lucide-react'

export default function KgnServicesPage() {
  const [openFaq, setOpenFaq] = useState(null)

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

  const toggleFaq = (index) => {
    if (openFaq === index) {
      setOpenFaq(null)
    } else {
      setOpenFaq(index)
    }
  }

  const faqs = [
    {
      q: 'What size options are available for packaged water bottles?',
      a: 'We supply packaged drinking water bottles in multiple convenient sizes: 250ml (ideal for events), 500ml, 1L, and 2L formats depending on your retail or wholesale needs.'
    },
    {
      q: 'How far in advance should I book water supply for marriages and large functions?',
      a: 'For large weddings and receptions, we recommend placing your bulk orders at least 3 to 5 days before the event. This guarantees inventory allocation and schedules a dedicated delivery vehicle.'
    },
    {
      q: 'Do you offer regular contract supplies for offices and commercial establishments?',
      a: 'Yes, we provide routine delivery plans (daily, weekly, or bi-weekly) for corporate offices, hotels, restaurants, and other business establishments. We supply both 20L water cans and bottled cases.'
    },
    {
      q: 'What brand beverage and soft drinks do you distribute?',
      a: 'We distribute major leading brands of carbonated soft drinks, fruit juices, and cold beverages in crates, bottles, and cans at competitive wholesale distributor prices.'
    },
    {
      q: 'Are your products certified for quality and safety?',
      a: 'Absolutely. We only distribute water from certified mineral bottling plants that undergo rigorous filtration, reverse osmosis, and chemical testing to ensure absolute purity and safety.'
    }
  ]

  return (
    <>
      {/* Page Header Banner */}
      <section className="kgn-page-header">
        <div className="kgn-container">
          <h1 className="kgn-reveal">Our Services</h1>
          <p className="kgn-reveal" style={{ transitionDelay: '0.1s' }}>
            Comprehensive drinking water and beverage supply logistics.
          </p>
        </div>
      </section>

      {/* Services Grid */}
      <section className="kgn-section">
        <div className="kgn-container">
          <div className="kgn-services-grid">
            {/* Service 1 */}
            <div className="kgn-service-card kgn-reveal">
              <div className="kgn-service-icon">
                <Droplet size={28} />
              </div>
              <h3 className="kgn-service-title">Drinking Water Bottles</h3>
              <p className="kgn-service-desc">
                Supply of packaged drinking water bottles in multiple sizes. Ideal for retail stores, functions, daily usage, and commercial food businesses.
              </p>
            </div>

            {/* Service 2 */}
            <div className="kgn-service-card kgn-reveal" style={{ transitionDelay: '0.1s' }}>
              <div className="kgn-service-icon">
                <Sparkles size={28} />
              </div>
              <h3 className="kgn-service-title">Water Cans</h3>
              <p className="kgn-service-desc">
                Clean and sanitized 20L water cans for homes, offices, schools, and commercial locations. Regularly supplied with swap options.
              </p>
            </div>

            {/* Service 3 */}
            <div className="kgn-service-card kgn-reveal" style={{ transitionDelay: '0.2s' }}>
              <div className="kgn-service-icon">
                <ShoppingBag size={28} />
              </div>
              <h3 className="kgn-service-title">Soft Drinks</h3>
              <p className="kgn-service-desc">
                Bulk distribution of soft drinks, sodas, and chilled beverages from all popular brands, packed in cans and pet bottles.
              </p>
            </div>

            {/* Service 4 */}
            <div className="kgn-service-card kgn-reveal">
              <div className="kgn-service-icon">
                <Calendar size={28} />
              </div>
              <h3 className="kgn-service-title">Marriage Supply</h3>
              <p className="kgn-service-desc">
                Full-service water bottle supply management for marriages, engagements, and receptions. Prompt delivery directly to banquet halls.
              </p>
            </div>

            {/* Service 5 */}
            <div className="kgn-service-card kgn-reveal" style={{ transitionDelay: '0.1s' }}>
              <div className="kgn-service-icon">
                <Truck size={28} />
              </div>
              <h3 className="kgn-service-title">Event Supply</h3>
              <p className="kgn-service-desc">
                Timely beverage and water shipments for large gatherings, corporate conferences, political functions, religious events, and festivals.
              </p>
            </div>

            {/* Service 6 */}
            <div className="kgn-service-card kgn-reveal" style={{ transitionDelay: '0.2s' }}>
              <div className="kgn-service-icon">
                <Building size={28} />
              </div>
              <h3 className="kgn-service-title">Wholesale Supply</h3>
              <p className="kgn-service-desc">
                Affordable wholesale distribution of beverage crates and bottled water packs for local kirana shops, supermarkets, and distributors.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Accordion Section */}
      <section className="kgn-section kgn-bg-light">
        <div className="kgn-container" style={{ maxWidth: '800px' }}>
          <div className="kgn-section-title-wrap kgn-reveal">
            <span className="kgn-section-subtitle">FAQ</span>
            <h2 className="kgn-section-title">Common Questions</h2>
          </div>

          <div className="kgn-faq-list">
            {faqs.map((faq, index) => (
              <div 
                key={index} 
                className="kgn-faq-item kgn-reveal" 
                style={{ transitionDelay: `${index * 0.05}s` }}
              >
                <button 
                  className={`kgn-faq-question ${openFaq === index ? 'active' : ''}`}
                  onClick={() => toggleFaq(index)}
                  aria-expanded={openFaq === index}
                >
                  <span>{faq.q}</span>
                  {openFaq === index ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
                </button>
                <div className={`kgn-faq-answer ${openFaq === index ? 'open' : ''}`}>
                  <p>{faq.a}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
