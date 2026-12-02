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
    // Array to store the input numbers
    private int[] nums;

    /**
     * Constructs a maximum binary tree from the given array.
     * The root is the maximum element, left subtree is built from elements to the left,
     * and right subtree is built from elements to the right of the maximum.
     * 
     * @param nums The input array of integers
     * @return The root of the constructed maximum binary tree
     */
    public TreeNode constructMaximumBinaryTree(int[] nums) {
        this.nums = nums;
        return buildTree(0, nums.length - 1);
    }

    /**
     * Recursively builds the maximum binary tree for the given range.
     * 
     * @param left The left boundary index (inclusive)
     * @param right The right boundary index (inclusive)
     * @return The root node of the subtree for this range
     */
    private TreeNode buildTree(int left, int right) {
        // Base case: invalid range
        if (left > right) {
            return null;
        }
      
        // Find the index of the maximum element in the current range
        int maxIndex = left;
        for (int currentIndex = left; currentIndex <= right; currentIndex++) {
            if (nums[currentIndex] > nums[maxIndex]) {
                maxIndex = currentIndex;
            }
        }
      
        // Create the root node with the maximum value
        TreeNode root = new TreeNode(nums[maxIndex]);
      
        // Recursively build left subtree from elements before the maximum
        root.left = buildTree(left, maxIndex - 1);
      
        // Recursively build right subtree from elements after the maximum
        root.right = buildTree(maxIndex + 1, right);
      
        return root;
    }
}
