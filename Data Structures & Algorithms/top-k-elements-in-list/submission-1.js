class Solution {
    /**
     * @param {number[]} nums
     * @param {number} k
     * @return {number[]}
     */
    topKFrequent(nums, k) {
        let count = new Map();
        for (const int of nums) {
            count.set(int, (count.get(int) || 0) + 1);
        }
        const freqArray = [...count];
        console.log(count.get(3), freqArray);
        freqArray.sort((a, b) => b[1] - a[1]);
        return freqArray.slice(0, k).map((pair) => pair[0]);
    }
}
