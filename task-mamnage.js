// Wrap everything to avoid leaking identifiers globally
const TaskManager = (() => {
  // Guard: define MaxHeap only once per global environment
  const HeapCtor = (() => {
    if (globalThis.__MaxHeap3408__) return globalThis.__MaxHeap3408__;
    class MaxHeap {
      constructor(cmp) {
        this.a = [];
        this.cmp = cmp;
      }
      size() { return this.a.length; }
      peek() { return this.a[0]; }
      push(x) {
        const a = this.a;
        a.push(x);
        let i = a.length - 1;
        while (i > 0) {
          const p = (i - 1) >> 1;
          if (this.cmp(a[i], a[p])) {
            [a[i], a[p]] = [a[p], a[i]];
            i = p;
          } else break;
        }
      }
      pop() {
        const a = this.a;
        if (a.length === 0) return undefined;
        const top = a[0];
        const last = a.pop();
        if (a.length) {
          a[0] = last;
          let i = 0;
          while (true) {
            let l = i * 2 + 1, r = l + 1, best = i;
            if (l < a.length && this.cmp(a[l], a[best])) best = l;
            if (r < a.length && this.cmp(a[r], a[best])) best = r;
            if (best !== i) {
              [a[i], a[best]] = [a[best], a[i]];
              i = best;
            } else break;
          }
        }
        return top;
      }
    }
    globalThis.__MaxHeap3408__ = MaxHeap; // cache to prevent redefinition
    return MaxHeap;
  })();

  // Implementation using lazy-deletion heap
  return class TaskManager {
    constructor(tasks) {
      this.meta = new Map(); // taskId -> { userId, priority }
      this.heap = new HeapCtor((a, b) => {
        if (a.priority !== b.priority) return a.priority > b.priority;
        return a.taskId > b.taskId;
      });
      for (const [userId, taskId, priority] of tasks) this.add(userId, taskId, priority);
    }
    add(userId, taskId, priority) {
      this.meta.set(taskId, { userId, priority });
      this.heap.push({ priority, taskId });
    }
    edit(taskId, newPriority) {
      const cur = this.meta.get(taskId);
      if (!cur) return; // problem usually guarantees valid, but safe-guard
      this.meta.set(taskId, { userId: cur.userId, priority: newPriority });
      this.heap.push({ priority: newPriority, taskId }); // lazy insertion
    }
    rmv(taskId) {
      this.meta.delete(taskId); // lazy delete
    }
    execTop() {
      while (this.heap.size()) {
        const top = this.heap.pop();
        const cur = this.meta.get(top.taskId);
        if (!cur) continue;            // removed
        if (cur.priority !== top.priority) continue; // stale
        this.meta.delete(top.taskId);
        return cur.userId;
      }
      return -1;
    }
  };
})();
