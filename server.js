// server.js — el backend. Corre aparte de tu página web y expone una API
// (un conjunto de URLs) que la página consulta para obtener datos reales.

const express = require("express");
const cors = require("cors");
const { leerProductos, guardarProductos, guardarPedido } = require("./db");

const app = express();
const PUERTO = 3000;

app.use(cors());          // permite que Live Server (otro puerto) le hable a este servidor
app.use(express.json());  // permite leer JSON en el body de las peticiones POST

// GET /api/productos — devuelve todos los productos
app.get("/api/productos", (req, res) => {
  res.json(leerProductos());
});

// GET /api/productos/:id — devuelve un solo producto
app.get("/api/productos/:id", (req, res) => {
  const producto = leerProductos().find((p) => p.id === req.params.id);
  if (!producto) return res.status(404).json({ error: "Producto no encontrado" });
  res.json(producto);
});

// POST /api/pedidos — recibe { items: [{productoId, color, talla, cantidad}] }
// valida existencias, descuenta el inventario real y guarda el pedido.
app.post("/api/pedidos", (req, res) => {
  const { items } = req.body;
  if (!Array.isArray(items) || items.length === 0) {
    return res.status(400).json({ error: "El pedido no tiene productos" });
  }

  const productos = leerProductos();

  // 1. Validar que haya existencias suficientes de TODO antes de descontar nada
  for (const item of items) {
    const producto = productos.find((p) => p.id === item.productoId);
    if (!producto) return res.status(404).json({ error: `Producto ${item.productoId} no existe` });

    const clave = `${item.color}-${item.talla}`;
    const disponible = producto.stock[clave] ?? 0;

    if (disponible < item.cantidad) {
      return res.status(400).json({
        error: `Sin existencias suficientes de "${producto.nombre}" (${item.color}, ${item.talla}). Disponible: ${disponible}`
      });
    }
  }

  // 2. Ya validado todo, ahora sí descontamos y calculamos el total
  let total = 0;
  for (const item of items) {
    const producto = productos.find((p) => p.id === item.productoId);
    const clave = `${item.color}-${item.talla}`;
    producto.stock[clave] -= item.cantidad;
    producto.ventas += item.cantidad;
    const precio = producto.precioOferta ?? producto.precio;
    total += precio * item.cantidad;
  }

  guardarProductos(productos); // persiste el inventario actualizado en productos.json
  guardarPedido({ fecha: new Date().toISOString(), items, total, estado: "pagado" });

  res.json({ ok: true, mensaje: "Pedido confirmado y stock actualizado", total });
});

app.listen(PUERTO, () => {
  console.log(`Servidor de la tienda corriendo en http://localhost:${PUERTO}`);
});
