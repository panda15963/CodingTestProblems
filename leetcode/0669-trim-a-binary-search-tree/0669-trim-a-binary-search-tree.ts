/**
 * Definition for a binary tree node.
 * class TreeNode {
 *     val: number
 *     left: TreeNode | null
 *     right: TreeNode | null
 *     constructor(val?: number, left?: TreeNode | null, right?: TreeNode | null) {
 *         this.val = (val===undefined ? 0 : val)
 *         this.left = (left===undefined ? null : left)
 *         this.right = (right===undefined ? null : right)
 *     }
 * }
 */

/**
 * Trims a Binary Search Tree to contain only nodes with values within [low, high]
 * @param root - The root node of the BST
 * @param low - The lower bound of the range (inclusive)
 * @param high - The upper bound of the range (inclusive)
 * @returns The root of the trimmed BST
 */
function trimBST(root: TreeNode | null, low: number, high: number): TreeNode | null {
    // Base case: if node is null, return null
    if (root === null) {
        return null;
    }
  
    // If current node's value is less than low bound,
    // all nodes in left subtree will also be less than low,
    // so we only need to trim the right subtree
    if (root.val < low) {
        return trimBST(root.right, low, high);
    }
  
    // If current node's value is greater than high bound,
    // all nodes in right subtree will also be greater than high,
    // so we only need to trim the left subtree
    if (root.val > high) {
        return trimBST(root.left, low, high);
    }
  
    // Current node is within range [low, high],
    // recursively trim both left and right subtrees
    root.left = trimBST(root.left, low, high);
    root.right = trimBST(root.right, low, high);
  
    return root;
}
