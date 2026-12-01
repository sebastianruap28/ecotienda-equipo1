// =============================================================
// next.config.mjs: la configuracion de Next.js
// QUE hace: le dice a Next.js que genere el sitio como archivos
// estaticos (HTML, CSS y JavaScript) en la carpeta out/.
// PARA QUE: el frontend se publica sin servidor de Next.js:
// los datos los entrega la API.
// =============================================================
// La configuracion es un objeto. El comentario de abajo (JSDoc) le
// dice a VS Code que tipo de objeto es, para que ayude al escribir
/** @type {import('next').NextConfig} */
const nextConfig = {
    // output: "export" = exportacion estatica: npm run build crea la carpeta out/
    output: "export",
    // agentRules: false = que Next.js no cree el archivo AGENTS.md (no lo necesitamos)
    agentRules: false,
};
// export default = lo que entrega este archivo: la configuracion
export default nextConfig;