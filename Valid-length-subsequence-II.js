function maximumLength(nums, k) {
  const dp = Array.from({ length: k }, () => Array(k).fill(0));
  let ans = 0;

  for (let x of nums) {
    const cur = x % k;
    for (let prev = 0; prev < k; prev++) {
      dp[prev][cur] = dp[cur][prev] + 1;
      ans = Math.max(ans, dp[prev][cur]);
    }
  }

  return ans;
}

console.log(maximumLength([1, 2, 3, 4, 5], 2));        // → 5 
console.log(maximumLength([1, 4, 2, 3, 1, 4], 3));        // → 4
