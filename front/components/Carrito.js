// =============================================================
// components/Carrito.js: el carrito de compras
// QUE hace: muestra los productos agregados, el total, el ahorro al
// mes, en cuantos meses se paga la compra, y el formulario para
// confirmar el pedido con el nombre del cliente.
// PARA QUE: separar el carrito del resto del catalogo.
// =============================================================
// "use client" = corre en el navegador: usa estado y eventos
"use client";
// useState: la memoria de un componente (aqui, el nombre del cliente)
import { useState } from "react";
// La funcion para escribir pesos
import { pesos } from "@/lib/formato";
// Carrito recibe 5 PROPS (desestructuradas):
// items = [ { producto, cantidad } ]; alVaciar y alConfirmar = funciones de la pagina;
// mensaje = el texto de exito o de error; enviando = true mientras se guarda el pedido
export default function Carrito({ items, alVaciar, alConfirmar, mensaje, enviando }) {
    // ESTADO: el nombre que se escribe. cliente = el valor; setCliente = la funcion que lo cambia
    const [cliente, setCliente] = useState("");
    // ACUMULADORES con reduce: recorre los items y va sumando.
    // reduce((suma, item) => ..., 0) = empieza en 0 y en cada item suma algo
    const total = items.reduce((suma, { producto, cantidad }) => suma + producto.precio * cantidad, 0);
    const ahorroMes = items.reduce((suma, { producto, cantidad }) => suma + producto.ahorroPesosMes * cantidad,
        0);
    // Cuantos productos hay en total (sumando las cantidades)
    const unidades = items.reduce((suma, { cantidad }) => suma + cantidad, 0);
    // confirmar: se ejecuta al enviar el formulario
    function confirmar(evento) {
        // preventDefault = que el formulario no recargue la pagina
        evento.preventDefault();
        // Le pasa el nombre a la pagina, que hace el POST a la API
        alConfirmar(cliente);
    }
    return (
        <aside className="carrito">
            <h2>Carrito ({unidades})</h2>
            {/* Si no hay items, un mensaje; si hay, la lista. && = "si se cumple, muestra esto" */}
            {items.length === 0 && <p>El carrito está vacío.</p>}
            <ul className="lista-carrito">
                {items.map(({ producto, cantidad }) => (
                    <li key={producto.id}>
                        {cantidad} × {producto.nombre}: {pesos(producto.precio * cantidad)}
                    </li>
                ))}
            </ul>
            {/* El resumen solo se muestra si hay algo en el carrito */}
            {items.length > 0 && (
                <>
                    <p className="total">Total: {pesos(total)}</p>
                    <p>
                        Ahorra {pesos(ahorroMes)} al mes: la compra se paga sola en{" "}
                        {Math.ceil(total / ahorroMes)} meses.
                    </p>
                    {/* El formulario para confirmar el pedido */}
                    <form onSubmit={confirmar}>
                        <label htmlFor="cliente">Su nombre</label>
                        <input
                            id="cliente"
                            className="campo"
                            value={cliente}
                            // Cada letra que se escribe actualiza el estado
                            onChange={(evento) => setCliente(evento.target.value)}
                            required
                        />
                        {/* disabled = el boton no se puede oprimir mientras se guarda */}
                        <button type="submit" className="boton" disabled={enviando}>
                            {enviando ? "Guardando..." : "Confirmar pedido"}
                        </button>
                        <button type="button" className="boton boton-secundario" onClick={alVaciar}>
                            Vaciar carrito
                        </button>
                    </form>
                </>
            )}
            {/* El mensaje: verde si salio bien, rojo si hubo error */}
            {mensaje && <p className={mensaje.tipo === "exito" ? "aviso" : "error"}>{mensaje.texto}</p>}
        </aside>
    );
}