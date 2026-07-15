'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import {
  Phone,
  Mail,
  MessageSquare,
  Menu,
  X,
  Droplet
} from 'lucide-react'

export default function KgnLayoutClient({ children }) {
  const [scrolled, setScrolled] = useState(false)
  const [drawerOpen, setDrawerOpen] = useState(false)
  const [chatOpen, setChatOpen] = useState(false)
  const [chatInput, setChatInput] = useState('')
  const [chatMessages, setChatMessages] = useState([
    { sender: 'bot', text: 'Hi! How can I help you with your water supply today?' }
  ])
  const pathname = usePathname()

  // Scroll effect for navbar
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  // Close drawer on path change
  useEffect(() => {
    setDrawerOpen(false)
  }, [pathname])

  const handleSendMessage = async (e) => {
    e.preventDefault()
    if (!chatInput.trim()) return
    const userText = chatInput
    const updatedMessages = [...chatMessages, { sender: 'user', text: userText }]
    
    setChatMessages(updatedMessages)
    setChatInput('')
    
    // Add temporary typing indicator
    setChatMessages((prev) => [...prev, { sender: 'bot', text: 'Typing...' }])

    try {
      const response = await fetch('/api/kgn/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ messages: updatedMessages })
      })
      const data = await response.json()
      
      setChatMessages((prev) => {
        const filtered = prev.slice(0, -1)
        return [...filtered, { sender: 'bot', text: data.text || 'Sorry, I encountered an error.' }]
      })
    } catch (err) {
      console.error('Chatbot request error:', err)
      setChatMessages((prev) => {
        const filtered = prev.slice(0, -1)
        return [...filtered, { sender: 'bot', text: 'Unable to connect. Please call Khaja Baba directly at 9676258668.' }]
      })
    }
  }

  const isActive = (path) => pathname === path

  const navLinks = [
    { label: 'Home', href: '/' },
    { label: 'About Us', href: '/about' },
    { label: 'Services', href: '/services' },
    { label: 'Gallery', href: '/gallery' },
    { label: 'Contact', href: '/contact' }
  ]

  return (
    <div className="kgn-site-wrapper">
      {/* Sticky Navigation Bar */}
      <nav className={`kgn-navbar ${scrolled ? 'scrolled' : ''}`}>
        <div className="kgn-container">
          <Link href="/" className="kgn-logo">
            <img 
              src="/images/kgn/logo.jpg" 
              alt="KGN Suppliers Logo" 
              style={{ height: '48px', width: 'auto', borderRadius: '6px' }}
            />
            KGN Suppliers
          </Link>

          <ul className="kgn-nav-links">
            {navLinks.map((link) => (
              <li key={link.href}>
                <Link 
                  href={link.href} 
                  className={isActive(link.href) ? 'active' : ''}
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>

          <div className="kgn-nav-cta">
            <a href="tel:9676258668" className="kgn-btn kgn-btn-secondary">
              <Phone size={14} /> Call Now
            </a>
            <Link href="/contact" className="kgn-btn kgn-btn-primary">
              Contact Us
            </Link>
          </div>

          <button 
            className="kgn-nav-toggle" 
            onClick={() => setDrawerOpen(true)}
            aria-label="Open navigation menu"
          >
            <span />
            <span />
            <span />
          </button>
        </div>
      </nav>

      {/* Mobile Drawer */}
      <div className={`kgn-nav-backdrop ${drawerOpen ? 'open' : ''}`} onClick={() => setDrawerOpen(false)} />
      <div className={`kgn-nav-drawer ${drawerOpen ? 'open' : ''}`}>
        <button 
          className="kgn-drawer-close" 
          onClick={() => setDrawerOpen(false)}
          aria-label="Close navigation menu"
        >
          <X size={24} />
        </button>
        <ul className="kgn-drawer-links">
          {navLinks.map((link) => (
            <li key={link.href}>
              <Link 
                href={link.href} 
                className={isActive(link.href) ? 'active' : ''}
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>
        <div className="kgn-drawer-cta">
          <a href="tel:9676258668" className="kgn-btn kgn-btn-secondary">
            <Phone size={14} /> Call Now
          </a>
          <Link href="/contact" className="kgn-btn kgn-btn-primary">
            Contact Us
          </Link>
        </div>
      </div>

      {/* Page Content */}
      <main style={{ minHeight: 'calc(100vh - 80px)' }}>
        {children}
      </main>

      {/* Footer */}
      <footer className="kgn-footer">
        <div className="kgn-container">
          <div className="kgn-footer-grid">
            <div className="kgn-footer-logo-side">
              <h3 style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '16px' }}>
                <img 
                  src="/images/kgn/logo.jpg" 
                  alt="KGN Suppliers Logo" 
                  style={{ height: '40px', width: 'auto', borderRadius: '4px', backgroundColor: 'white', padding: '2px' }}
                />
                KGN Suppliers
              </h3>
              <p>
                Reliable packaged drinking water, water cans, and beverage logistics supplier. Pure water, trusted delivery.
              </p>
            </div>

            <div className="kgn-footer-links-side">
              <h4>Quick Links</h4>
              <ul>
                <li><Link href="/">Home</Link></li>
                <li><Link href="/about">About Us</Link></li>
                <li><Link href="/services">Services</Link></li>
                <li><Link href="/gallery">Gallery</Link></li>
              </ul>
            </div>

            <div className="kgn-footer-links-side">
              <h4>Operations</h4>
              <ul>
                <li><Link href="/#process">Our Process</Link></li>
                <li><Link href="/#testimonials">Testimonials</Link></li>
                <li><Link href="/contact">Contact Us</Link></li>
              </ul>
            </div>
          </div>

          <div className="kgn-footer-bottom">
            <p>© 2026 KGN Suppliers. All Rights Reserved.</p>
            <div className="kgn-footer-bottom-links">
              <a href="#">Privacy Policy</a>
              <a href="#">Terms of Service</a>
            </div>
          </div>
        </div>
      </footer>

      {/* Floating Chatbot Widget */}
      <div className={`kgn-chatbot-widget ${chatOpen ? 'open' : ''}`}>
        {!chatOpen ? (
          <button className="kgn-chatbot-toggle" onClick={() => setChatOpen(true)}>
            <MessageSquare size={24} />
          </button>
        ) : (
          <div className="kgn-chatbot-box">
            <div className="kgn-chatbot-header">
              <span>KGN Assistant</span>
              <button onClick={() => setChatOpen(false)} style={{ display: 'flex', alignItems: 'center' }}>
                <X size={18} />
              </button>
            </div>
            <div className="kgn-chatbot-messages">
              {chatMessages.map((msg, i) => (
                <div key={i} className={`kgn-chat-msg ${msg.sender}`}>
                  <p>{msg.text}</p>
                </div>
              ))}
            </div>
            <form className="kgn-chatbot-composer" onSubmit={handleSendMessage}>
              <input 
                type="text" 
                placeholder="Type a message..." 
                value={chatInput} 
                onChange={(e) => setChatInput(e.target.value)}
              />
              <button type="submit">
                <MessageSquare size={16} />
              </button>
            </form>
          </div>
        )}
      </div>
    </div>
  )
}
