// ============================================================
// LeetCode #70 - Climbing Stairs (Easy)
// https://leetcode.com/problems/climbing-stairs/
// ============================================================
// PROBLEMA:
// Estás subiendo una escalera con n peldaños.
// Cada vez puedes subir 1 o 2 peldaños.
// ¿De cuántas formas distintas puedes llegar al tope?
//
// EJEMPLO:
// Input:  n = 2 → Output: 2   (1+1 ó 2)
// Input:  n = 3 → Output: 3   (1+1+1 ó 1+2 ó 2+1)
// Input:  n = 4 → Output: 5   (1+1+1+1 ó 1+1+2 ó 1+2+1 ó 2+1+1 ó 2+2)
//
// ESTRATEGIA: Programación Dinámica (igual a Fibonacci)
// Para llegar al peldaño n, pude venir desde n-1 (doy 1 paso)
// o desde n-2 (doy 2 pasos). Entonces:
//   formas(n) = formas(n-1) + formas(n-2)
// ¡Es exactamente la secuencia de Fibonacci!
//
// Optimización: no necesito guardar todo el arreglo,
// solo los dos valores anteriores.
//
// COMPLEJIDAD:
// Tiempo: O(n) → un solo loop
// Espacio: O(1) → solo dos variables
// ============================================================

function climbStairs(n: number): number {
  if (n <= 2) return n;

  let prev2 = 1; // formas de llegar al peldaño 1
  let prev1 = 2; // formas de llegar al peldaño 2

  for (let i = 3; i <= n; i++) {
    const current = prev1 + prev2;
    prev2 = prev1;
    prev1 = current;
  }

  return prev1;
}

// ── Tests manuales ──────────────────────────────────────────
console.log(climbStairs(1));  // 1
console.log(climbStairs(2));  // 2
console.log(climbStairs(3));  // 3
console.log(climbStairs(4));  // 5
console.log(climbStairs(5));  // 8
console.log(climbStairs(10)); // 89
