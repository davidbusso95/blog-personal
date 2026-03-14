/**
 * Página principal del portfolio: sobre mí, proyectos y contacto.
 * Si la URL trae hash (#sobre-mi, #proyectos, #contacto), hace scroll al llegar o al navegar.
 */
import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import ProjectCard from '../components/ProjectCard'
import { portfolioProjects } from '../data/projects'

export default function Home() {
  const { hash } = useLocation()

  useEffect(() => {
    if (!hash) return
    const el = document.querySelector(hash)
    if (el) el.scrollIntoView({ behavior: 'smooth' })
  }, [hash])

  return (
    <>
      <section id="sobre-mi">
        <h2>Sobre mi</h2>
        <p>
          Soy desarrollador web Front End en formación, enfocado en aprender a través de proyectos
          reales.
          <br />
          Me interesa construir sitios web claros, funcionales y bien estructurados, aplicando
          buenas prácticas de HTML, CSS y JavaScript.
          <br />
          Mi objetivo es seguir creciendo como desarrollador y conseguir mi primer trabajo en el
          área, aportando compromiso, ganas de aprender y soluciones simples que funcionen.
        </p>
      </section>

      <section id="proyectos">
        <h2>Proyectos</h2>
        <div className="proyectos-container">
          {portfolioProjects.map((project) => (
            <ProjectCard
              key={project.id}
              title={project.title}
              description={project.description}
              image={project.image}
              siteUrl={project.siteUrl}
              codeUrl={project.codeUrl}
              imageAlt={`Sitio web ${project.title}`}
            />
          ))}
        </div>
      </section>
    </>
  )
}
