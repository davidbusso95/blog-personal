/**
 * Tarjeta de proyecto para el portfolio y la sección de proyectos del blog.
 * Muestra imagen, título, descripción y enlaces (sitio y opcionalmente código).
 */
export default function ProjectCard({ title, description, image, siteUrl, codeUrl, imageAlt }) {
  return (
    <article className="card-proyecto">
      <img src={image} alt={imageAlt || title} loading="lazy" />
      <h3>{title}</h3>
      <p>{description}</p>
      <a href={siteUrl} target="_blank" rel="noopener noreferrer">
        Ver sitio
      </a>
      {codeUrl && (
        <a href={codeUrl} target="_blank" rel="noopener noreferrer">
          Ver código
        </a>
      )}
    </article>
  )
}
