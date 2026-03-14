/**
 * Pie de página con contacto y año actual.
 */
export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer id="contacto">
      <p>Email: david.busso95@gmail.com</p>
      <address>
        <a href="https://github.com/davidbusso95" target="_blank" rel="noopener noreferrer">
          GitHub
        </a>
        {' | '}
        <a href="https://www.linkedin.com/in/david-busso/" target="_blank" rel="noopener noreferrer">
          LinkedIn
        </a>
      </address>
      <p>© {year} David Busso</p>
    </footer>
  )
}
