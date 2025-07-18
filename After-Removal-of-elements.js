class Heap {
    constructor(compare) {
        this.data = [];
        this.compare = compare;
    }

    push(val) {
        this.data.push(val);
        let i = this.data.length - 1;
        while (i > 0) {
            let p = Math.floor((i - 1) / 2);
            if (this.compare(this.data[i], this.data[p])) {
                [this.data[i], this.data[p]] = [this.data[p], this.data[i]];
                i = p;
            } else break;
        }
    }

    pop() {
        const top = this.data[0];
        const end = this.data.pop();
        if (this.data.length > 0) {
            this.data[0] = end;
            let i = 0;
            const n = this.data.length;
            while (true) {
                let l = 2 * i + 1, r = 2 * i + 2, min = i;
                if (l < n && this.compare(this.data[l], this.data[min])) min = l;
                if (r < n && this.compare(this.data[r], this.data[min])) min = r;
                if (min !== i) {
                    [this.data[i], this.data[min]] = [this.data[min], this.data[i]];
                    i = min;
                } else break;
            }
        }
        return top;
    }

    top() {
        return this.data[0];
    }
}

var minimumDifference = function(nums) {
    const n = nums.length / 3;
    let leftHeap = new Heap((a, b) => a > b); // MaxHeap
    let rightHeap = new Heap((a, b) => a < b); // MinHeap
    let leftSums = [], rightSums = [];

    let leftSum = 0;
    for (let i = 0; i < n; i++) {
        leftSum += nums[i];
        leftHeap.push(nums[i]);
    }
    leftSums.push(leftSum);

    for (let i = n; i < 2 * n; i++) {
        leftSum += nums[i];
        leftHeap.push(nums[i]);
        leftSum -= leftHeap.pop(); // remove largest
        leftSums.push(leftSum);
    }

    let rightSum = 0;
    for (let i = nums.length - 1; i >= 2 * n; i--) {
        rightSum += nums[i];
        rightHeap.push(nums[i]);
    }
    rightSums.push(rightSum);

    for (let i = 2 * n - 1; i >= n; i--) {
        rightSum += nums[i];
        rightHeap.push(nums[i]);
        rightSum -= rightHeap.pop(); // remove smallest
        rightSums.push(rightSum);
    }

    rightSums.reverse();

    let ans = Infinity;
    for (let i = 0; i <= n; i++) {
        ans = Math.min(ans, leftSums[i] - rightSums[i]);
    }
    return ans;
};

console.log(minimumDifference([1, 3, 5, 2, 8, 7, 4, 6, 9])); // -18
