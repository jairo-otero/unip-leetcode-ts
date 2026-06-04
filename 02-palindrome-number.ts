// ============================================================
// LeetCode #9 - Palindrome Number (Easy)
// https://leetcode.com/problems/palindrome-number/
// ============================================================
// PROBLEMA:
// Determinar si un número entero es palíndromo.
// Un palíndromo se lee igual de izquierda a derecha que al revés.
//
// EJEMPLO:
// Input:  121  → Output: true   (121 → 121)
// Input:  -121 → Output: false  (negativos no son palíndromos)
// Input:  10   → Output: false  (010 ≠ 10)
//
// ESTRATEGIA: Invertir la mitad del número
// En vez de convertir a string, invierto solo la mitad derecha
// del número y la comparo con la mitad izquierda.
// Esto evita problemas de overflow con números grandes.
//
// COMPLEJIDAD:
// Tiempo: O(log n) → divido el número entre 10 en cada paso
// Espacio: O(1)    → solo uso variables enteras
// ============================================================

function isPalindrome(x: number): boolean {
  // Casos base: negativos y números que terminan en 0 (excepto 0)
  if (x < 0 || (x % 10 === 0 && x !== 0)) return false;

  let reversed = 0;
  let num = x;

  // Invierto solo la mitad derecha
  // Paro cuando la mitad izquierda sea <= mitad derecha invertida
  while (num > reversed) {
    reversed = reversed * 10 + (num % 10); // tomo el último dígito
    num = Math.floor(num / 10);            // elimino el último dígito
  }

  // Para longitud par:  num === reversed       (1221 → 12 === 12)
  // Para longitud impar: num === Math.floor(reversed/10)  (121 → 1 === 1)
  return num === reversed || num === Math.floor(reversed / 10);
}

// ── Tests manuales ──────────────────────────────────────────
console.log(isPalindrome(121));   // true
console.log(isPalindrome(-121));  // false
console.log(isPalindrome(10));    // false
console.log(isPalindrome(0));     // true
console.log(isPalindrome(1221));  // true
