// ============================================================
// LeetCode #121 - Best Time to Buy and Sell Stock (Easy)
// https://leetcode.com/problems/best-time-to-buy-and-sell-stock/
// ============================================================
// PROBLEMA:
// Dado un arreglo donde prices[i] es el precio de una acción
// en el día i, encuentra la ganancia máxima posible.
// Solo puedes comprar una vez y vender una vez.
// Debes comprar ANTES de vender.
//
// EJEMPLO:
// Input:  [7, 1, 5, 3, 6, 4]
// Output: 5  → compra en día 1 (precio=1), vende en día 4 (precio=6)
//
// Input:  [7, 6, 4, 3, 1]
// Output: 0  → los precios solo bajan, no hay ganancia posible
//
// ESTRATEGIA: Una pasada (Sliding Window simplificado)
// Voy rastreando el precio mínimo visto hasta ahora.
// En cada día calculo la ganancia si vendiera hoy.
// Guardo la ganancia máxima encontrada.
//
// COMPLEJIDAD:
// Tiempo: O(n) → una sola pasada por el arreglo
// Espacio: O(1) → solo dos variables extras
// ============================================================

function maxProfit(prices: number[]): number {
  let minPrice = Infinity; // el precio más bajo visto hasta ahora
  let maxGain = 0;         // la mejor ganancia encontrada

  for (const price of prices) {
    if (price < minPrice) {
      // Encontré un precio de compra más barato
      minPrice = price;
    } else if (price - minPrice > maxGain) {
      // Encontré una ganancia mejor si vendo hoy
      maxGain = price - minPrice;
    }
  }

  return maxGain;
}

// ── Tests manuales ──────────────────────────────────────────
console.log(maxProfit([7, 1, 5, 3, 6, 4])); // 5
console.log(maxProfit([7, 6, 4, 3, 1]));     // 0
console.log(maxProfit([2, 4, 1]));            // 2
console.log(maxProfit([1]));                  // 0
