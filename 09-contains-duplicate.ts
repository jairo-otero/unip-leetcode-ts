// ============================================================
// LeetCode #217 - Contains Duplicate (Easy)
// https://leetcode.com/problems/contains-duplicate/
// ============================================================
// PROBLEMA:
// Dado un arreglo de enteros, retorna true si algún valor
// aparece al menos dos veces. Retorna false si todos son únicos.
//
// EJEMPLO:
// Input:  [1, 2, 3, 1]  → Output: true   (1 aparece dos veces)
// Input:  [1, 2, 3, 4]  → Output: false  (todos únicos)
// Input:  [1, 1, 1, 3]  → Output: true
//
// ESTRATEGIA: Set (Conjunto)
// Un Set solo guarda valores únicos.
// Si al intentar agregar un número ya está en el Set,
// es un duplicado.
//
// COMPLEJIDAD:
// Tiempo: O(n) → recorro el arreglo una vez
// Espacio: O(n) → en el peor caso guardo n elementos en el Set
// ============================================================

function containsDuplicate(nums: number[]): boolean {
  const seen = new Set<number>();

  for (const num of nums) {
    if (seen.has(num)) {
      return true; // duplicado encontrado
    }
    seen.add(num);
  }

  return false; // no hay duplicados
}

// Alternativa más corta (misma complejidad):
function containsDuplicateShort(nums: number[]): boolean {
  return new Set(nums).size !== nums.length;
}

// ── Tests manuales ──────────────────────────────────────────
console.log(containsDuplicate([1, 2, 3, 1]));    // true
console.log(containsDuplicate([1, 2, 3, 4]));    // false
console.log(containsDuplicate([1, 1, 1, 3, 3])); // true
console.log(containsDuplicateShort([1, 2, 3, 4])); // false
