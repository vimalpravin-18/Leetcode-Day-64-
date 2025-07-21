var applyOperations = function(nums) {
    for (let i = 0; i < nums.length - 1; i++) {
        if (nums[i] === nums[i + 1]) {
            nums[i] *= 2;
            nums[i + 1] = 0;
        }
    }

    let result = [];
    
    for (let num of nums) {
        if (num !== 0) {
            result.push(num);
        }
    }

    while (result.length < nums.length) {
        result.push(0);
    }

    return result;
};

console.log(applyOperations([1,2,2,4,5,3,3])) // [1,4,4,5,6,0,0]