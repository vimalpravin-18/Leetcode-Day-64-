var openLock = function(deadends, target) {
  const dead = new Set(deadends);
  if (dead.has("0000")) return -1;
  if (target === "0000") return 0;

  const nexts = (s) => {
    const res = [];
    for (let i = 0; i < 4; i++) {
      const d = s.charCodeAt(i) - 48;
      for (const delta of [-1, 1]) {
        const nd = (d + delta + 10) % 10;
        res.push(s.slice(0, i) + String.fromCharCode(48 + nd) + s.slice(i + 1));
      }
    }
    return res;
  };

  const q = ["0000"];
  const seen = new Set(["0000"]);
  let steps = 0;
  while (q.length) {
    const size = q.length;
    for (let t = 0; t < size; t++) {
      const cur = q.shift();
      if (cur === target) return steps;
      for (const nxt of nexts(cur)) {
        if (!dead.has(nxt) && !seen.has(nxt)) {
          seen.add(nxt);
          q.push(nxt);
        }
      }
    }
    steps++;
  }
  return -1;
};
