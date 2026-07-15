'use client'

import { useEffect } from 'react'
import Link from 'next/link'
import {
  Droplet,
  Truck,
  Award,
  Phone,
  Mail,
  ArrowRight,
  Sparkles,
  ShoppingBag,
  Building,
  Calendar,
  Star,
  CheckCircle2
} from 'lucide-react'

export default function KgnHomePage() {
  // Scroll Reveal Animation via Intersection Observer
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

  return (
    <>
      {/* Hero Section */}
      <section 
        id="hero" 
        className="kgn-hero" 
        style={{ backgroundImage: "url('/images/kgn/hero_bottling_plant.png')" }}
      >
        <div className="kgn-container">
          <div className="kgn-hero-content">
            <h1 className="kgn-hero-title">
              Pure Water.<br />Reliable Supply.<br />Trusted Service.
            </h1>
            <p className="kgn-hero-sub">
              We supply packaged drinking water, water cans, soft drinks, and beverages for weddings, functions, events, suppliers, wholesalers, retailers, kirana stores, hotels, restaurants, offices, and commercial businesses.
            </p>
            <div className="kgn-hero-btns">
              <Link href="/contact" className="kgn-btn kgn-btn-primary">
                Contact Us
              </Link>
              <a href="tel:9676258668" className="kgn-btn kgn-btn-white">
                <Phone size={16} /> Call Now
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* About Us Preview Section */}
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
              <span className="kgn-section-subtitle">Who We Are</span>
              <h2 className="kgn-section-title" style={{ display: 'block', textAlign: 'left', paddingBottom: '16px', margin: '0 0 20px 0' }}>
                About KGN Suppliers
              </h2>
              <p className="kgn-about-p">
                KGN Suppliers is a trusted supplier of packaged drinking water, water cans, and beverages. We provide reliable delivery services for marriages, events, wholesale suppliers, kirana stores, hotels, restaurants, offices, institutions, and commercial customers.
              </p>
              <p className="kgn-about-p">
                Our focus is on quality, timely delivery, customer satisfaction, and affordable pricing. We strive to be your go-to partner for all your clean water and beverage needs.
              </p>

              <div style={{ marginTop: '30px' }}>
                <Link href="/about" className="kgn-btn kgn-btn-primary">
                  Read Our Story <ArrowRight size={14} />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Preview Section */}
      <section className="kgn-section kgn-bg-light">
        <div className="kgn-container">
          <div className="kgn-section-title-wrap kgn-reveal">
            <span className="kgn-section-subtitle">Our Services</span>
            <h2 className="kgn-section-title">What We Offer</h2>
          </div>

          <div className="kgn-services-grid">
            {/* Service 1 */}
            <div className="kgn-service-card kgn-reveal">
              <div className="kgn-service-icon">
                <Droplet size={28} />
              </div>
              <h3 className="kgn-service-title">Drinking Water Bottles</h3>
              <p className="kgn-service-desc">
                Supply of packaged drinking water bottles in multiple sizes for retail, wholesale, and daily convenience.
              </p>
            </div>

            {/* Service 2 */}
            <div className="kgn-service-card kgn-reveal" style={{ transitionDelay: '0.1s' }}>
              <div className="kgn-service-icon">
                <Sparkles size={28} />
              </div>
              <h3 className="kgn-service-title">Water Cans</h3>
              <p className="kgn-service-desc">
                20L water can supply for homes, offices, commercial establishments, hotels, and restaurants.
              </p>
            </div>

            {/* Service 3 */}
            <div className="kgn-service-card kgn-reveal" style={{ transitionDelay: '0.2s' }}>
              <div className="kgn-service-icon">
                <ShoppingBag size={28} />
              </div>
              <h3 className="kgn-service-title">Soft Drinks</h3>
              <p className="kgn-service-desc">
                Supply of carbonated soft drinks and cold beverages from leading brands in bulk volumes.
              </p>
            </div>
          </div>

          <div className="kgn-reveal" style={{ textAlign: 'center', marginTop: '50px' }}>
            <Link href="/services" className="kgn-btn kgn-btn-secondary">
              Explore All Services <ArrowRight size={14} />
            </Link>
          </div>
        </div>
      </section>

      {/* Our Process Section */}
      <section id="process" className="kgn-section">
        <div className="kgn-container">
          <div className="kgn-section-title-wrap kgn-reveal">
            <span className="kgn-section-subtitle">Workflow</span>
            <h2 className="kgn-section-title">How We Serve You</h2>
          </div>

          <div className="kgn-process-grid">
            <div className="kgn-process-connector" />
            
            {/* Step 1 */}
            <div className="kgn-process-card kgn-reveal">
              <div className="kgn-process-num-wrap">
                <div className="kgn-process-num">1</div>
              </div>
              <h3 className="kgn-process-title">Contact Us</h3>
              <p className="kgn-process-desc">
                Call, Email, or WhatsApp us to specify your requirements, volume, and date.
              </p>
            </div>

            {/* Step 2 */}
            <div className="kgn-process-card kgn-reveal" style={{ transitionDelay: '0.1s' }}>
              <div className="kgn-process-num-wrap">
                <div className="kgn-process-num">2</div>
              </div>
              <h3 className="kgn-process-title">Place Your Order</h3>
              <p className="kgn-process-desc">
                Confirm your order details, payment terms, and delivery address.
              </p>
            </div>

            {/* Step 3 */}
            <div className="kgn-process-card kgn-reveal" style={{ transitionDelay: '0.2s' }}>
              <div className="kgn-process-num-wrap">
                <div className="kgn-process-num">3</div>
              </div>
              <h3 className="kgn-process-title">Fast Packaging</h3>
              <p className="kgn-process-desc">
                Our clean logistics team organizes and securely loads your supplies into vehicles.
              </p>
            </div>

            {/* Step 4 */}
            <div className="kgn-process-card kgn-reveal" style={{ transitionDelay: '0.3s' }}>
              <div className="kgn-process-num-wrap">
                <div className="kgn-process-num">4</div>
              </div>
              <h3 className="kgn-process-title">Quick Delivery</h3>
              <p className="kgn-process-desc">
                Our distribution trucks deliver the order straight to your venue or storefront.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section id="testimonials" className="kgn-section kgn-bg-light">
        <div className="kgn-container">
          <div className="kgn-section-title-wrap kgn-reveal">
            <span className="kgn-section-subtitle">Reviews</span>
            <h2 className="kgn-section-title">Customer Testimonials</h2>
          </div>

          <div className="kgn-testimonials-grid">
            {/* Testimonial 1 */}
            <div className="kgn-testimonial-card kgn-reveal">
              <div className="kgn-testimonial-stars">
                <Star size={16} fill="#fbbf24" style={{ display: 'inline' }} />
                <Star size={16} fill="#fbbf24" style={{ display: 'inline' }} />
                <Star size={16} fill="#fbbf24" style={{ display: 'inline' }} />
                <Star size={16} fill="#fbbf24" style={{ display: 'inline' }} />
                <Star size={16} fill="#fbbf24" style={{ display: 'inline' }} />
              </div>
              <p className="kgn-testimonial-text">
                "Excellent service and always delivers on time. We never run out of supplies at our store since switching to KGN Suppliers."
              </p>
              <div className="kgn-testimonial-author">
                <div className="kgn-testimonial-avatar">RK</div>
                <div className="kgn-testimonial-info">
                  <h5>Ramesh K.</h5>
                  <p>Kirana Store Owner</p>
                </div>
              </div>
            </div>

            {/* Testimonial 2 */}
            <div className="kgn-testimonial-card kgn-reveal" style={{ transitionDelay: '0.1s' }}>
              <div className="kgn-testimonial-stars">
                <Star size={16} fill="#fbbf24" style={{ display: 'inline' }} />
                <Star size={16} fill="#fbbf24" style={{ display: 'inline' }} />
                <Star size={16} fill="#fbbf24" style={{ display: 'inline' }} />
                <Star size={16} fill="#fbbf24" style={{ display: 'inline' }} />
                <Star size={16} fill="#fbbf24" style={{ display: 'inline' }} />
              </div>
              <p className="kgn-testimonial-text">
                "Best supplier for our marriage events. The crystal-clear bottles were neatly packaged and the delivery crew was extremely professional."
              </p>
              <div className="kgn-testimonial-author">
                <div className="kgn-testimonial-avatar">AB</div>
                <div className="kgn-testimonial-info">
                  <h5>Ayesha Begum</h5>
                  <p>Event Organizer</p>
                </div>
              </div>
            </div>

            {/* Testimonial 3 */}
            <div className="kgn-testimonial-card kgn-reveal" style={{ transitionDelay: '0.2s' }}>
              <div className="kgn-testimonial-stars">
                <Star size={16} fill="#fbbf24" style={{ display: 'inline' }} />
                <Star size={16} fill="#fbbf24" style={{ display: 'inline' }} />
                <Star size={16} fill="#fbbf24" style={{ display: 'inline' }} />
                <Star size={16} fill="#fbbf24" style={{ display: 'inline' }} />
                <Star size={16} fill="#fbbf24" style={{ display: 'inline' }} />
              </div>
              <p className="kgn-testimonial-text">
                "Highly recommended for wholesale water supply. Affordable prices, clear communication, and the owner is exceptionally trustworthy."
              </p>
              <div className="kgn-testimonial-author">
                <div className="kgn-testimonial-avatar">SG</div>
                <div className="kgn-testimonial-info">
                  <h5>Satish G.</h5>
                  <p>Restaurant Manager</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="kgn-section kgn-reveal" style={{ textAlign: 'center', background: 'linear-gradient(135deg, var(--accent-blue-light) 0%, #ffffff 100%)', borderTop: '1px solid var(--border-color)', borderBottom: '1px solid var(--border-color)' }}>
        <div className="kgn-container" style={{ maxWidth: '800px' }}>
          <h2 style={{ fontSize: '32px', fontWeight: '800', marginBottom: '16px' }}>Ready to Place an Order?</h2>
          <p className="kgn-about-p" style={{ marginBottom: '30px' }}>
            Whether you need bulk packaged water for a wedding, daily cans for your office, or distributors rates for your kirana shop, KGN Suppliers is here to deliver premium purity.
          </p>
          <div style={{ display: 'flex', gap: '16px', justifyContent: 'center', flexWrap: 'wrap' }}>
            <Link href="/contact" className="kgn-btn kgn-btn-primary">
              Get A Quote <ArrowRight size={14} />
            </Link>
            <a href="tel:9676258668" className="kgn-btn kgn-btn-secondary">
              <Phone size={14} /> Call Owner
            </a>
          </div>
        </div>
      </section>
    </>
  )
}
