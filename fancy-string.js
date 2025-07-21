function makeFancyString(s) {
    const result = [];

    for (let i = 0; i < s.length; i++) {
        const n = result.length;
        if (n >= 2 && result[n - 1] === s[i] && result[n - 2] === s[i]) {
            continue; // Skip if adding s[i] would make 3 same characters
        }
        result.push(s[i]);
    }

    return result.join('');
}

console.log(makeFancyString("leeetcode")); // "leetcode"
console.log(makeFancyString("aaabaaaa"));  // "aabaa"
console.log(makeFancyString("aab"));       // "aab"     