function isValid(word) {

  if (word.length < 3) return false;

  if (!/^[a-zA-Z0-9]+$/.test(word)) return false;

  let vowels = new Set(['a', 'e', 'i', 'o', 'u']);
  let hasVowels = false;
  let hasConsonant = false;

  for (let char of word) {
    if (/[a-zA-Z]/.test(char)) {
      let lower = char.toLowerCase();
      if (vowels.has(lower)) {
        hasVowels = true;
      } else {
        hasConsonant = true;
      }
    }
  }

  return hasVowels && hasConsonant;
}

console.log(isValid("234Adas")); // true
console.log(isValid("b3"));      // false (too short, no vowel)
console.log(isValid("a3$e"));    // false (has $)
console.log(isValid("aei"));     // false (no consonant)
console.log(isValid("bcd"));     // false (no vowel)
console.log(isValid("a1b2"));    // true
