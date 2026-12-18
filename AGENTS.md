# Reglas para agentes de código

- **Gestor de paquetes:** usar Yarn para instalaciones, scripts y actualización del lockfile. No usar npm ni pnpm.
- **TypeScript:** la migración es progresiva. Todo código nuevo debe escribirse en `.ts` o `.tsx` con tipado estricto; no introducir archivos nuevos de JavaScript o JSX.
- **Dependencias externas:** no cargar dependencias por CDN. Bootstrap, Bootstrap Icons y las fuentes deben instalarse y servirse localmente.
- **Productos:** cada prenda debe tener su propio componente y una paleta/estética encapsulada. No acoplar los productos a una grilla rígida ni compartir estilos temáticos que impidan una composición propia.
- **Datos de marca:** centralizar nombres, contacto, enlaces, precios y configuración de assets en `src/constants/brand.ts`; no duplicar estos valores en componentes.
- **Copy:** no usar la palabra “exclusividad” en textos dirigidos al público.
- **Estilos:** cada componente nuevo debe tener su propio `.scss` modular. Respetar y reutilizar las variables de `src/styles/global/_variables.scss`; evitar estilos globales que filtren temas entre páginas.
- **Internacionalización:** la próxima etapa planificada es integrar `i18next` con los idiomas `es`, `en-GB`, `fr` y `ru`. No introducir una solución de i18n antes de esa etapa.
