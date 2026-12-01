// =============================================================
// app/layout.js: el MARCO de todas las paginas
// QUE hace: arma el <html> y el <body> que comparten las 3 paginas,
// trae la hoja de estilos y pone el pie de pagina.
// PARA QUE: no repetir el <head>, los estilos ni el pie en cada pagina.
// =============================================================

// Importar un .css aqui = esos estilos se aplican a TODO el sitio
import "./globals.css";

// metadata: el titulo de la pestana y la descripcion. Next.js los pone en el <head>
export const metadata = {
    title: "EcoEnergetic: equipos que bajan la factura de energía",
    description: "Tienda en línea de equipos eficientes frente al alza del precio de la energía por El Niño 2026.",
};

// RootLayout: recibe en children (desestructurado) la pagina que se esta viendo
export default function RootLayout({ children }) {
    return (
        // lang="es": el texto esta en espanol
        <html lang="es">
            {/* contenedor = centra el contenido y le pone un ancho maximo (globals.css) */}
            <body className="contenedor">
                {/* Aqui va la pagina: inicio, catalogo o administracion */}
                {children}
                <footer className="pie">
                    <p>Los productos y sus precios son de ejemplo. Los datos vienen de la API (Node.js + Express + SQLite).</p>
                    <p>Ingeniería Web I · IU Digital de Antioquia · 2026-2</p>
                </footer>
            </body>
        </html>
    );
}