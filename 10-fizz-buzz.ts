// ============================================================
// LeetCode #412 - Fizz Buzz (Easy)
// https://leetcode.com/problems/fizz-buzz/
// ============================================================
// PROBLEMA:
// Dado un entero n, retorna un arreglo de strings de 1 a n donde:
// - Si el número es múltiplo de 3 y 5 → "FizzBuzz"
// - Si el número es múltiplo de 3     → "Fizz"
// - Si el número es múltiplo de 5     → "Buzz"
// - En cualquier otro caso            → el número como string
//
// EJEMPLO:
// Input:  n = 5
// Output: ["1", "2", "Fizz", "4", "Buzz"]
//
// Input:  n = 15
// Output: ["1","2","Fizz","4","Buzz","Fizz","7","8","Fizz",
//          "Buzz","11","Fizz","13","14","FizzBuzz"]
//
// ESTRATEGIA: Loop simple con condicionales
// El orden importa: primero verifico FizzBuzz (divisible por 15),
// luego Fizz (por 3), luego Buzz (por 5).
//
// COMPLEJIDAD:
// Tiempo: O(n) → proceso cada número una vez
// Espacio: O(n) → el arreglo resultado tiene n elementos
// ============================================================

function fizzBuzz(n: number): string[] {
  const result: string[] = [];

  for (let i = 1; i <= n; i++) {
    if (i % 15 === 0) {
      result.push("FizzBuzz");
    } else if (i % 3 === 0) {
      result.push("Fizz");
    } else if (i % 5 === 0) {
      result.push("Buzz");
    } else {
      result.push(String(i));
    }
  }

  return result;
}

// ── Tests manuales ──────────────────────────────────────────
console.log(fizzBuzz(5));
// ["1", "2", "Fizz", "4", "Buzz"]

console.log(fizzBuzz(15));
// ["1","2","Fizz","4","Buzz","Fizz","7","8","Fizz","Buzz","11","Fizz","13","14","FizzBuzz"]

console.log(fizzBuzz(1));
// ["1"]
