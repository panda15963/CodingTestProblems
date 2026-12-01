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
    // Map to store serialized subtree representations and their occurrence count
    private Map<String, Integer> subtreeCountMap;
    // List to store root nodes of duplicate subtrees
    private List<TreeNode> duplicateSubtrees;

    /**
     * Finds all duplicate subtrees in a binary tree.
     * A duplicate subtree means there are at least two subtrees with the same structure and node values.
     * 
     * @param root The root of the binary tree
     * @return List of root nodes of all duplicate subtrees
     */
    public List<TreeNode> findDuplicateSubtrees(TreeNode root) {
        // Initialize data structures
        subtreeCountMap = new HashMap<>();
        duplicateSubtrees = new ArrayList<>();
      
        // Perform depth-first search to serialize and identify duplicates
        serializeSubtree(root);
      
        return duplicateSubtrees;
    }

    /**
     * Performs post-order traversal to serialize each subtree and identify duplicates.
     * Creates a unique string representation for each subtree using the pattern:
     * "nodeValue,leftSubtreeString,rightSubtreeString"
     * 
     * @param node The current node being processed
     * @return String representation of the subtree rooted at current node
     */
    private String serializeSubtree(TreeNode node) {
        // Base case: null node represented as "#"
        if (node == null) {
            return "#";
        }
      
        // Recursively serialize left and right subtrees (post-order traversal)
        String leftSerialization = serializeSubtree(node.left);
        String rightSerialization = serializeSubtree(node.right);
      
        // Create unique serialization for current subtree
        String currentSerialization = node.val + "," + leftSerialization + "," + rightSerialization;
      
        // Update occurrence count for this subtree pattern
        int currentCount = subtreeCountMap.getOrDefault(currentSerialization, 0) + 1;
        subtreeCountMap.put(currentSerialization, currentCount);
      
        // Add to result list only when we encounter the second occurrence
        // This ensures each duplicate subtree is added only once
        if (currentCount == 2) {
            duplicateSubtrees.add(node);
        }
      
        return currentSerialization;
    }
}
