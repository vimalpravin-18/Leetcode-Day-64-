var maxAdjacentDistance = function (nums) {
    
  let n = nums.length;
  let maxDiff = Math.abs(nums[0] - nums[n - 1]);

  for (let i = 0; i < n - 1; i++) {
    const diff = Math.abs(nums[i] - nums[i + 1]);
    maxDiff = Math.max(maxDiff, diff);
  }

  return maxDiff;
};

console.log(maxAdjacentDistance([1,3,4])) //3