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
    // Global variable to track the maximum univalue path length
    private int maxPathLength;

    /**
     * Finds the length of the longest path where each node has the same value.
     * The path can go through any node in the tree but doesn't need to pass through the root.
     * 
     * @param root The root node of the binary tree
     * @return The length of the longest univalue path (number of edges)
     */
    public int longestUnivaluePath(TreeNode root) {
        maxPathLength = 0;
        calculateUnivaluePath(root);
        return maxPathLength;
    }

    /**
     * Helper method that recursively calculates the longest univalue path from each node.
     * Returns the length of the longest single-direction path (either left or right) 
     * that can be extended upward to the parent.
     * 
     * @param node The current node being processed
     * @return The length of the longest univalue path that can extend to parent
     */
    private int calculateUnivaluePath(TreeNode node) {
        // Base case: null node contributes 0 to the path
        if (node == null) {
            return 0;
        }
      
        // Recursively get the longest univalue path from left and right subtrees
        int leftPath = calculateUnivaluePath(node.left);
        int rightPath = calculateUnivaluePath(node.right);
      
        // Check if left child has same value as current node
        // If yes, extend the left path by 1; otherwise, reset to 0
        int leftExtension = 0;
        if (node.left != null && node.left.val == node.val) {
            leftExtension = leftPath + 1;
        }
      
        // Check if right child has same value as current node
        // If yes, extend the right path by 1; otherwise, reset to 0
        int rightExtension = 0;
        if (node.right != null && node.right.val == node.val) {
            rightExtension = rightPath + 1;
        }
      
        // Update global maximum with the path that goes through current node
        // (connecting both left and right extensions)
        maxPathLength = Math.max(maxPathLength, leftExtension + rightExtension);
      
        // Return the longer single-direction path that can extend to parent
        return Math.max(leftExtension, rightExtension);
    }
}
