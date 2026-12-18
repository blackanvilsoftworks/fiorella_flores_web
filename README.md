# Fiorella Designs

`fiorella_flores_web` es el sitio editorial mobile-first de Fiorella Designs. Es una web estática, sin backend ni base de datos; se despliega en Vercel y sirve sus imágenes públicas desde Cloudflare R2.

## Stack

- React 19 y React Router.
- TypeScript en migración progresiva; el código nuevo se escribe con tipado estricto.
- Vite para desarrollo y build.
- Sass/SCSS para estilos.
- Bootstrap, Bootstrap Icons, Cormorant Garamond y Manrope instalados localmente; no se cargan desde CDN.
- Yarn como gestor de paquetes.
- i18next y react-i18next para la interfaz en español, inglés británico, francés y ruso.

## Estructura

```text
src/
├── components/
│   ├── common/                 # WhatsApp y modal de cuidados
│   ├── conditions/             # Cómo encargar
│   ├── contact/                # Formulario de contacto
│   ├── home/                   # Secciones de la landing y catálogo actual
│   │   ├── about_us/
│   │   ├── features/
│   │   ├── hero/
│   │   └── products/           # Sección y tarjetas del catálogo
│   ├── products/
│   │   └── angel/              # Detalle de Angel en TypeScript y SCSS
│   └── layout/                 # Layout, navegación y footer
│       ├── footer/
│       └── menu/
├── constants/                  # Marca y catálogo
├── contexts/                   # Contexto de datos compartidos
├── hooks/                      # Hooks compartidos
├── i18n/
│   ├── index.ts                # Inicialización, detección y persistencia de idioma
│   └── locales/                # common, home, legal y products en cuatro idiomas
├── pages/
│   ├── errors/                 # Página 404
│   ├── home/                   # Home y detalle de producto
│   │   └── product_details/
│   └── legal/                  # Términos y guía de medidas
├── router/                     # Configuración de rutas
├── styles/                     # Variables y estilos SCSS globales
├── types/                      # Tipos compartidos
└── utils/                      # Utilidades
```

## Internacionalización

- Idiomas disponibles: `es` (fallback), `en-GB`, `fr` y `ru`.
- Los recursos `common`, `home`, `legal` y `products` viven en `src/i18n/locales/<idioma>/`.
- El selector persiste el idioma en `localStorage`; el idioma del documento y su título se actualizan al cambiarlo.
- Los mensajes prellenados de WhatsApp se generan en español cuando el idioma activo es `es` y en inglés británico (`en-GB`) para los demás idiomas.
- Los productos guardan una clave de traducción en `src/constants/products.ts`; el nombre, la descripción de tarjeta y el contenido del detalle se traducen desde `products.json`.

### Agregar un producto

El catálogo está centralizado en `src/constants/products.ts`; el componente visual de cada producto debe mantener su estética y SCSS propios, sin depender de una grilla rígida compartida.

1. Crear el componente del producto en `src/components/products/<slug>/` (por ejemplo, `<Nombre>.tsx`) y su hoja modular `<Nombre>.scss`. `Angel` ya está migrado a `src/components/products/angel/Angel.tsx`.
2. Agregar la clave del detalle a `ProductDetailKey` en `src/types/product.ts` y registrar el componente en el mapa `productPages` de `src/pages/home/product_details/ProductDetails.tsx`.
3. Añadir una entrada a `PRODUCTS` en `src/constants/products.ts`, con un `slug` único, `translationKey`, URL de imagen y clave `detailComponent`. Añadir el nombre, la descripción de tarjeta y los textos del detalle a `products.json` en los cuatro idiomas. Construir las URL de R2 usando `BRAND.r2PublicUrl` desde `src/constants/brand.ts`.
4. Usar variables de tema locales/CSS custom properties para que la paleta del producto no se filtre a otras páginas.

La ruta `/producto/:slug` resuelve el detalle a partir del `slug` y muestra la página 404 si no está registrado.

## Variables de entorno

Configurar `VITE_R2_PUBLIC_URL` para apuntar al dominio público del bucket R2. La plantilla está en `.env.example`:

```env
VITE_R2_PUBLIC_URL=
```

Vite expone esta variable al código cliente; no guardar secretos en variables `VITE_*`. Si no se define, `src/constants/brand.ts` usa la URL pública de fallback configurada allí.

## Comandos

```bash
yarn dev       # Servidor local de desarrollo
yarn build     # Verificación TypeScript y build de producción
yarn lint      # ESLint
```
