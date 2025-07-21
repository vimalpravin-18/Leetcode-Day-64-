var closestPrimes = function(left, right) {
    const MAX = right + 1;
    let isPrime = Array(MAX).fill(true);
    isPrime[0] = isPrime[1] = false;

    for (let i = 2; i * i < MAX; i++) {
        if (isPrime[i]) {
            for (let j = i * i; j < MAX; j += i) {
                isPrime[j] = false;
            }
        }
    }

    let primes = [];
    for (let i = left; i <= right; i++) {
        if (isPrime[i]) primes.push(i);
    }

    if (primes.length < 2) return [-1, -1];

    let minDiff = Infinity;
    let res = [-1, -1];

    for (let i = 1; i < primes.length; i++) {
        let diff = primes[i] - primes[i - 1];
        if (diff < minDiff) {
            minDiff = diff;
            res = [primes[i - 1], primes[i]];
        }
    }

    return res;
};

console.log([10,19]) // [11, 13]