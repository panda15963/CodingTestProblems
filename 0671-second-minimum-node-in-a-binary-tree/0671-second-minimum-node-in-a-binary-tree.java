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
    // Instance variable to store the second minimum value
    private int secondMinValue = -1;
  
    /**
     * Finds the second minimum value in a binary tree.
     * The tree has a special property where each node has either 0 or 2 children,
     * and if a node has two children, its value is the smaller value among its children.
     * 
     * @param root The root node of the binary tree
     * @return The second minimum value in the tree, or -1 if it doesn't exist
     */
    public int findSecondMinimumValue(TreeNode root) {
        // The root value is always the minimum value in this special tree
        int minValue = root.val;
      
        // Perform depth-first search to find the second minimum value
        dfs(root, minValue);
      
        return secondMinValue;
    }
  
    /**
     * Performs a depth-first search to find the second minimum value.
     * 
     * @param node The current node being processed
     * @param minValue The minimum value in the tree (root's value)
     */
    private void dfs(TreeNode node, int minValue) {
        // Base case: if node is null, return
        if (node == null) {
            return;
        }
      
        // Recursively traverse the left subtree
        dfs(node.left, minValue);
      
        // Recursively traverse the right subtree
        dfs(node.right, minValue);
      
        // If current node's value is greater than the minimum value,
        // it's a candidate for the second minimum value
        if (node.val > minValue) {
            // Update secondMinValue if it hasn't been set yet or if we found a smaller candidate
            if (secondMinValue == -1) {
                secondMinValue = node.val;
            } else {
                secondMinValue = Math.min(secondMinValue, node.val);
            }
        }
    }
}
