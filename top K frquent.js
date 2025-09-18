class MinHeap {
  constructor(cmp) { this.a = []; this.cmp = cmp; }
  size() { return this.a.length; }
  push(x) { const a=this.a; a.push(x); let i=a.length-1;
    while (i>0){ let p=(i-1)>>1; if (this.cmp(a[i], a[p])) [a[i],a[p]]=[a[p],a[i]], i=p; else break; } }
  pop() { const a=this.a; if(!a.length) return; const top=a[0], last=a.pop();
    if(a.length){ a[0]=last; let i=0; for(;;){ let l=i*2+1,r=l+1,b=i;
      if(l<a.length && this.cmp(a[l],a[b])) b=l;
      if(r<a.length && this.cmp(a[r],a[b])) b=r;
      if(b===i) break; [a[i],a[b]]=[a[b],a[i]]; i=b; } } return top; }
}
var topKFrequent = function(nums, k) {
  const freq = new Map();
  for (const x of nums) freq.set(x, (freq.get(x) || 0) + 1);
  const heap = new MinHeap((a,b)=>a[1] < b[1]); // [value, count]
  for (const entry of freq) {
    heap.push(entry);
    if (heap.size() > k) heap.pop();
  }
  const out = [];
  while (heap.size()) out.push(heap.pop()[0]);
  return out.reverse();
};
