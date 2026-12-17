/** Exportación estática: `npm run build` genera la carpeta out/ para cualquier hosting. */
const nextConfig = { output: "export", trailingSlash: true, images: { unoptimized: true }, experimental: { globalNotFound: true } };
export default nextConfig;
