# Fiorella Designs

`fiorella_flores_web` es el sitio editorial mobile-first de Fiorella Designs. Es una web estática, sin backend ni base de datos; se despliega en Vercel y sirve sus imágenes públicas desde Cloudflare R2.

## Stack

- React 19 y React Router.
- TypeScript en migración progresiva; el código nuevo se escribe con tipado estricto.
- Vite para desarrollo y build.
- Sass/SCSS para estilos.
- Bootstrap, Bootstrap Icons, Cormorant Garamond y Manrope instalados localmente desde npm; no se cargan desde CDN.
- Yarn como gestor de paquetes.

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
│   │   └── products/           # Tarjetas del catálogo
│   │       └── product/        # Detalle heredado Angel.jsx
│   └── layout/                 # Layout, navegación y footer
│       ├── footer/
│       └── menu/
├── constants/                  # Marca y catálogo
├── contexts/                   # Contexto de datos compartidos
├── hooks/                      # Hooks compartidos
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

### Agregar un producto

El catálogo está centralizado en `src/constants/products.ts`; el componente visual de cada producto debe mantener su estética y SCSS propios, sin depender de una grilla rígida compartida.

1. Crear el componente del producto en `src/components/products/<slug>/` (por ejemplo, `<Nombre>.tsx`) y su hoja modular `<Nombre>.scss`. Esta es la ubicación para nuevos productos; `Angel.jsx` todavía permanece en `src/components/home/products/product/` durante la migración.
2. Agregar la clave del detalle a `ProductDetailKey` en `src/types/product.ts` y registrar el componente en el mapa `productPages` de `src/pages/home/product_details/ProductDetails.tsx`.
3. Añadir una entrada a `PRODUCTS` en `src/constants/products.ts`, con un `slug` único, nombre, descripción, URL de imagen y clave `detailComponent`. Construir las URL de R2 usando `BRAND.r2PublicUrl` desde `src/constants/brand.ts`.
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
