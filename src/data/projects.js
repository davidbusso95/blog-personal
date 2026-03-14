/**
 * Listado de proyectos del portfolio y del blog.
 * Para añadir un proyecto: agrega un objeto con id, title, description, image, siteUrl, codeUrl (opcional).
 */
export const portfolioProjects = [
  {
    id: 'bussomotos',
    title: 'Busso Motos',
    description:
      'Sitio web para concesionaria de motos. Diseño responsive, estructura clara y optimización básica.',
    image: '/img/bussomotos-web.png',
    siteUrl: 'https://davidbusso95.github.io/bussomotos-web/',
    codeUrl: 'https://github.com/davidbusso95/bussomotos-web',
  },
  {
    id: 'inversor-app',
    title: 'Inversor App',
    description:
      'Aplicación web para seguimiento de inversiones. Implementa lógica con JavaScript y manejo de datos.',
    image: '/img/inversor-app.png',
    siteUrl: 'https://davidbusso95.github.io/inversor-app/',
    codeUrl: 'https://github.com/davidbusso95/inversor-app',
  },
  {
    id: 'gotas-de-luz',
    title: 'Gotas de Luz',
    description:
      'Sitio web para organización sin ánimo de lucro. Diseño responsive, estructura clara y optimización básica.',
    image: '/img/gotasdeluz.png',
    siteUrl: 'https://davidbusso95.github.io/Gotas-de-luz-web/',
    codeUrl: 'https://github.com/davidbusso95/Gotas-de-luz-web',
  },
]

/**
 * Proyectos mostrados solo en la página del blog (pueden ser un subconjunto o los mismos).
 */
export const blogHighlightProjects = [
  {
    id: 'bussomotos',
    title: 'Busso Motos',
    description:
      'Sitio web para concesionaria de motos, completamente responsive y optimizado para dispositivos móviles.',
    image: '/img/bussomotos-web.png',
    siteUrl: 'https://davidbusso95.github.io/busso-motos/',
  },
  {
    id: 'inversor-app',
    title: 'Inversor App',
    description:
      'Aplicación web para seguimiento de inversiones desarrollada con lógica en JavaScript y almacenamiento local.',
    image: '/img/inversor-app.png',
    siteUrl: 'https://davidbusso95.github.io/inversor-app/',
  },
]
