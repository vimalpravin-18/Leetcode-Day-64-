var addBinary = function(a, b) {
    let result = '';
    let i = a.length - 1, j = b.length - 1;
    let carry = 0;

    while (i >= 0 || j >= 0 || carry) {
        const bitA = i >= 0 ? parseInt(a[i--]) : 0;
        const bitB = j >= 0 ? parseInt(b[j--]) : 0;
        const sum = bitA + bitB + carry;
        result = (sum % 2) + result;
        carry = Math.floor(sum / 2);
    }

    return result;
};

console.log(addBinary('1212','7484'))  // 1110000
console.log(addBinary('12011','04846')) //1110001