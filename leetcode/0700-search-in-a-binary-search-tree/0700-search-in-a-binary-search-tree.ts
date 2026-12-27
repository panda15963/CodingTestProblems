/**
 * Definition for a binary tree node.
 * class TreeNode {
 *     val: number;
 *     left: TreeNode | null;
 *     right: TreeNode | null;
 *     constructor(val?: number, left?: TreeNode | null, right?: TreeNode | null) {
 *         this.val = val ?? 0;
 *         this.left = left ?? null;
 *         this.right = right ?? null;
 *     }
 * }
 */

function searchBST(root: TreeNode | null, val: number): TreeNode | null {
    // 1. Recursion - DFS (Binary Search Tree)
    if (root === null) return null;
    if (root.val === val) return root;

    return root.val > val
        ? searchBST(root.left, val)
        : searchBST(root.right, val);
}