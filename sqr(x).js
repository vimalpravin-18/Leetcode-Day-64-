/**
 * @param {number} x
 * @return {number}
 */
var mySqrt = function(x) {
    if (x < 2) return x; // quick return for 0, 1

    let left = 1, right = Math.floor(x / 2); // sqrt(x) can't be > x/2 for x > 1
    let ans = 1;

    while (left <= right) {
        let mid = Math.floor((left + right) / 2);
        let sq = mid * mid;

        if (sq === x) return mid;
        if (sq < x) {
            ans = mid; // store the last valid candidate
            left = mid + 1;
        } else {
            right = mid - 1;
        }
    }
    return ans;
};
