/**
 * Cabecera del sitio: perfil, título, navegación.
 * Recibe el estado del tema para pasarlo al botón (que puede vivir en Layout/Header).
 */
import { Link } from 'react-router-dom'

export default function Header({ onToggleTheme, isDark }) {
  return (
    <header>
      <img src="/img/foto-perfil.png" alt="Foto de perfil de David Busso" loading="eager" />
      <h1>David Busso</h1>
      <p>Desarrollador Web Front-End</p>
      <nav>
        <Link to="/#sobre-mi">Sobre mi</Link>
        <Link to="/#proyectos">Proyectos</Link>
        <Link to="/blog">Blog</Link>
        <Link to="/#contacto">Contacto</Link>
      </nav>
      <button
        type="button"
        id="toggle-theme"
        onClick={onToggleTheme}
        aria-label={isDark ? 'Activar tema claro' : 'Activar tema oscuro'}
      >
        {isDark ? '☀️' : '🌙'}
      </button>
    </header>
  )
}
