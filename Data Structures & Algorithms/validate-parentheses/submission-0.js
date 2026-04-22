class Solution {
    /**
     * @param {string} s
     * @return {boolean}
     */
    isValid(s) {
        const stack = [];
        const map = new Map();
        map.set(')', '(');
        map.set('}', '{');
        map.set(']', '[');

        for (let i = 0; i < s.length; i++) {
            if (s[i] === '(' || s[i] === '{' || s[i] === '[') {
                stack.push(s[i]);
                console.log('pushed, new stack: ' + stack)
            } else if (s[i] === ')' || s[i] === '}' || s[i] === ']') {
                const matchingOpening = map.get(s[i]);
                console.log('current: ' + s[i] + ', matching: ' + matchingOpening);
                if ( stack.at(-1) !== matchingOpening ) {
                    return false; // a closing tag is not matching with the last opening tag
                } else {
                    stack.pop(s[i])
                    console.log('popped, new stack: ' + stack);
                }
            }
        }
        console.log('loop finished returning, stack: ' + stack)
        return stack.length === 0;
    }
}
