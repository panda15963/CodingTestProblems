
/**
 * Definition for a binary tree node.
 * function TreeNode(val, left, right) {
 *     this.val = (val === undefined ? 0 : val);
 *     this.left = (left === undefined ? null : left);
 *     this.right = (right === undefined ? null : right);
 * }
 */

/**
 * Calculates the height of a binary tree.
 * @param {TreeNode|null} node
 * @param {number} currentHeight
 * @return {number}
 */
function getTreeHeight(node, currentHeight) {
    // Base case: if node is null, return the previous height
    if (node === null) {
        return currentHeight - 1;
    }

    // Find the maximum height between left and right subtrees
    return Math.max(
        getTreeHeight(node.left, currentHeight + 1),
        getTreeHeight(node.right, currentHeight + 1)
    );
}

/**
 * Performs DFS to fill the result matrix with tree values.
 *
 * @param {TreeNode|null} node
 * @param {number} row
 * @param {number} col
 * @param {string[][]} result
 * @param {number} treeHeight
 * @return {void}
 */
function fillMatrix(node, row, col, result, treeHeight) {
    // Base case: if node is null, do nothing
    if (node === null) {
        return;
    }

    // Place current node's value in the matrix
    result[row][col] = String(node.val);

    // Calculate the offset for child nodes
    const childOffset = Math.pow(2, treeHeight - row - 1);

    // Recursively fill left subtree
    fillMatrix(
        node.left,
        row + 1,
        col - childOffset,
        result,
        treeHeight
    );

    // Recursively fill right subtree
    fillMatrix(
        node.right,
        row + 1,
        col + childOffset,
        result,
        treeHeight
    );
}

/**
 * Prints a binary tree in a 2D string array format.
 *
 * @param {TreeNode|null} root
 * @return {string[][]}
 */
function printTree(root) {
    // Calculate the height of the tree
    const treeHeight = getTreeHeight(root, 0);

    // Calculate matrix dimensions
    const rows = treeHeight + 1;
    const cols = Math.pow(2, treeHeight + 1) - 1;

    // Initialize result matrix with empty strings
    const result = Array.from(
        { length: rows },
        () => new Array(cols).fill('')
    );

    // Start DFS from root at the middle column
    const middleCol = Math.floor((cols - 1) / 2);

    fillMatrix(root, 0, middleCol, result, treeHeight);

    return result;
}
