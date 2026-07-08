// db.js — nuestra "base de datos" ahora es un archivo JSON en disco (tienda.json),
// leído y escrito con el módulo `fs` de Node. No usa SQL, pero cumple lo importante:
// los datos persisten en un archivo real, sobreviven a reinicios del servidor, y
// cualquier cambio (como bajar el stock) se guarda de verdad en disco.
//
// (Cambiamos de SQLite a esto porque SQLite en Windows a veces requiere instalar
// herramientas de compilación como Python y Visual Studio Build Tools. Cuando quieras
// dar el salto a una base de datos SQL real, este mismo diseño se traduce directo.)

const fs = require("fs");
const path = require("path");
const seed = require("./seed");

const ARCHIVO_PRODUCTOS = path.join(__dirname, "productos.json");
const ARCHIVO_PEDIDOS = path.join(__dirname, "pedidos.json");

// Si el archivo no existe todavía (primera vez que corres el servidor), lo creamos con el seed
if (!fs.existsSync(ARCHIVO_PRODUCTOS)) {
  fs.writeFileSync(ARCHIVO_PRODUCTOS, JSON.stringify(seed, null, 2));
  console.log(`Base de datos creada (productos.json) con ${seed.length} productos.`);
}
if (!fs.existsSync(ARCHIVO_PEDIDOS)) {
  fs.writeFileSync(ARCHIVO_PEDIDOS, JSON.stringify([], null, 2));
}

function leerProductos() {
  return JSON.parse(fs.readFileSync(ARCHIVO_PRODUCTOS, "utf-8"));
}

function guardarProductos(productos) {
  fs.writeFileSync(ARCHIVO_PRODUCTOS, JSON.stringify(productos, null, 2));
}

function leerPedidos() {
  return JSON.parse(fs.readFileSync(ARCHIVO_PEDIDOS, "utf-8"));
}

function guardarPedido(pedido) {
  const pedidos = leerPedidos();
  pedidos.push(pedido);
  fs.writeFileSync(ARCHIVO_PEDIDOS, JSON.stringify(pedidos, null, 2));
}

module.exports = { leerProductos, guardarProductos, leerPedidos, guardarPedido };
