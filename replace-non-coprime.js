// Helper function: gcd
function gcd(a, b) {
  while (b !== 0) {
    let temp = b;
    b = a % b;
    a = temp;
  }
  return a;
}

// Helper function: lcm
function lcm(a, b) {
  return (a * b) / gcd(a, b);
}

function replaceNonCoprimes(nums) {
  const stack = [];

  for (let num of nums) {
    stack.push(num);
    // Keep merging while top two are non-coprime
    while (stack.length > 1) {
      let a = stack[stack.length - 2];
      let b = stack[stack.length - 1];
      let g = gcd(a, b);

      if (g === 1) break; // Coprime → stop merging

      // Replace with LCM
      let merged = lcm(a, b);
      stack.pop();
      stack[stack.length - 1] = merged;
    }
  }

  return stack;
}

// Example
const nums = [6, 4, 3, 2, 7, 6, 2];
console.log(replaceNonCoprimes(nums)); // Output: [12, 7, 6]
