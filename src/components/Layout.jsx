/**
 * Layout principal: envuelve todas las páginas con Header y Footer.
 * Gestiona el tema (claro/oscuro) en estado global y lo persiste en localStorage.
 */
import { useState, useEffect } from 'react'
import Header from './Header'
import Footer from './Footer'
import WhatsAppButton from './WhatsAppButton'

export default function Layout({ children }) {
  const [isDark, setIsDark] = useState(false)

  // Sincroniza el tema con localStorage y la clase en document al cargar
  useEffect(() => {
    const saved = localStorage.getItem('theme') === 'dark'
    setIsDark(saved)
    if (saved) document.body.classList.add('dark')
    else document.body.classList.remove('dark')
  }, [])

  const toggleTheme = () => {
    const next = !isDark
    setIsDark(next)
    document.body.classList.toggle('dark', next)
    localStorage.setItem('theme', next ? 'dark' : 'light')
  }

  return (
    <>
      <Header onToggleTheme={toggleTheme} isDark={isDark} />
      <main>{children}</main>
      <Footer />
      <WhatsAppButton />
    </>
  )
}
