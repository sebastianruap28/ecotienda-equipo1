// =============================================================
// components/Filtros.js: los botones de categoria y el buscador
// QUE hace: muestra un boton por categoria (y "Todas") y un campo
// para buscar por nombre. Avisa a la pagina cuando se usan.
// PARA QUE: separar los controles del catalogo en su propio componente.
// =============================================================
// "use client" = corre en el navegador: tiene botones y un campo de texto
"use client";
// La lista de categorias
import { CATEGORIAS } from "@/lib/formato";
// Filtros recibe 4 PROPS (desestructuradas):
// categoriaActual = la elegida; alElegir = funcion que se llama al hacer clic en una;
// texto = lo escrito en el buscador; alBuscar = funcion que se llama al escribir
export default function Filtros({ categoriaActual, alElegir, texto, alBuscar }) {
    // Las opciones de los botones: "Todas" mas las 4 categorias.
    // [ a, ...lista ] = un arreglo nuevo con a y luego todos los de la lista
    const opciones = [{ valor: "todas", nombre: "Todas" }, ...CATEGORIAS];
    return (
        <div className="filtros">
            {/* Un boton por opcion */}
            {opciones.map(({ valor, nombre }) => (
                <button
                    key={valor}
                    type="button"
                    // El boton elegido lleva tambien la clase "activo" (se ve resaltado)
                    className={valor === categoriaActual ? "filtro activo" : "filtro"}
                    // Al hacer clic, avisa a la pagina que categoria se eligio
                    onClick={() => alElegir(valor)}
                >
                    {nombre}
                </button>
            ))}
            {/* El buscador */}
            <div className="buscador">
                <label htmlFor="buscar">Buscar:</label>
                {/* value = lo que muestra el campo; onChange = cada letra que se escribe.
evento.target.value = el texto actual del campo */}
                <input
                    type="search"
                    id="buscar"
                    placeholder="Nombre del producto"
                    value={texto}
                    onChange={(evento) => alBuscar(evento.target.value)}
                />
            </div>
        </div>
    );
}
