import { z, defineCollection } from "astro:content";

const articulos = defineCollection({
  schema: z.object({
    title: z.string(),
    date: z.date(),
    categoria: z.string(),
    cover: z.string().optional(),
    description: z.string().optional(),
  }),
});

export const collections = {
  articulos,
};

/*TODO: 4️⃣ Diseño con TailwindCSS

Crear layout base con navegación superior y footer.

Usar tipografía optimizada (Google Fonts vía @astrojs/font).

Establecer colores neutrales con acentos científicos (ej. azul, violeta, verde).

Crear componentes reutilizables:

Card.astro para artículos.

Hero.astro para la home.

  Sidebar.astro para categorías.
*/
