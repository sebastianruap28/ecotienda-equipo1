// =============================================================
// components/Encabezado.js: el encabezado de todas las paginas
// QUE hace: muestra la marca, el titulo, el subtitulo y el menu.
// PARA QUE: escribirlo UNA vez y usarlo en las 3 paginas, cada una
// con su propio titulo (por eso recibe PROPS).
// =============================================================
// Link: el enlace de Next.js. Cambia de pagina sin recargar todo el sitio
import Link from "next/link";
// Las paginas del menu: un arreglo de objetos con la direccion y el texto
const PAGINAS = [
    { ruta: "/", texto: "Inicio" },
    { ruta: "/catalogo", texto: "Catálogo" },
    { ruta: "/admin", texto: "Administración" },
];
// Encabezado: un COMPONENTE de React = una funcion que devuelve lo que se ve (JSX).
// Recibe las props con DESESTRUCTURACION: { titulo, subtitulo, paginaActual }
// saca esos tres datos del objeto props, en vez de escribir props.titulo
export default function Encabezado({ titulo, subtitulo, paginaActual }) {
    return (
        // className = el class de HTML (en JSX se escribe asi). Usa los estilos de globals.css
        <header className="encabezado">
            <span className="marca">EcoEnergetic</span>
            {/* { } dentro de JSX = aqui va un valor de JavaScript: el titulo que llego */}
            <h1>{titulo}</h1>
            <p>{subtitulo}</p>
            <nav className="menu">
                {/* map: un Link por cada pagina. key = un nombre unico que React necesita en las listas */}
                {PAGINAS.map((pagina) => (
                    <Link
                        key={pagina.ruta}
                        href={pagina.ruta}
                        // Si es la pagina en la que se esta, le pone la clase "actual" (se ve naranja)
                        className={pagina.ruta === paginaActual ? "actual" : ""}
                    >
                        {pagina.texto}
                    </Link>
                ))}
            </nav>
        </header>
    );
}
