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
 * Constructs a maximum binary tree from an array of numbers.
 * The root is the maximum value in the array.
 * The left subtree is constructed from elements before the maximum.
 * The right subtree is constructed from elements after the maximum.
 * 
 * @param nums - Array of distinct integers
 * @returns Root node of the constructed maximum binary tree
 */
function constructMaximumBinaryTree(nums: number[]): TreeNode | null {
    // Get the length of the input array
    const arrayLength: number = nums.length;
  
    // Base case: empty array returns null
    if (arrayLength === 0) {
        return null;
    }
  
    // Find the maximum value and its index in the array
    // Returns a tuple: [maxValue, maxIndex]
    const [maxValue, maxIndex]: [number, number] = nums.reduce(
        (accumulator: [number, number], currentValue: number, currentIndex: number): [number, number] => {
            // Update accumulator if current value is greater than the stored max
            return accumulator[0] < currentValue ? [currentValue, currentIndex] : accumulator;
        },
        [-1, 0] // Initial value: [-1, 0]
    );
  
    // Create the root node with the maximum value
    // Recursively construct left subtree from elements before max
    // Recursively construct right subtree from elements after max
    return new TreeNode(
        maxValue,
        constructMaximumBinaryTree(nums.slice(0, maxIndex)),
        constructMaximumBinaryTree(nums.slice(maxIndex + 1))
    );
}
