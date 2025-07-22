var maximumUniqueSubarray = function(nums) {
    let seen = new Set();
    let left = 0, right = 0;
    let maxSum = 0, currentSum = 0;

    while (right < nums.length) {
        if (!seen.has(nums[right])) {
            seen.add(nums[right]);
            currentSum += nums[right];
            maxSum = Math.max(maxSum, currentSum);
            right++;
        } else {
            seen.delete(nums[left]);
            currentSum -= nums[left];
            left++;
        }
    }

    return maxSum;
};

console.log(maximumUniqueSubarray([1,2,3,4,6,9])) // 25