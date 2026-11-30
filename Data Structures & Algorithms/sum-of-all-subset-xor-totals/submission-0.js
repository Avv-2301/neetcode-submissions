class Solution {
    /**
     * @param {number[]} nums
     * @return {number}
     */
    subsetXORSum(nums) {
        let res = 0;
        for(let num of nums){
            res |= num;
        }

        return res << (nums.length - 1);
    }
}
