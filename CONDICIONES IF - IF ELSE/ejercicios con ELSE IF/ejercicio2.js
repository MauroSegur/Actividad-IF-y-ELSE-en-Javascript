
let compra = 320000; // valor de compra
let descuento = 0;

/* Reglas:
< 100000 → 0%
100000 - 500000 → 10%
> 500000 → 20%
*/

if (compra < 100000) {
    descuento = 0;
} else if (compra >= 100000 && compra <= 500000) {
    descuento = 0.10;
} else {
    descuento = 0.20;
}

// Calcular precio final
let precioFinal = compra - (compra * descuento);

console.log("Precio final:", precioFinal);
