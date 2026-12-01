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

// Set to store visited node values
let visitedValues: Set<number>;

/**
 * Performs depth-first search to find if two numbers in the tree sum to target
 * @param node - Current node being processed
 * @param target - The target sum we're looking for
 * @returns true if a pair is found, false otherwise
 */
function depthFirstSearch(node: TreeNode | null, target: number): boolean {
    // Base case: if node is null, return false
    if (!node) {
        return false;
    }
  
    // Check if the complement (target - current value) exists in our set
    const complement: number = target - node.val;
    if (visitedValues.has(complement)) {
        return true;
    }
  
    // Add current node's value to the set of visited values
    visitedValues.add(node.val);
  
    // Recursively search left and right subtrees
    // Return true if either subtree finds a valid pair
    return depthFirstSearch(node.left, target) || depthFirstSearch(node.right, target);
}

/**
 * Finds if there exist two elements in the BST that sum to k
 * @param root - Root of the binary search tree
 * @param k - Target sum to find
 * @returns true if two elements sum to k, false otherwise
 */
function findTarget(root: TreeNode | null, k: number): boolean {
    // Initialize the set to track visited values
    visitedValues = new Set<number>();
  
    // Start the depth-first search from root
    return depthFirstSearch(root, k);
}
