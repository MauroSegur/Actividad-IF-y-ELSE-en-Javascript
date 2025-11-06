
let talla = "M"; 

/* Equivalencias:
S  → Pequeña (36-38)
M  → Mediana (40-42)
L  → Grande (44-46)
XL → Extra grande (48-50)
*/

if (talla === "S") {
    console.log("Talla pequeña (36-38)");
} else if (talla === "M") {
    console.log("Talla mediana (40-42)");
} else if (talla === "L") {
    console.log("Talla grande (44-46)");
} else if (talla === "XL") {
    console.log("Talla extra grande (48-50)");
} else {
    console.log("Talla no válida");
}
