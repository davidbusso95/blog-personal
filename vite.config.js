import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

/**
 * Configuración de Vite para el blog en React.
 * base: '/' asume despliegue en la raíz del dominio (ajustar a '/Blog/' si usas GitHub Pages en repo).
 */
export default defineConfig({
  plugins: [react()],
  base: '/',
})
