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
 * Finds the length of the longest path between any two nodes in a binary tree
 * where each node in the path has the same value (univalue path).
 * The path does not need to pass through the root.
 * 
 * @param root - The root node of the binary tree
 * @returns The length of the longest univalue path
 */
function longestUnivaluePath(root: TreeNode | null): number {
    // Global variable to track the maximum path length found
    let maxPathLength: number = 0;
  
    /**
     * Depth-first search helper function that returns the longest univalue path
     * starting from the current node and going down to one of its children.
     * 
     * @param currentNode - The current node being processed
     * @returns The length of the longest univalue path going down from this node
     */
    const calculateUnivaluePath = (currentNode: TreeNode | null): number => {
        // Base case: if node is null, return 0
        if (!currentNode) {
            return 0;
        }
      
        // Recursively calculate the longest univalue paths from left and right children
        let leftPathLength: number = calculateUnivaluePath(currentNode.left);
        let rightPathLength: number = calculateUnivaluePath(currentNode.right);
      
        // If left child exists and has the same value, extend the left path by 1
        // Otherwise, reset the left path to 0
        leftPathLength = currentNode.left && currentNode.left.val === currentNode.val 
            ? leftPathLength + 1 
            : 0;
      
        // If right child exists and has the same value, extend the right path by 1
        // Otherwise, reset the right path to 0
        rightPathLength = currentNode.right && currentNode.right.val === currentNode.val 
            ? rightPathLength + 1 
            : 0;
      
        // Update the global maximum with the path that goes through current node
        // (connecting left and right paths)
        maxPathLength = Math.max(maxPathLength, leftPathLength + rightPathLength);
      
        // Return the longer single path (either left or right) for parent node to use
        return Math.max(leftPathLength, rightPathLength);
    };
  
    // Start the DFS traversal from the root
    calculateUnivaluePath(root);
  
    // Return the maximum path length found
    return maxPathLength;
}
