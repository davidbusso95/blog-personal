/**
 * Página de un artículo del blog. Lee el slug de la URL y muestra el post desde data/posts.
 * Si no existe, muestra un mensaje y enlace para volver al blog.
 */
import { useParams, Link } from 'react-router-dom'
import { getPostBySlug } from '../data/posts'

export default function Post() {
  const { slug } = useParams()
  const post = getPostBySlug(slug)

  if (!post) {
    return (
      <main className="post-container">
        <p>No se encontró el artículo.</p>
        <Link className="btn-volver" to="/blog">
          ← Volver al blog
        </Link>
      </main>
    )
  }

  return (
    <main className="post-container">
      <article>
        <h1>{post.title}</h1>
        {post.content.map((paragraph, i) => (
          <p key={i}>{paragraph}</p>
        ))}
      </article>
      <Link className="btn-volver" to="/blog">
        ← Volver al blog
      </Link>
    </main>
  )
}
