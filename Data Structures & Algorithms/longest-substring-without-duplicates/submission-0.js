class Solution {
    /**
     * @param {string} s
     * @return {number}
     */
    lengthOfLongestSubstring(s) {
        let set = new Set();
        let l = 0;
        let longest = 0;

        for (let c of s) {
            while (set.has(c)) {
                set.delete(s[l]);
                l++;
            }
            set.add(c)
            if (longest < set.size) {
                longest = set.size;
            }
        }
        return longest;
    }
}
