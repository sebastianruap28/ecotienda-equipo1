// =============================================================
// crearBd.js: crea la base de datos a partir de datos/tienda.sql
// QUE hace: lee el archivo SQL y lo ejecuta en datos/tienda.db
// PARA QUE: que cualquiera cree la base con un solo comando,
// sin subir el archivo .db a GitHub.
// Se ejecuta con: npm run crear-bd
// =============================================================
// readFileSync: lee un archivo completo como texto (node:fs viene con Node.js)
import { readFileSync } from "node:fs";
// DatabaseSync: la base de datos SQLite que ya trae Node.js (no hay que instalarla)
import { DatabaseSync } from "node:sqlite";
// Las rutas de los dos archivos, contando desde ESTE archivo (api/src/).
// ".." sube de src/ a api/, y de ahi entra a datos/.
// Asi funciona sin importar desde que carpeta se ejecute el comando
const archivoSql = new URL("../datos/tienda.sql", import.meta.url);
const archivoBd = new URL("../datos/tienda.db", import.meta.url);
// Lee el script SQL como texto ("utf8" = con tildes y enes)
const sql = readFileSync(archivoSql, "utf8");
// Abre la base de datos. Si el archivo tienda.db no existe, lo crea
const bd = new DatabaseSync(archivoBd);
// exec: ejecuta todo el script: borra las tablas, las crea y carga los productos
bd.exec(sql);
// Cuenta los productos que quedaron, para comprobar que funciono.
// prepare: prepara una consulta; get: la ejecuta y trae UNA fila
const fila = bd.prepare("SELECT COUNT(*) AS total FROM productos").get();
// Muestra el resultado en la terminal
console.log(`Base de datos creada en datos/tienda.db con ${fila.total} productos.`);
// Cierra la base de datos
bd.close();