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
 * Calculates the height of a binary tree
 * @param node - Current tree node
 * @param currentHeight - Current height level
 * @returns The maximum height of the tree
 */
function getTreeHeight(node: TreeNode | null, currentHeight: number): number {
    // Base case: if node is null, return the previous height
    if (node === null) {
        return currentHeight - 1;
    }
  
    // Recursively find the maximum height between left and right subtrees
    return Math.max(
        getTreeHeight(node.left, currentHeight + 1), 
        getTreeHeight(node.right, currentHeight + 1)
    );
}

/**
 * Performs depth-first search to fill the result matrix with tree values
 * @param node - Current tree node
 * @param row - Current row index in the result matrix
 * @param col - Current column index in the result matrix
 * @param result - The result matrix to fill
 * @param treeHeight - The height of the tree
 */
function fillMatrix(
    node: TreeNode | null, 
    row: number, 
    col: number, 
    result: string[][], 
    treeHeight: number
): void {
    // Base case: if node is null, do nothing
    if (node === null) {
        return;
    }
  
    // Place current node's value in the matrix
    result[row][col] = String(node.val);
  
    // Calculate the offset for child nodes based on current row
    const childOffset: number = Math.pow(2, treeHeight - row - 1);
  
    // Recursively fill left subtree (column - offset)
    fillMatrix(node.left, row + 1, col - childOffset, result, treeHeight);
  
    // Recursively fill right subtree (column + offset)
    fillMatrix(node.right, row + 1, col + childOffset, result, treeHeight);
}

/**
 * Prints a binary tree in a 2D string array format
 * @param root - The root node of the binary tree
 * @returns A 2D string array representation of the tree
 */
function printTree(root: TreeNode | null): string[][] {
    // Calculate the height of the tree
    const treeHeight: number = getTreeHeight(root, 0);
  
    // Calculate matrix dimensions
    const rows: number = treeHeight + 1;
    const cols: number = Math.pow(2, treeHeight + 1) - 1;
  
    // Initialize result matrix with empty strings
    const result: string[][] = Array.from(
        { length: rows }, 
        () => new Array<string>(cols).fill('')
    );
  
    // Start DFS from root at the middle column of the first row
    const middleCol: number = Math.floor((cols - 1) / 2);
    fillMatrix(root, 0, middleCol, result, treeHeight);
  
    return result;
}
