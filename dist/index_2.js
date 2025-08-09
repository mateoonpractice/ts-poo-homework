"use strict";
class Calculadora {
    sumar(a, b) {
        return a + b;
    }
    restar(a, b) {
        return a - b;
    }
    multiplicar(a, b) {
        return a * b;
    }
    dividir(a, b) {
        if (b === 0) {
            throw new Error("No se puede dividir por cero.");
        }
        return a / b;
    }
    potencia(base, exponente) {
        return Math.pow(base, exponente);
    }
    factorial(n) {
        if (n < 0) {
            throw new Error("No existe el factorial de un número negativo.");
        }
        if (n === 0 || n === 1) {
            return 1;
        }
        let resultado = 1;
        for (let i = 2; i <= n; i++) {
            resultado *= i;
        }
        return resultado;
    }
}
// Ejemplo de uso
const calc = new Calculadora();
console.log("Suma:", calc.sumar(2, 3));
console.log("Resta:", calc.restar(5, 2));
console.log("Multiplicación:", calc.multiplicar(3, 4));
console.log("División:", calc.dividir(10, 2));
console.log("Potencia:", calc.potencia(2, 3));
console.log("Factorial:", calc.factorial(5));
//# sourceMappingURL=index_2.js.map