function cloneGraph(node) {
  if (!node) return null;

  const visited = new Map();
  const queue = [node];

  // Clone first node
  visited.set(node, new Node(node.val));

  while (queue.length > 0) {
    const curr = queue.shift();

    for (let neighbor of curr.neighbors) {
      if (!visited.has(neighbor)) {
        visited.set(neighbor, new Node(neighbor.val));
        queue.push(neighbor);
      }
      visited.get(curr).neighbors.push(visited.get(neighbor));
    }
  }

  return visited.get(node);
}
