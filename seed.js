// seed.js — datos iniciales para poblar la base de datos la primera vez que se corre el servidor.
// Es lo mismo que tenías en js/datos.js, pero ahora vive en el backend.

module.exports = [
  {
    id: "p001", nombre: "Hoodie Oversize Concrete", sku: "HD-CNC-001", marca: "URBN LAB",
    categoria: "unisex", subcategoria: "hoodies", precio: 899, precioOferta: 699,
    descripcion: "Hoodie oversize de algodón pesado (400 gsm), corte caído y bolsillo canguro. Pensado para capas.",
    material: "80% algodón, 20% poliéster", calificacion: 4.7, ventas: 132, etiquetas: ["nuevo", "oversize"],
    imagenes: ["https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=600", "https://images.unsplash.com/photo-1571945153237-4929e783af4a?w=600"],
    variantes: { colores: ["Negro", "Gris Concreto", "Crema"], tallas: ["CH", "M", "G", "XG"] },
    stock: { "Negro-CH": 5, "Negro-M": 8, "Negro-G": 6, "Negro-XG": 2, "Gris Concreto-CH": 3, "Gris Concreto-M": 7, "Gris Concreto-G": 4, "Gris Concreto-XG": 0, "Crema-CH": 4, "Crema-M": 5, "Crema-G": 3, "Crema-XG": 1 }
  },
  {
    id: "p002", nombre: "Playera Básica Heavyweight", sku: "PL-HW-002", marca: "URBN LAB",
    categoria: "hombre", subcategoria: "playeras", precio: 349, precioOferta: null,
    descripcion: "Playera de corte recto en algodón grueso, cuello redondo reforzado.",
    material: "100% algodón peinado", calificacion: 4.5, ventas: 210, etiquetas: ["basico"],
    imagenes: ["https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=600"],
    variantes: { colores: ["Blanco", "Negro", "Vino"], tallas: ["CH", "M", "G", "XG"] },
    stock: { "Blanco-CH": 10, "Blanco-M": 12, "Blanco-G": 9, "Blanco-XG": 4, "Negro-CH": 8, "Negro-M": 11, "Negro-G": 7, "Negro-XG": 3, "Vino-CH": 2, "Vino-M": 3, "Vino-G": 2, "Vino-XG": 0 }
  },
  {
    id: "p003", nombre: "Jeans Slim Vertex", sku: "JN-VX-003", marca: "Denim Co.",
    categoria: "hombre", subcategoria: "jeans", precio: 1199, precioOferta: 899,
    descripcion: "Jeans corte slim con mezclilla stretch, lavado medio.",
    material: "98% algodón, 2% elastano", calificacion: 4.3, ventas: 88, etiquetas: ["oferta"],
    imagenes: ["https://images.unsplash.com/photo-1542272604-787c3835535d?w=600"],
    variantes: { colores: ["Azul Medio", "Azul Oscuro"], tallas: ["28", "30", "32", "34", "36"] },
    stock: { "Azul Medio-28": 3, "Azul Medio-30": 6, "Azul Medio-32": 5, "Azul Medio-34": 4, "Azul Medio-36": 1, "Azul Oscuro-28": 2, "Azul Oscuro-30": 5, "Azul Oscuro-32": 6, "Azul Oscuro-34": 3, "Azul Oscuro-36": 0 }
  },
  {
    id: "p004", nombre: "Vestido Midi Solstice", sku: "VS-SL-004", marca: "Nôva",
    categoria: "mujer", subcategoria: "vestidos", precio: 999, precioOferta: null,
    descripcion: "Vestido midi de caída fluida, escote cruzado y manga larga entallada.",
    material: "95% viscosa, 5% elastano", calificacion: 4.8, ventas: 156, etiquetas: ["nuevo", "mas-vendido"],
    imagenes: ["https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=600"],
    variantes: { colores: ["Negro", "Terracota", "Verde Botella"], tallas: ["CH", "M", "G"] },
    stock: { "Negro-CH": 4, "Negro-M": 6, "Negro-G": 3, "Terracota-CH": 2, "Terracota-M": 4, "Terracota-G": 2, "Verde Botella-CH": 3, "Verde Botella-M": 3, "Verde Botella-G": 1 }
  },
  {
    id: "p005", nombre: "Blusa Satinada Aire", sku: "BL-ST-005", marca: "Nôva",
    categoria: "mujer", subcategoria: "blusas", precio: 599, precioOferta: 449,
    descripcion: "Blusa satinada de manga corta, cuello en V y caída ligera.",
    material: "100% poliéster satinado", calificacion: 4.4, ventas: 97, etiquetas: ["oferta"],
    imagenes: ["https://images.unsplash.com/photo-1485462537746-965f33f7f6a7?w=600"],
    variantes: { colores: ["Blanco", "Rosa Palo", "Negro"], tallas: ["CH", "M", "G"] },
    stock: { "Blanco-CH": 5, "Blanco-M": 5, "Blanco-G": 2, "Rosa Palo-CH": 3, "Rosa Palo-M": 4, "Rosa Palo-G": 1, "Negro-CH": 4, "Negro-M": 6, "Negro-G": 3 }
  },
  {
    id: "p006", nombre: "Sudadera Crop Halo", sku: "SD-HL-006", marca: "URBN LAB",
    categoria: "mujer", subcategoria: "sudaderas", precio: 749, precioOferta: null,
    descripcion: "Sudadera corta con cierre de cordón y bolsillo frontal.",
    material: "70% algodón, 30% poliéster", calificacion: 4.6, ventas: 74, etiquetas: ["nuevo"],
    imagenes: ["https://images.unsplash.com/photo-1509631179647-0177331693ae?w=600"],
    variantes: { colores: ["Lavanda", "Gris", "Negro"], tallas: ["CH", "M", "G"] },
    stock: { "Lavanda-CH": 3, "Lavanda-M": 4, "Lavanda-G": 2, "Gris-CH": 4, "Gris-M": 5, "Gris-G": 3, "Negro-CH": 5, "Negro-M": 6, "Negro-G": 4 }
  },
  {
    id: "p007", nombre: "Gorra Curva Signature", sku: "GR-SG-007", marca: "URBN LAB",
    categoria: "unisex", subcategoria: "gorras", precio: 399, precioOferta: null,
    descripcion: "Gorra de ala curva con bordado 3D y ajuste trasero.",
    material: "100% algodón", calificacion: 4.2, ventas: 203, etiquetas: ["mas-vendido"],
    imagenes: ["https://images.unsplash.com/photo-1588850561407-ed78c282e89b?w=600"],
    variantes: { colores: ["Negro", "Beige", "Azul Marino"], tallas: ["Única"] },
    stock: { "Negro-Única": 20, "Beige-Única": 15, "Azul Marino-Única": 12 }
  },
  {
    id: "p008", nombre: "Mochila Urban Carry", sku: "MC-UC-008", marca: "URBN LAB",
    categoria: "unisex", subcategoria: "mochilas", precio: 1099, precioOferta: 899,
    descripcion: "Mochila resistente al agua con compartimento para laptop de 15\".",
    material: "Poliéster ripstop", calificacion: 4.9, ventas: 65, etiquetas: ["oferta", "nuevo"],
    imagenes: ["https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=600"],
    variantes: { colores: ["Negro", "Verde Olivo"], tallas: ["Única"] },
    stock: { "Negro-Única": 18, "Verde Olivo-Única": 9 }
  },
  {
    id: "p009", nombre: "Chamarra Bomber Nightfall", sku: "CH-NF-009", marca: "Denim Co.",
    categoria: "hombre", subcategoria: "chamarras", precio: 1499, precioOferta: null,
    descripcion: "Chamarra bomber acolchada, forro interior térmico y puños de rib.",
    material: "Exterior nylon, relleno sintético", calificacion: 4.6, ventas: 41, etiquetas: ["nuevo"],
    imagenes: ["https://images.unsplash.com/photo-1551028719-00167b16eac5?w=600"],
    variantes: { colores: ["Negro", "Verde Militar"], tallas: ["CH", "M", "G", "XG"] },
    stock: { "Negro-CH": 2, "Negro-M": 4, "Negro-G": 3, "Negro-XG": 1, "Verde Militar-CH": 1, "Verde Militar-M": 3, "Verde Militar-G": 2, "Verde Militar-XG": 0 }
  },
  {
    id: "p010", nombre: "Falda Plisada Echo", sku: "FD-EC-010", marca: "Nôva",
    categoria: "mujer", subcategoria: "faldas", precio: 649, precioOferta: null,
    descripcion: "Falda midi plisada de cintura alta con forro interior.",
    material: "100% poliéster", calificacion: 4.1, ventas: 39, etiquetas: [],
    imagenes: ["https://images.unsplash.com/photo-1583496661160-fb5886a13d77?w=600"],
    variantes: { colores: ["Negro", "Camel"], tallas: ["CH", "M", "G"] },
    stock: { "Negro-CH": 3, "Negro-M": 4, "Negro-G": 2, "Camel-CH": 2, "Camel-M": 3, "Camel-G": 1 }
  },
  {
    id: "p011", nombre: "Pants Jogger Flow", sku: "PT-FL-011", marca: "URBN LAB",
    categoria: "unisex", subcategoria: "pants", precio: 799, precioOferta: 649,
    descripcion: "Jogger con puño elástico, bolsillos laterales y cordón ajustable.",
    material: "60% algodón, 40% poliéster", calificacion: 4.5, ventas: 118, etiquetas: ["oferta"],
    imagenes: ["https://images.unsplash.com/photo-1552902865-b72c031ac5ea?w=600"],
    variantes: { colores: ["Negro", "Gris", "Beige"], tallas: ["CH", "M", "G", "XG"] },
    stock: { "Negro-CH": 6, "Negro-M": 8, "Negro-G": 5, "Negro-XG": 2, "Gris-CH": 4, "Gris-M": 6, "Gris-G": 4, "Gris-XG": 1, "Beige-CH": 3, "Beige-M": 4, "Beige-G": 2, "Beige-XG": 0 }
  },
  {
    id: "p012", nombre: "Suéter Trenzado Alder", sku: "SW-AL-012", marca: "Nôva",
    categoria: "mujer", subcategoria: "sueteres", precio: 849, precioOferta: null,
    descripcion: "Suéter de punto trenzado, cuello redondo y manga larga.",
    material: "50% acrílico, 30% algodón, 20% lana", calificacion: 4.7, ventas: 52, etiquetas: ["nuevo"],
    imagenes: ["https://images.unsplash.com/photo-1576871337622-98d48d1cf531?w=600"],
    variantes: { colores: ["Crema", "Vino", "Gris"], tallas: ["CH", "M", "G"] },
    stock: { "Crema-CH": 3, "Crema-M": 4, "Crema-G": 2, "Vino-CH": 2, "Vino-M": 3, "Vino-G": 1, "Gris-CH": 4, "Gris-M": 5, "Gris-G": 2 }
  }
];
