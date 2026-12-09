/**
 * Definition for a binary tree node.
 * public class TreeNode {
 *     int val;
 *     TreeNode left;
 *     TreeNode right;
 *     TreeNode() {}
 *     TreeNode(int val) { this.val = val; }
 *     TreeNode(int val, TreeNode left, TreeNode right) {
 *         this.val = val;
 *         this.left = left;
 *         this.right = right;
 *     }
 * }
 */
class Solution {
    /**
     * Trims a Binary Search Tree to contain only nodes with values within [low, high] range.
     * 
     * @param root The root node of the BST
     * @param low The lower bound of the range (inclusive)
     * @param high The upper bound of the range (inclusive)
     * @return The root of the trimmed BST
     */
    public TreeNode trimBST(TreeNode root, int low, int high) {
        // Base case: if the current node is null, return null
        if (root == null) {
            return root;
        }
      
        // If current node's value is greater than high bound,
        // all nodes in the right subtree will also be greater (BST property),
        // so we only need to trim the left subtree
        if (root.val > high) {
            return trimBST(root.left, low, high);
        }
      
        // If current node's value is less than low bound,
        // all nodes in the left subtree will also be less (BST property),
        // so we only need to trim the right subtree
        if (root.val < low) {
            return trimBST(root.right, low, high);
        }
      
        // Current node is within range [low, high],
        // recursively trim both left and right subtrees
        root.left = trimBST(root.left, low, high);
        root.right = trimBST(root.right, low, high);
      
        // Return the current node as the root of the trimmed subtree
        return root;
    }
}
