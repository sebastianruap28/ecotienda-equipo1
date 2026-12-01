// =============================================================
// app/admin/page.js: la pagina de ADMINISTRACION (direccion /admin)
// QUE hace: un formulario para crear productos (POST), una tabla
// para borrarlos (DELETE) y la lista de pedidos guardados (GET).
// PARA QUE: manejar la tienda sin tocar el codigo: los cambios
// quedan guardados en la base de datos.
// =============================================================

// "use client" = corre en el navegador
"use client";

import { useState, useEffect } from "react";
import Encabezado from "@/components/Encabezado";
// Las funciones de la API que usa esta pagina
import { obtenerProductos, crearProducto, eliminarProducto, obtenerPedidos } from "@/lib/api";
import { CATEGORIAS, pesos, nombreCategoria } from "@/lib/formato";

// El formulario vacio: un objeto con un campo por dato del producto
const FORMULARIO_VACIO = { nombre: "", categoria: "iluminacion", precio: "", wattsAntes: "", wattsDespues: "", horasDia: "" };

export default function Admin() {
    // --- ESTADO ---
    const [productos, setProductos] = useState([]);
    const [pedidos, setPedidos] = useState([]);
    // Lo que se va escribiendo en el formulario
    const [formulario, setFormulario] = useState(FORMULARIO_VACIO);
    // El mensaje: { tipo: "exito" | "error", texto }
    const [mensaje, setMensaje] = useState(null);
    // El error de conexion con la API
    const [error, setError] = useState("");

    // cargar: trae los productos y los pedidos de la API
    async function cargar() {
        try {
            // Promise.all = hace las dos peticiones a la vez y espera las dos
            const [listaProductos, listaPedidos] = await Promise.all([obtenerProductos(), obtenerPedidos()]);
            setProductos(listaProductos);
            setPedidos(listaPedidos);
            setError("");
        } catch {
            setError("No se pudo conectar con la API. Revise que esté prendida: npm run dev en la carpeta api.");
        }
    }

    // EFECTO: carga los datos una vez, al abrir la pagina ([] = solo al inicio)
    useEffect(() => {
        cargar();
    }, []);

    // cambiar: se ejecuta en cada letra que se escribe en cualquier campo.
    // evento.target = el campo; name = cual dato es; value = lo escrito
    function cambiar(evento) {
        // DESESTRUCTURACION del campo
        const { name, value } = evento.target;
        // Copia el formulario y cambia solo ese dato. [name] = la propiedad que se llama como el campo
        setFormulario({ ...formulario, [name]: value });
    }

    // guardar: envia el formulario a la API con POST
    async function guardar(evento) {
        // Que el formulario no recargue la pagina
        evento.preventDefault();
        try {
            // Los campos de numero llegan como texto ("9500"): Number los convierte en numeros
            const nuevo = await crearProducto({
                ...formulario,
                precio: Number(formulario.precio),
                wattsAntes: Number(formulario.wattsAntes),
                wattsDespues: Number(formulario.wattsDespues),
                horasDia: Number(formulario.horasDia),
            });
            // 201: muestra el exito, vacia el formulario y recarga la tabla
            setMensaje({ tipo: "exito", texto: `Producto #${nuevo.id} "${nuevo.nombre}" creado.` });
            setFormulario(FORMULARIO_VACIO);
            cargar();
        } catch (e) {
            // 400: la API devolvio los errores de validacion
            setMensaje({ tipo: "error", texto: e.message });
        }
    }

    // borrar: elimina un producto con DELETE, despues de preguntar
    async function borrar({ id, nombre }) {
        // confirm = ventana de Aceptar / Cancelar del navegador
        if (!window.confirm(`¿Borrar el producto "${nombre}"?`)) {
            return;
        }
        try {
            await eliminarProducto(id);
            setMensaje({ tipo: "exito", texto: `Producto #${id} eliminado.` });
            cargar();
        } catch (e) {
            setMensaje({ tipo: "error", texto: e.message });
        }
    }

    return (
        <>
            <Encabezado
                titulo="Administración"
                subtitulo="Crear y borrar productos, y ver los pedidos guardados en la base de datos."
                paginaActual="/admin"
            />

            <main>
                {error && <p className="error">{error}</p>}
                {mensaje && <p className={mensaje.tipo === "exito" ? "aviso" : "error"}>{mensaje.texto}</p>}

                {/* --- Formulario para crear un producto (POST) --- */}
                <section className="panel">
                    <h2>Crear un producto</h2>
                    <form className="formulario" onSubmit={guardar}>
                        <div>
                            <label htmlFor="nombre">Nombre</label>
                            {/* name = el nombre del dato; value viene del estado; onChange lo actualiza */}
                            <input id="nombre" name="nombre" className="campo" value={formulario.nombre} onChange={cambiar} />
                        </div>
                        <div>
                            <label htmlFor="categoria">Categoría</label>
                            <select id="categoria" name="categoria" className="campo" value={formulario.categoria} onChange={cambiar}>
                                {CATEGORIAS.map(({ valor, nombre }) => (
                                    <option key={valor} value={valor}>{nombre}</option>
                                ))}
                            </select>
                        </div>
                        <div>
                            <label htmlFor="precio">Precio (pesos)</label>
                            <input id="precio" name="precio" type="number" className="campo" value={formulario.precio} onChange={cambiar} />
                        </div>
                        <div>
                            <label htmlFor="horasDia">Horas de uso al día</label>
                            <input id="horasDia" name="horasDia" type="number" step="0.5" className="campo" value={formulario.horasDia} onChange={cambiar} />
                        </div>
                        <div>
                            <label htmlFor="wattsAntes">Potencia del equipo que reemplaza (W)</label>
                            <input id="wattsAntes" name="wattsAntes" type="number" className="campo" value={formulario.wattsAntes} onChange={cambiar} />
                        </div>
                        <div>
                            <label htmlFor="wattsDespues">Potencia del equipo nuevo (W)</label>
                            <input id="wattsDespues" name="wattsDespues" type="number" className="campo" value={formulario.wattsDespues} onChange={cambiar} />
                        </div>
                        <div>
                            <button type="submit" className="boton">Guardar producto</button>
                        </div>
                    </form>
                </section>

                {/* --- Tabla de productos con el boton para borrar (DELETE) --- */}
                <section className="panel">
                    <h2>Productos ({productos.length})</h2>
                    <div className="tabla-contenedor">
                        <table className="tabla">
                            <thead>
                                <tr>
                                    <th>Id</th>
                                    <th>Nombre</th>
                                    <th>Categoría</th>
                                    <th>Precio</th>
                                    <th>Ahorro al mes</th>
                                    <th></th>
                                </tr>
                            </thead>
                            <tbody>
                                {/* Una fila por producto */}
                                {productos.map((producto) => (
                                    <tr key={producto.id}>
                                        <td>{producto.id}</td>
                                        <td>{producto.nombre}</td>
                                        <td>{nombreCategoria(producto.categoria)}</td>
                                        <td>{pesos(producto.precio)}</td>
                                        <td>{pesos(producto.ahorroPesosMes)}</td>
                                        <td>
                                            <button type="button" className="boton boton-peligro" onClick={() => borrar(producto)}>
                                                Borrar
                                            </button>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </section>

                {/* --- Los pedidos guardados (GET /api/pedidos) --- */}
                <section className="panel">
                    <h2>Pedidos ({pedidos.length})</h2>
                    {pedidos.length === 0 && <p>Todavía no hay pedidos.</p>}
                    <div className="tabla-contenedor">
                        <table className="tabla">
                            <thead>
                                <tr>
                                    <th>N.º</th>
                                    <th>Cliente</th>
                                    <th>Fecha</th>
                                    <th>Productos</th>
                                    <th>Total</th>
                                </tr>
                            </thead>
                            <tbody>
                                {pedidos.map(({ id, cliente, fecha, total, productos: lineas }) => (
                                    <tr key={id}>
                                        <td>{id}</td>
                                        <td>{cliente}</td>
                                        {/* new Date(fecha).toLocaleString = la fecha en formato colombiano */}
                                        <td>{new Date(fecha).toLocaleString("es-CO")}</td>
                                        {/* join(", ") = une la lista en un texto separado por comas */}
                                        <td>{lineas.map((l) => `${l.cantidad} × ${l.nombre}`).join(", ")}</td>
                                        <td>{pesos(total)}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </section>
            </main>
        </>
    );
}