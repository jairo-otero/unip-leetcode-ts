// ============================================================
// LeetCode #14 - Longest Common Prefix (Easy)
// https://leetcode.com/problems/longest-common-prefix/
// ============================================================
// PROBLEMA:
// Dado un arreglo de strings, encuentra el prefijo común
// más largo entre todos ellos.
//
// EJEMPLO:
// Input:  ["flower","flow","flight"]  → Output: "fl"
// Input:  ["dog","racecar","car"]     → Output: ""  (no hay prefijo)
//
// ESTRATEGIA: Comparación vertical (columna por columna)
// Tomo el primer string como referencia.
// Por cada carácter en posición i, verifico si TODOS los
// strings tienen el mismo carácter en esa posición.
// Si no, corto ahí.
//
// COMPLEJIDAD:
// Tiempo: O(S) donde S = suma de todos los caracteres
// Espacio: O(1) → no uso estructuras adicionales
// ============================================================

function longestCommonPrefix(strs: string[]): string {
  if (strs.length === 0) return '';

  const reference = strs[0]; // comparo todos contra el primero

  for (let i = 0; i < reference.length; i++) {
    const char = reference[i];

    // Verifico si todos los strings tienen este carácter en posición i
    for (let j = 1; j < strs.length; j++) {
      if (i >= strs[j].length || strs[j][i] !== char) {
        // Encontré una diferencia → corto aquí
        return reference.substring(0, i);
      }
    }
  }

  // El primer string entero es el prefijo común
  return reference;
}

// ── Tests manuales ──────────────────────────────────────────
console.log(longestCommonPrefix(["flower", "flow", "flight"])); // "fl"
console.log(longestCommonPrefix(["dog", "racecar", "car"]));    // ""
console.log(longestCommonPrefix(["interview", "inter", "internal"])); // "inter"
console.log(longestCommonPrefix(["a"]));                        // "a"
