function lengthOfLastWord(s) {
    let length = 0;
    let i = s.length - 1;

    while (i >= 0 && s[i] === ' ') i--;

    while (i >= 0 && s[i] !== ' ') {
        length++;
        i--;
    }

    return length;
}

console.log(lengthOfLastWord("Hello this is Vimal")) // 5
console.log(lengthOfLastWord("Hello")) // 5
console.log(lengthOfLastWord("Great future")) // 6
console.log(lengthOfLastWord("Happy moment")) // 6