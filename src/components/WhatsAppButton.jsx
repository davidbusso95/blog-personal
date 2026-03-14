/**
 * Botón flotante de WhatsApp que se muestra al hacer scroll.
 * Mantiene el mismo comportamiento que en la versión HTML/JS.
 */
import { useState, useEffect } from 'react'

const WPP_URL = 'https://wa.me/5493513048123'
const SCROLL_THRESHOLD = 200

export default function WhatsAppButton() {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const handleScroll = () => setVisible(window.scrollY > SCROLL_THRESHOLD)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <a
      href={WPP_URL}
      className={`wpp-btn ${visible ? 'show' : ''}`}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Contactar por WhatsApp"
    >
      <img src="/img/whatsapp.png" alt="" loading="lazy" />
    </a>
  )
}
