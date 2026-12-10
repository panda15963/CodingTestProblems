/**
 * Definition for a binary tree node.
 */
interface TreeNode {
    val: number;
    left: TreeNode | null;
    right: TreeNode | null;
}

/**
 * Finds the second minimum value in a special binary tree where each node has exactly 0 or 2 children
 * and the value of a parent node is the minimum of its two children
 * @param root - The root node of the binary tree
 * @returns The second minimum value in the tree, or -1 if it doesn't exist
 */
function findSecondMinimumValue(root: TreeNode | null): number {
    // Initialize result as -1 (indicates no second minimum found)
    let secondMinimum: number = -1;
  
    // Store the root value (which is the minimum value in the tree)
    const minimumValue: number = root!.val;
  
    /**
     * Depth-first search to traverse the tree and find the second minimum value
     * @param node - Current node being processed
     */
    function dfs(node: TreeNode | null): void {
        // Base case: if node is null, return
        if (!node) {
            return;
        }
      
        // Recursively traverse left subtree
        dfs(node.left);
      
        // Recursively traverse right subtree
        dfs(node.right);
      
        // Check if current node value is greater than the minimum value
        if (node.val > minimumValue) {
            // Update secondMinimum if it hasn't been set or if current value is smaller
            if (secondMinimum === -1 || secondMinimum > node.val) {
                secondMinimum = node.val;
            }
        }
    }
  
    // Start DFS traversal from root
    dfs(root);
  
    // Return the second minimum value (or -1 if not found)
    return secondMinimum;
}
