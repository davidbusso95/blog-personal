/**
 * Listado de entradas del blog.
 * Para añadir un nuevo post: agrega un objeto con slug, title, excerpt, date y content.
 * El slug se usa en la URL: /blog/:slug
 */
export const posts = [
  {
    slug: 'como-estoy-aprendiendo-desarrollo-web',
    title: 'Cómo estoy aprendiendo desarrollo web',
    excerpt:
      'Empecé aprendiendo lo básico: HTML para estructura, CSS para diseño y JavaScript para darle vida a los proyectos. Pero entendí que la teoría sola no alcanza. Por eso decidí construir proyectos reales mientras estudio y mejorar constantemente mi forma de escribir código.',
    date: '2024-01-15',
    content: [
      'Comencé aprendiendo las bases: HTML para estructurar contenido, CSS para diseñar interfaces y JavaScript para agregar interactividad. Entender cómo se conectan estas tres tecnologías fue el primer paso para pensar como desarrollador.',
      'Con el tiempo entendí que mirar tutoriales no era suficiente. La teoría sirve, pero el verdadero aprendizaje empieza cuando uno se enfrenta a problemas reales. Por eso decidí construir proyectos concretos mientras estudio.',
      'Desarrollé una web para una concesionaria de motos y una aplicación para seguimiento de inversiones. En esos proyectos trabajé diseño responsive, manipulación del DOM, validaciones de formularios, almacenamiento en localStorage y organización del código.',
      'Cada error que aparece es una oportunidad para mejorar. Cada ajuste en el diseño o en la lógica me obliga a entender mejor lo que estoy haciendo. Mi objetivo no es solo escribir código que funcione, sino escribir código claro, estructurado y mantenible.',
    ],
  },

  {
    slug: 'estudiando-coding-avanzado',
    title: 'Estudiando coding avanzado para proyectos y negocios',
    excerpt: 'Estoy estudiando coding avanzado para mejorar mis habilidades y desarrollar proyectos que puedan convertirse en soluciones reales para negocios.',
    date: '2026-02-01',
    content: [
      'Actualmente estoy estudiando coding avanzado, con el objetivo de mejorar mis habilidades y poder desarrollar proyectos más completos.',
      'Mi enfoque ya no está solo en aprender conceptos básicos, sino en entender cómo se construyen aplicaciones reales que puedan ser útiles para proyectos y negocios.',
      'En esta etapa estoy practicando con nuevas herramientas y tecnologías, trabajando en la estructura de las aplicaciones, la organización del código y la creación de funcionalidades más complejas.',
      'Cada proyecto que desarrollo es una oportunidad para experimentar, cometer errores y seguir mejorando.',
    ],
   },
]

/**
 * Devuelve un post por slug o undefined si no existe.
 */
export function getPostBySlug(slug) {
  return posts.find((p) => p.slug === slug)
}
