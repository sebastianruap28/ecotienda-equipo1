// =============================================================
// CAPA 3 · REPOSITORIO: conexion.js
// QUE hace: abre la base de datos UNA sola vez y la comparte
// con los dos repositorios (productos y pedidos).
// PARA QUE: no abrir el archivo .db en cada consulta.
// =============================================================
// DatabaseSync: la base de datos SQLite que trae Node.js
import { DatabaseSync } from "node:sqlite";
// Abre el archivo de la base de datos. ".." sube de repositorios/ a src/,
// el otro ".." sube a api/, y de ahi entra a datos/.
// Queda abierta mientras la API esta prendida.
// export = los repositorios la pueden importar
export const bd = new DatabaseSync(new URL("../../datos/tienda.db", import.meta.url));