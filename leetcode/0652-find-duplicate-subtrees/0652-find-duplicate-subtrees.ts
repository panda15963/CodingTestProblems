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
 * Finds all duplicate subtrees in a binary tree.
 * A duplicate subtree means there are two or more subtrees with the same structure and node values.
 * 
 * @param root - The root node of the binary tree
 * @returns An array containing one root node of each duplicate subtree
 */
function findDuplicateSubtrees(root: TreeNode | null): Array<TreeNode | null> {
    // Map to store serialized subtree representations and their occurrence count
    const subtreeCountMap = new Map<string, number>();
  
    // Array to store the result - root nodes of duplicate subtrees
    const duplicateSubtrees: Array<TreeNode | null> = [];
  
    /**
     * Performs depth-first search to serialize each subtree and identify duplicates.
     * Uses post-order traversal to build serialized representation from bottom up.
     * 
     * @param node - Current node being processed
     * @returns Serialized string representation of the subtree rooted at this node
     */
    const serializeAndFindDuplicates = (node: TreeNode | null): string => {
        // Base case: null node represented as '#'
        if (node === null) {
            return '#';
        }
      
        // Recursively serialize left and right subtrees
        const leftSerialized: string = serializeAndFindDuplicates(node.left);
        const rightSerialized: string = serializeAndFindDuplicates(node.right);
      
        // Create unique serialization for current subtree
        // Format: "nodeValue,leftSubtree,rightSubtree"
        const currentSubtreeSerialized: string = `${node.val},${leftSerialized},${rightSerialized}`;
      
        // Update occurrence count for this subtree structure
        const currentCount: number = subtreeCountMap.get(currentSubtreeSerialized) ?? 0;
        subtreeCountMap.set(currentSubtreeSerialized, currentCount + 1);
      
        // Add to result only when we encounter the second occurrence
        // This ensures each duplicate subtree is added only once
        if (subtreeCountMap.get(currentSubtreeSerialized) === 2) {
            duplicateSubtrees.push(node);
        }
      
        return currentSubtreeSerialized;
    };
  
    // Start the DFS traversal from root
    serializeAndFindDuplicates(root);
  
    return duplicateSubtrees;
}
