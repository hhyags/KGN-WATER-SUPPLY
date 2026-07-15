'use client'

import { useEffect, useState } from 'react'
import {
  Award,
  ShieldCheck,
  Clock,
  HeartHandshake,
  User,
  Phone,
  Mail
} from 'lucide-react'

export default function KgnAboutPage() {
  const [copied, setCopied] = useState(false)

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

  const handleEmailClick = (e) => {
    e.preventDefault()
    navigator.clipboard.writeText('khaja786143@gmail.com')
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
    window.location.href = 'mailto:khaja786143@gmail.com'
  }

  return (
    <>
      {/* Page Header Banner */}
      <section className="kgn-page-header">
        <div className="kgn-container">
          <h1 className="kgn-reveal">About Us</h1>
          <p className="kgn-reveal" style={{ transitionDelay: '0.1s' }}>
            Pure Water. Reliable Supply. Trusted Service since inception.
          </p>
        </div>
      </section>

      {/* Main Info */}
      <section className="kgn-section">
        <div className="kgn-container">
          <div className="kgn-about-grid">
            <div className="kgn-about-img-wrap kgn-reveal">
              <img 
                src="/images/kgn/purification_plant.png" 
                alt="KGN Suppliers purification plant" 
                className="kgn-about-img"
              />
              <div className="kgn-about-badge">
                <div className="kgn-about-badge-icon">
                  <Award size={24} />
                </div>
                <div className="kgn-about-badge-text">
                  <strong>100% Pure</strong>
                  <span>Quality Guaranteed</span>
                </div>
              </div>
            </div>

            <div className="kgn-about-content kgn-reveal" style={{ transitionDelay: '0.2s' }}>
              <span className="kgn-section-subtitle">Our Background</span>
              <h2 className="kgn-section-title" style={{ display: 'block', textAlign: 'left', paddingBottom: '16px', margin: '0 0 20px 0' }}>
                Dedicated Water & Beverage Suppliers
              </h2>
              <p className="kgn-about-p">
                KGN Suppliers is a trusted supplier of packaged drinking water, water cans, and beverages. We provide reliable delivery services for marriages, events, wholesale suppliers, kirana stores, hotels, restaurants, offices, institutions, and commercial customers.
              </p>
              <p className="kgn-about-p">
                We believe that clean drinking water is a fundamental necessity. That is why our products undergo rigorous filtration and bottling processes to meet the highest safety standards before reaching your hands.
              </p>

              <div className="kgn-about-stats">
                <div className="kgn-about-stat-card">
                  <div className="kgn-about-stat-number">99.9%</div>
                  <div className="kgn-about-stat-label">Purity Level</div>
                </div>
                <div className="kgn-about-stat-card">
                  <div className="kgn-about-stat-number">24/7</div>
                  <div className="kgn-about-stat-label">Support</div>
                </div>
                <div className="kgn-about-stat-card">
                  <div className="kgn-about-stat-number">100%</div>
                  <div className="kgn-about-stat-label">Delivery Rate</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Core Values Section */}
      <section className="kgn-section kgn-bg-light">
        <div className="kgn-container">
          <div className="kgn-section-title-wrap kgn-reveal">
            <span className="kgn-section-subtitle">Our Principles</span>
            <h2 className="kgn-section-title">Core Values</h2>
          </div>

          <div className="kgn-services-grid" style={{ gridTemplateColumns: 'repeat(3, 1fr)' }}>
            {/* Value 1 */}
            <div className="kgn-service-card kgn-reveal" style={{ alignItems: 'center', textAlign: 'center' }}>
              <div className="kgn-service-icon" style={{ margin: '0 auto 24px' }}>
                <ShieldCheck size={28} />
              </div>
              <h3 className="kgn-service-title">Quality First</h3>
              <p className="kgn-service-desc">
                We distribute water that meets the highest standards of hygiene and health. Every bottle is securely sealed and sterilized.
              </p>
            </div>

            {/* Value 2 */}
            <div className="kgn-service-card kgn-reveal" style={{ alignItems: 'center', textAlign: 'center', transitionDelay: '0.1s' }}>
              <div className="kgn-service-icon" style={{ margin: '0 auto 24px' }}>
                <Clock size={28} />
              </div>
              <h3 className="kgn-service-title">Punctual Logistics</h3>
              <p className="kgn-service-desc">
                We understand that timing is critical, especially for weddings and events. Our trucks deliver according to your precise schedules.
              </p>
            </div>

            {/* Value 3 */}
            <div className="kgn-service-card kgn-reveal" style={{ alignItems: 'center', textAlign: 'center', transitionDelay: '0.2s' }}>
              <div className="kgn-service-icon" style={{ margin: '0 auto 24px' }}>
                <HeartHandshake size={28} />
              </div>
              <h3 className="kgn-service-title">Honest Relations</h3>
              <p className="kgn-service-desc">
                We offer absolute transparency in pricing, bulk order adjustments, and direct access to owner coordination.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Owner Profile Section */}
      <section className="kgn-section">
        <div className="kgn-container" style={{ maxWidth: '800px' }}>
          <div className="kgn-section-title-wrap kgn-reveal">
            <span className="kgn-section-subtitle">Leadership</span>
            <h2 className="kgn-section-title">Meet The Owner</h2>
          </div>

          <div className="kgn-testimonial-card kgn-reveal" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center', padding: '50px' }}>
            <div style={{ width: '80px', height: '80px', borderRadius: '50%', backgroundColor: 'var(--accent-blue-light)', color: 'var(--primary-color)', display: 'grid', placeItems: 'center', marginBottom: '20px' }}>
              <User size={40} />
            </div>
            <h3 style={{ fontSize: '24px', fontWeight: '800', marginBottom: '8px' }}>Khaja Baba</h3>
            <p className="kgn-section-subtitle" style={{ fontSize: '12px', marginBottom: '20px' }}>Owner & Managing Director</p>
            
            <p className="kgn-about-p" style={{ fontSize: '15px', color: 'var(--text-secondary)', maxWidth: '600px', marginBottom: '30px' }}>
              "Since founding KGN Suppliers, my vision has been simple: provide local families, businesses, and weddings with clean, high-quality drinking water on time. I personally oversee order logistics to ensure our clients receive prompt service at the most reasonable wholesale prices."
            </p>

            <div style={{ display: 'flex', gap: '16px', flexWrap: 'wrap', justifyContent: 'center' }}>
              <a href="tel:9676258668" className="kgn-btn kgn-btn-primary">
                <Phone size={14} /> Call Owner
              </a>
              <a 
                href="mailto:khaja786143@gmail.com" 
                onClick={handleEmailClick}
                className="kgn-btn kgn-btn-white"
              >
                <Mail size={14} /> {copied ? 'Email Copied!' : 'Email Owner'}
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}

