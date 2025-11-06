
let precioOriginal = 100000; // Precio del producto
let tieneMembresia = true;   // true = sí tiene, false = no tiene
let precioFinal;

// Si tiene membresía, aplica 15% de descuento
if (tieneMembresia === true) {
    precioFinal = precioOriginal * 0.85; // Restar 15%
} else {
    precioFinal = precioOriginal; // Precio sin cambios
}

console.log("El precio final es:", precioFinal);
