// =============================================================
// components/TarjetaProducto.js: la tarjeta de un producto
// QUE hace: muestra la categoria, el nombre, el precio y el ahorro
// de UN producto, con el boton "Agregar al carrito".
// PARA QUE: el catalogo dibuja una tarjeta igual por cada producto.
// =============================================================
// "use client" = este componente corre en el navegador (tiene un boton con onClick)
"use client";
// Las funciones para mostrar los datos
import { pesos, nombreCategoria } from "@/lib/formato";
// TarjetaProducto recibe dos PROPS (desestructuradas):
// producto = el objeto que llego de la API; alAgregar = la funcion que se ejecuta al hacer clic
export default function TarjetaProducto({ producto, alAgregar }) {
    // DESESTRUCTURACION del producto: saca sus datos en variables con el mismo nombre
    const { nombre, categoria, precio, wattsAntes, wattsDespues, horasDia, ahorroKwhMes, ahorroPesosMes } =
        producto;
    return (
        <article className="tarjeta">
            <span className="categoria">{nombreCategoria(categoria)}</span>
            <h3>{nombre}</h3>
            {/* Condicional en JSX: condicion ? esto : aquello */}
            <p>
                {wattsDespues === 0
                    ? `Reemplaza un equipo de ${wattsAntes} W, usado ${horasDia} h al día, y no gasta energía de
la red.`
                    : `Reemplaza un equipo de ${wattsAntes} W por uno de ${wattsDespues} W, usado ${horasDia} h
al día.`}
            </p>
            <p className="precio">{pesos(precio)}</p>
            {/* El ahorro lo calculo la API (capa de servicios): aqui solo se muestra */}
            <p>
                Ahorra <span className="ahorro">{ahorroKwhMes} kWh</span> (
                <span className="ahorro">{pesos(ahorroPesosMes)}</span>) al mes.
            </p>
            {/* onClick: al hacer clic llama a alAgregar con este producto. () => = funcion flecha */}
            <button type="button" className="boton" onClick={() => alAgregar(producto)}>
                Agregar al carrito
            </button>
        </article>
    );
}
