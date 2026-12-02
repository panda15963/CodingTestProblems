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
     * Prints a binary tree in a 2D matrix format
     * @param root The root of the binary tree
     * @return A 2D list representing the tree structure
     */
    public List<List<String>> printTree(TreeNode root) {
        // Calculate the height of the tree
        int treeHeight = height(root);
      
        // Calculate matrix dimensions
        // Rows: height + 1 (0-indexed height means h+1 rows)
        // Columns: 2^(h+1) - 1 (formula for perfect binary tree width)
        int rows = treeHeight + 1;
        int columns = (1 << (treeHeight + 1)) - 1;
      
        // Initialize the result matrix with empty strings
        String[][] resultMatrix = new String[rows][columns];
        for (int i = 0; i < rows; i++) {
            Arrays.fill(resultMatrix[i], "");
        }
      
        // Populate the matrix using DFS traversal
        // Start from root at row 0, center column
        populateMatrix(root, resultMatrix, treeHeight, 0, (columns - 1) / 2);
      
        // Convert 2D array to List<List<String>>
        List<List<String>> result = new ArrayList<>();
        for (String[] row : resultMatrix) {
            result.add(Arrays.asList(row));
        }
      
        return result;
    }

    /**
     * Recursively populates the matrix with tree node values
     * @param node Current tree node
     * @param matrix The result matrix to populate
     * @param treeHeight Total height of the tree
     * @param row Current row index
     * @param column Current column index
     */
    private void populateMatrix(TreeNode node, String[][] matrix, int treeHeight, int row, int column) {
        // Base case: null node
        if (node == null) {
            return;
        }
      
        // Place current node value at the specified position
        matrix[row][column] = String.valueOf(node.val);
      
        // Calculate offset for child nodes
        // Offset decreases as we go deeper: 2^(h-r-1)
        int childOffset = 1 << (treeHeight - row - 1);
      
        // Recursively process left child (column - offset)
        populateMatrix(node.left, matrix, treeHeight, row + 1, column - childOffset);
      
        // Recursively process right child (column + offset)
        populateMatrix(node.right, matrix, treeHeight, row + 1, column + childOffset);
    }

    /**
     * Calculates the height of the binary tree
     * @param node The root node of the tree/subtree
     * @return Height of the tree (-1 for null tree, 0 for single node)
     */
    private int height(TreeNode node) {
        // Base case: null node has height -1
        if (node == null) {
            return -1;
        }
      
        // Height is 1 + maximum height of subtrees
        return 1 + Math.max(height(node.left), height(node.right));
    }
}
