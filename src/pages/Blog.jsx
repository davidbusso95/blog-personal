/**
 * Página del blog: listado de artículos y sección de proyectos destacados.
 */
import { Link } from 'react-router-dom'
import BlogCard from '../components/BlogCard'
import ProjectCard from '../components/ProjectCard'
import { posts } from '../data/posts'
import { blogHighlightProjects } from '../data/projects'

export default function Blog() {
  return (
    <div className="blog-container">
      <header className="blog-header">
        <h1>Mi Blog</h1>
        <p>Reflexiones, aprendizajes y proyectos reales en desarrollo web.</p>
        <Link className="btn-volver" to="/">
          ← Volver al portfolio
        </Link>
      </header>

      <section className="blog-posts">
        <h2>Artículos</h2>
        {posts.map((post) => (
          <BlogCard key={post.slug} slug={post.slug} title={post.title} excerpt={post.excerpt} />
        ))}
      </section>

      <section className="blog-proyectos">
        <h2>Proyectos Destacados</h2>
        <div className="proyectos-container">
          {blogHighlightProjects.map((project) => (
            <ProjectCard
              key={project.id}
              title={project.title}
              description={project.description}
              image={project.image}
              siteUrl={project.siteUrl}
              imageAlt={`Sitio web ${project.title}`}
            />
          ))}
        </div>
      </section>
    </div>
  )
}
