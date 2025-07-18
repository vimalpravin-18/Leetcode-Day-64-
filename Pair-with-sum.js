class FindSumPairs {
    constructor(nums1, nums2) {
        this.nums1 = nums1;
        this.nums2 = nums2;
        this.freq = new Map();
        for (let num of nums2) {
            this.freq.set(num, (this.freq.get(num) || 0) + 1);
        }
    }

    add(index, val) {
        const oldVal = this.nums2[index];
        const newVal = oldVal + val;

        this.freq.set(oldVal, this.freq.get(oldVal) - 1);
        if (this.freq.get(oldVal) === 0) {
            this.freq.delete(oldVal);
        }
        this.freq.set(newVal, (this.freq.get(newVal) || 0) + 1);

        this.nums2[index] = newVal;
    }

    count(total) {
        let res = 0;
        for (let a of this.nums1) {
            const target = total - a;
            if (this.freq.has(target)) {
                res += this.freq.get(target);
            }
        }
        return res;
    }
}

let obj = new FindSumPairs([1, 2, 3], [3, 4]);
console.log(obj.count(5)); //  2 
obj.add(1, 1); // nums2 becomes [3, 5]
console.log(obj.count(5)); // 1