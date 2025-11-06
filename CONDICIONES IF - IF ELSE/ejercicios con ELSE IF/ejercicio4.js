
let peso = 70;      
let altura = 1.72; 

// Fórmula del IMC
let imc = peso / (altura * altura);

console.log("Tu IMC es:", imc.toFixed(1)); // Redondeado a 1 decimal

// Clasificación de pesos
if (imc < 18.5) {
    console.log("Clasificación: Bajo peso");
} else if (imc >= 18.5 && imc <= 24.9) {
    console.log("Clasificación: Peso normal");
} else if (imc >= 25 && imc <= 29.9) {
    console.log("Clasificación: Sobrepeso");
} else {
    console.log("Clasificación: Obesidad");
}
