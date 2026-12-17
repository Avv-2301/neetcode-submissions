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
    inorderTraversal(root) {
        const arr = [];
        this.InOrder(root, arr);
        return arr;
    }

    InOrder(root, arr) {
        if (root === null) return;
        this.InOrder(root.left, arr);
        arr.push(root.val);
        this.InOrder(root.right, arr);
    }
}
