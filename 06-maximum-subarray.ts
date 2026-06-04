// ============================================================
// LeetCode #53 - Maximum Subarray (Medium)
// https://leetcode.com/problems/maximum-subarray/
// ============================================================
// PROBLEMA:
// Dado un arreglo de enteros (puede haber negativos),
// encuentra el subarreglo contiguo con la suma más grande
// y retorna esa suma.
//
// EJEMPLO:
// Input:  [-2, 1, -3, 4, -1, 2, 1, -5, 4]
// Output: 6  → el subarreglo [4, -1, 2, 1] suma 6
//
// ESTRATEGIA: Algoritmo de Kadane
// Recorro el arreglo manteniendo la suma del subarreglo actual.
// Si la suma actual se vuelve negativa, la reseteo a 0
// (no tiene sentido arrastrar una suma negativa).
// Voy guardando la suma máxima vista hasta ahora.
//
// COMPLEJIDAD:
// Tiempo: O(n) → una sola pasada
// Espacio: O(1) → solo variables de control
// ============================================================

function maxSubArray(nums: number[]): number {
  let currentSum = nums[0];  // suma del subarreglo actual
  let maxSum = nums[0];      // mejor suma encontrada

  for (let i = 1; i < nums.length; i++) {
    // ¿Conviene empezar un nuevo subarreglo desde aquí
    // o extender el subarreglo actual?
    currentSum = Math.max(nums[i], currentSum + nums[i]);
    maxSum = Math.max(maxSum, currentSum);
  }

  return maxSum;
}

// ── Tests manuales ──────────────────────────────────────────
console.log(maxSubArray([-2, 1, -3, 4, -1, 2, 1, -5, 4])); // 6
console.log(maxSubArray([1]));                               // 1
console.log(maxSubArray([5, 4, -1, 7, 8]));                 // 23
console.log(maxSubArray([-1, -2, -3]));                     // -1
