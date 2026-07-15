'use client'

import { useEffect, useState } from 'react'
import {
  User,
  Phone,
  Mail,
  MessageSquare
} from 'lucide-react'

export default function KgnContactPage() {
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
          <h1 className="kgn-reveal">Contact Us</h1>
          <p className="kgn-reveal" style={{ transitionDelay: '0.1s' }}>
            Book bulk order supplies, schedule deliveries, or request wholesale price quotes.
          </p>
        </div>
      </section>

      {/* Contact Section */}
      <section className="kgn-section">
        <div className="kgn-container">
          <div 
            className="kgn-contact-wrapper kgn-reveal" 
            style={{ 
              background: 'white', 
              backdropFilter: 'none', 
              border: '1px solid var(--border-color)',
              gridTemplateColumns: '1fr',
              maxWidth: '640px',
              margin: '0 auto'
            }}
          >
            
            {/* Centered Info Side */}
            <div className="kgn-contact-info-side" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center' }}>
              <span className="kgn-section-subtitle">Get In Touch</span>
              <h3 style={{ marginBottom: '12px' }}>Contact Details</h3>
              <p style={{ maxWidth: '480px', marginBottom: '36px', fontSize: '15px', color: 'var(--text-secondary)' }}>
                Reach out to us directly to place bulk orders, ask about delivery zones, or get wholesale quotes. Khaja Baba is available on call or via WhatsApp chat.
              </p>

              <div className="kgn-contact-details" style={{ width: '100%', maxWidth: '380px', textAlign: 'left', marginBottom: '40px' }}>
                {/* Detail 1 */}
                <div className="kgn-contact-detail-item">
                  <div className="kgn-contact-detail-icon">
                    <User size={20} />
                  </div>
                  <div className="kgn-contact-detail-content">
                    <h4>Owner</h4>
                    <p>Khaja Baba</p>
                  </div>
                </div>

                {/* Detail 2 */}
                <div className="kgn-contact-detail-item">
                  <div className="kgn-contact-detail-icon">
                    <Phone size={20} />
                  </div>
                  <div className="kgn-contact-detail-content">
                    <h4>Phone Numbers</h4>
                    <p>
                      <a href="tel:9676258668">9676258668</a>
                      <br />
                      <a href="tel:9000220700">9000220700</a>
                    </p>
                  </div>
                </div>

                {/* Detail 3 */}
                <div className="kgn-contact-detail-item">
                  <div className="kgn-contact-detail-icon">
                    <Mail size={20} />
                  </div>
                  <div className="kgn-contact-detail-content">
                    <h4>Email Address</h4>
                    <p>
                      <a 
                        href="mailto:khaja786143@gmail.com"
                        onClick={handleEmailClick}
                        style={{ cursor: 'pointer' }}
                      >
                        {copied ? 'Email Copied!' : 'khaja786143@gmail.com'}
                      </a>
                    </p>
                  </div>
                </div>
              </div>

              {/* Direct Buttons */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', width: '100%', maxWidth: '320px' }}>
                <a href="tel:9676258668" className="kgn-btn kgn-btn-primary" style={{ justifyContent: 'center' }}>
                  <Phone size={18} /> 📞 Call Khaja Baba
                </a>
                <a 
                  href="https://wa.me/919676258668?text=Hi%20KGN%20Suppliers,%20I'd%20like%20to%20place%20an%20order." 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="kgn-btn kgn-btn-whatsapp"
                  style={{ justifyContent: 'center' }}
                >
                  <MessageSquare size={18} /> 💬 Chat on WhatsApp
                </a>
              </div>
            </div>

          </div>
        </div>
      </section>
    </>
  )
}
