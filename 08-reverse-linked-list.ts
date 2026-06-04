// ============================================================
// LeetCode #206 - Reverse Linked List (Easy)
// https://leetcode.com/problems/reverse-linked-list/
// ============================================================
// PROBLEMA:
// Dada la cabeza de una lista enlazada, invertirla y retornar
// la nueva cabeza.
//
// EJEMPLO:
// Input:  1 → 2 → 3 → 4 → 5 → null
// Output: 5 → 4 → 3 → 2 → 1 → null
//
// ESTRATEGIA: Iterativa con tres punteros
// Uso tres punteros: prev, current, next
// En cada paso invierto el enlace del nodo actual
// y avanzo los tres punteros.
//
// COMPLEJIDAD:
// Tiempo: O(n) → visito cada nodo una vez
// Espacio: O(1) → solo tres punteros, sin estructuras extra
// ============================================================

// Definición del nodo de lista enlazada
class ListNode {
  val: number;
  next: ListNode | null;

  constructor(val?: number, next?: ListNode | null) {
    this.val = val ?? 0;
    this.next = next ?? null;
  }
}

function reverseList(head: ListNode | null): ListNode | null {
  let prev: ListNode | null = null;
  let current: ListNode | null = head;

  while (current !== null) {
    const next = current.next; // guardo el siguiente antes de perderlo
    current.next = prev;       // invierto el enlace
    prev = current;            // avanzo prev
    current = next;            // avanzo current
  }

  // prev ahora es la nueva cabeza
  return prev;
}

// ── Helpers para tests ──────────────────────────────────────
function buildList(arr: number[]): ListNode | null {
  if (arr.length === 0) return null;
  const head = new ListNode(arr[0]);
  let cur = head;
  for (let i = 1; i < arr.length; i++) {
    cur.next = new ListNode(arr[i]);
    cur = cur.next;
  }
  return head;
}

function listToArray(head: ListNode | null): number[] {
  const result: number[] = [];
  while (head) { result.push(head.val); head = head.next; }
  return result;
}

// ── Tests manuales ──────────────────────────────────────────
console.log(listToArray(reverseList(buildList([1, 2, 3, 4, 5])))); // [5,4,3,2,1]
console.log(listToArray(reverseList(buildList([1, 2]))));           // [2,1]
console.log(listToArray(reverseList(buildList([]))));               // []
