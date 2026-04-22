class Solution {
    /**
     * @param {string[]} strs
     * @return {string[][]}
     */
    groupAnagrams(strs) {
        let map = new Map();
        let allAnagrams = [];
        for (let i = 0; i < strs.length; i++) {
            const sortedStr = strs[i].split('').sort().join('');
            if (!map.has(sortedStr)) {
                map.set(sortedStr, [strs[i]]);
            } else {
                const anagramArray = map.get(sortedStr);
                anagramArray.push(strs[i]);
                map.set(sortedStr, anagramArray)
            }
        }
        map.forEach((value, key) => {
            allAnagrams.push(value);
        })
        return allAnagrams;
    }
}
