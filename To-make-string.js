var minimumDeletions = function(word, k) {
  const freqArr = Array(26).fill(0);
  for (const ch of word) {
    freqArr[ch.charCodeAt(0) - 97]++;
  }

  const freqs = freqArr.filter(f => f > 0);
  let ans = Infinity;

  const maxFreq = Math.max(...freqs);
  for (let v = 0; v <= maxFreq; v++) {
    let deletions = 0;
    for (const f of freqs) {
      if (f < v) deletions += f;
      else if (f > v + k) deletions += f - (v + k);
    }
    ans = Math.min(ans, deletions);
  }

  return ans;
};

console.log(minimumDeletions("aabcaba", 0)); // 3