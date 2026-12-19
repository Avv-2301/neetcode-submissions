/**
 * Definition for a binary tree node.
 * class TreeNode {
 *     constructor(val = 0, left = null, right = null) {
 *         this.val = val;
 *         this.left = left;
 *         this.right = right;
 *     }
 * }
 */
class Solution {
    /**
     * @param {TreeNode} root
     * @return {number[]}
     */
    preorderTraversal(root) {
        const arr = [];
        this.preOrder(root, arr);
        return arr;
    }

    preOrder(root, arr) {
        if (root === null) return;
        arr.push(root.val);
        this.preOrder(root.left, arr);
        this.preOrder(root.right, arr);
    }
}
