var lexicalOrder = function(n) {
    const result = [];

    const dfs = (current) => {
        if (current > n) return;

        result.push(current);

        for (let i = 0; i <= 9; i++) {
            const next = current * 10 + i;
            if (next > n) break;
            dfs(next);
        }
    };

    for (let i = 1; i <= 9; i++) {
        dfs(i);
    }

    return result;
};

console.log(lexicalOrder([13])) // [1,10,11,12,13,2,3,4,5,6,7,8,9]