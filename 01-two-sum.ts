// ============================================================
// LeetCode #1 - Two Sum (Easy)
// https://leetcode.com/problems/two-sum/
// ============================================================
// PROBLEMA:
// Dado un arreglo de números y un objetivo (target),
// retorna los índices de los dos números que suman el target.
//
// EJEMPLO:
// Input:  nums = [2, 7, 11, 15], target = 9
// Output: [0, 1]  → porque nums[0] + nums[1] = 2 + 7 = 9
//
// ESTRATEGIA: HashMap (Mapa de complementos)
// Por cada número, calculo su complemento (target - num).
// Si el complemento ya está en el mapa, encontré la pareja.
// Si no, guardo el número actual con su índice en el mapa.
//
// COMPLEJIDAD:
// Tiempo: O(n) → recorro el arreglo una sola vez
// Espacio: O(n) → en el peor caso guardo n elementos en el mapa
// ============================================================

function twoSum(nums: number[], target: number): number[] {
  // Mapa: valor del número → su índice en el arreglo
  const map = new Map<number, number>();

  for (let i = 0; i < nums.length; i++) {
    const complement = target - nums[i];

    // ¿Ya vi el complemento antes?
    if (map.has(complement)) {
      return [map.get(complement)!, i];
    }

    // Si no, guardo el número actual
    map.set(nums[i], i);
  }

  // El problema garantiza que siempre hay solución
  return [];
}

// ── Tests manuales ──────────────────────────────────────────
console.log(twoSum([2, 7, 11, 15], 9));  // [0, 1]
console.log(twoSum([3, 2, 4], 6));        // [1, 2]
console.log(twoSum([3, 3], 6));           // [0, 1]
