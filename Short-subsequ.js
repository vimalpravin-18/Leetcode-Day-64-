var shortestCommonSupersequence = function(str1, str2) {
    const m = str1.length, n = str2.length;

    let dp = Array.from({ length: m + 1 }, () => Array(n + 1).fill(""));

    for (let i = 0; i < m; i++) {
        for (let j = 0; j < n; j++) {
            if (str1[i] === str2[j]) {
                dp[i + 1][j + 1] = dp[i][j] + str1[i];
            } else {
                dp[i + 1][j + 1] =
                    dp[i + 1][j].length > dp[i][j + 1].length
                        ? dp[i + 1][j]
                        : dp[i][j + 1];
            }
        }
    }

    let lcs = dp[m][n];
    let res = "";
    let i = 0, j = 0;

    for (let c of lcs) {
        while (str1[i] !== c) res += str1[i++];
        while (str2[j] !== c) res += str2[j++];
        res += c;
        i++;
        j++;
    }

    res += str1.slice(i) + str2.slice(j);
    return res;
};

console.log(["abc", "csd"])