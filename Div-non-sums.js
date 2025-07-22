var differenceOfSums = function(n, m) {
    
    const totalSum = (n * (n + 1)) / 2;
    const count = Math.floor(n / m);
    const divSum = m * (count * (count + 1)) / 2;
    const nonDivSum = totalSum - divSum;

    return Math.abs(divSum - nonDivSum);
};

console.log(differenceOfSums(5,4)) // 7