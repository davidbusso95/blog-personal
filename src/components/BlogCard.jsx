/**
 * Tarjeta de entrada del blog: título (enlace al post), resumen y "Leer más".
 */
import { Link } from 'react-router-dom'

export default function BlogCard({ slug, title, excerpt }) {
  const postUrl = `/blog/${slug}`

  return (
    <article className="card-blog">
      <h3>
        <Link to={postUrl}>{title}</Link>
      </h3>
      <p className="blog-resumen">{excerpt}</p>
      <Link to={postUrl} className="leer-mas">
        Leer más →
      </Link>
    </article>
  )
}
