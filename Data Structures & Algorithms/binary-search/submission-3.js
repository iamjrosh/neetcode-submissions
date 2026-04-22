class Solution {
    /**
     * @param {number[]} nums
     * @param {number} target
     * @return {number}
     */
    search(nums, target) {
        const foundIndex = nums.findIndex((num) => num === target);
        return foundIndex;
    }
    
}
