function copyRandomList(head) {
  if (!head) return null;

  const map = new Map();

  // First pass: clone nodes
  let curr = head;
  while (curr) {
    map.set(curr, new Node(curr.val));
    curr = curr.next;
  }

  // Second pass: connect next and random
  curr = head;
  while (curr) {
    map.get(curr).next = map.get(curr.next) || null;
    map.get(curr).random = map.get(curr.random) || null;
    curr = curr.next;
  }

  return map.get(head);
}
