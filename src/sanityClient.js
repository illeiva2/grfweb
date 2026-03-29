import {createClient} from '@sanity/client'
import imageUrlBuilder from '@sanity/image-url'

export const client = createClient({
  projectId: '7gnlu96n', // El Project ID del backend grupo-forzani
  dataset: 'production',
  useCdn: true, // `false` si quieres garantizar usar la API más reciente y no la cache local (usamos true para producción/lecturas fluidas)
  apiVersion: '2024-03-28', // Usa la fecha actual al momento de crearlo
})

const builder = imageUrlBuilder(client)

export function urlFor(source) {
  return builder.image(source)
}
