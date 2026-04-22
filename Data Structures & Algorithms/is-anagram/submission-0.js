class Solution {
    /**
     * @param {string} s
     * @param {string} t
     * @return {boolean}
     */

    isAnagram(s, t) {
        if (s.length !== t.length) return false
        const mapS = new Map();
        const mapT = new Map();
        for (let i = 0; i < s.length; i++) {
            mapS.set(s[i], mapS.get(s[i]) + 1 || 1);
            mapT.set(t[i], mapT.get(t[i]) + 1 || 1);
        }
        for (let char of mapS.keys()) {
            if (mapS.get(char) !== mapT.get(char)) {
                return false;
            }
        }
        return true;
    }
}
