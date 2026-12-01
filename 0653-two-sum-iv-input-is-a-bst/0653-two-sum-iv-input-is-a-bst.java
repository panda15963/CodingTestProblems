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
    // Set to store visited node values for O(1) lookup
    private Set<Integer> visitedValues = new HashSet<>();
  
    // Target sum we're looking for
    private int targetSum;

    /**
     * Finds if there exist two elements in the BST that add up to the target sum.
     * 
     * @param root The root of the binary search tree
     * @param k The target sum to find
     * @return true if two elements sum to k, false otherwise
     */
    public boolean findTarget(TreeNode root, int k) {
        this.targetSum = k;
        return depthFirstSearch(root);
    }

    /**
     * Performs depth-first search to find two numbers that sum to target.
     * Uses the two-sum approach: for each node value x, check if (target - x) exists.
     * 
     * @param node Current node being processed
     * @return true if a valid pair is found, false otherwise
     */
    private boolean depthFirstSearch(TreeNode node) {
        // Base case: null node
        if (node == null) {
            return false;
        }
      
        // Check if complement (targetSum - current value) exists in visited set
        if (visitedValues.contains(targetSum - node.val)) {
            return true;
        }
      
        // Add current node value to visited set
        visitedValues.add(node.val);
      
        // Recursively search left and right subtrees
        return depthFirstSearch(node.left) || depthFirstSearch(node.right);
    }
}
