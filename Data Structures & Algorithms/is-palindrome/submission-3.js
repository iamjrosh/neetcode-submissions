class Solution {
    /**
     * @param {string} s
     * @return {boolean}
     */
    isPalindrome(s) {
        const regex = /^[a-z0-9]+$/i;  
        let left = 0;
        let right = s.length - 1;

        while (left < right) {
            while (!regex.test(s[left])) {
                left += 1;
            }
            while (!regex.test(s[right])) {
                right -= 1;
            }
            if (s[left]?.toLowerCase() !== s[right]?.toLowerCase()) {
                return false;
            }
            left += 1;
            right -=1;
        }
        return true;
    }
}
