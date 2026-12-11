class Solution {
    /**
     * @param {string[]} strs
     * @return {string}
     */
    longestCommonPrefix(strs) {
        if (strs.length === 0) return "";
        let result = "";
        let first = strs[0];

        for (let i = 0; i < first.length; i++) {
            let current = first[i];

            for (let j = 1; j < strs.length; j++) {
                if (i >= strs[j].length || strs[j][i] !== current) {
                    return result;
                }
            }
            result += current;
        }
        return result;
    }
}
