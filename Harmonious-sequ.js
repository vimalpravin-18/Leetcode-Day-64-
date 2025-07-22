var findLHS = function(nums) {
    const map = new Map();

    for (let num of nums) {
        map.set(num, (map.get(num) || 0) + 1);
    }

    let maxLength = 0;

    for (let [key, val] of map.entries()) {
        if (map.has(key + 1)) {
            maxLength = Math.max(maxLength, val + map.get(key + 1));
        }
    }

    return maxLength;
};

console.log(findLHS([1,2,1,2,3,3,4,4,5,6])) // 4