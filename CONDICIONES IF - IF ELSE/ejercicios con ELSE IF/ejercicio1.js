
let nota = 3.7; // Nota 

/* Rango de calificaciones:
A → 4.0 a 5.0
B → 3.5 a 3.9
C → 3.0 a 3.4
D → menor a 2.9
*/

if (nota >= 4.0 && nota <= 5.0) {
    console.log("Calificación: A");
} else if (nota >= 3.5 && nota < 4.0) {
    console.log("Calificación: B");
} else if (nota >= 3.0 && nota < 3.5) {
    console.log("Calificación: C");
} else {
    console.log("Calificación: D");
}
