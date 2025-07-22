var findLucky = function(arr) {
    const freq = new Map();

    for (let num of arr) {
        freq.set(num, (freq.get(num) || 0) + 1);
    }

    let result = -1;

    for (let [num, count] of freq.entries()) {
        if (num === count) {
            result = Math.max(result, num);
        }
    }

    return result;
};

console.log(findLucky([2,3,2,3,4])) // 2