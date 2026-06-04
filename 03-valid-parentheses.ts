// ============================================================
// LeetCode #20 - Valid Parentheses (Easy)
// https://leetcode.com/problems/valid-parentheses/
// ============================================================
// PROBLEMA:
// Dado un string con solo los caracteres '(', ')', '{', '}', '[', ']',
// determinar si los paréntesis están correctamente balanceados.
//
// EJEMPLO:
// Input:  "()"      → Output: true
// Input:  "()[]{}"  → Output: true
// Input:  "(]"      → Output: false
// Input:  "([)]"    → Output: false
//
// ESTRATEGIA: Pila (Stack)
// Cuando veo un paréntesis de apertura, lo apilo.
// Cuando veo uno de cierre, verifico que el tope de la pila
// sea su pareja de apertura correspondiente.
// Al final, la pila debe estar vacía.
//
// COMPLEJIDAD:
// Tiempo: O(n) → recorro cada carácter una sola vez
// Espacio: O(n) → en el peor caso apilo todos los caracteres
// ============================================================

function isValid(s: string): boolean {
  const stack: string[] = [];

  // Mapa: cierre → apertura correspondiente
  const pairs: Record<string, string> = {
    ')': '(',
    '}': '{',
    ']': '[',
  };

  for (const char of s) {
    if (char === '(' || char === '{' || char === '[') {
      // Apertura → apilo
      stack.push(char);
    } else {
      // Cierre → verifico que coincida con el tope de la pila
      if (stack.pop() !== pairs[char]) {
        return false;
      }
    }
  }

  // La pila debe estar vacía al terminar
  return stack.length === 0;
}

// ── Tests manuales ──────────────────────────────────────────
console.log(isValid("()"));       // true
console.log(isValid("()[]{}"));   // true
console.log(isValid("(]"));       // false
console.log(isValid("([)]"));     // false
console.log(isValid("{[]}"));     // true
console.log(isValid("]"));        // false
