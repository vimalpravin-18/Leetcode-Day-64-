function rotate(matrix) {
    const n = matrix.length;

    for (let i = 0; i < n; i++) {
        for (let j = i + 1; j < n; j++) {
            [matrix[i][j], matrix[j][i]] = [matrix[j][i], matrix[i][j]];
        }
    }

    for (let row of matrix) {
        row.reverse();
    }
};

// [1,2,3,4] < [4,3,2,1]
// [6,7,8,8] < [8,8,7,6]