
/**
 * Definition for a binary tree node.
 * function TreeNode(val, left, right) {
 *     this.val = (val === undefined ? 0 : val);
 *     this.left = (left === undefined ? null : left);
 *     this.right = (right === undefined ? null : right);
 * }
 */

/**
 * Constructs a maximum binary tree from an array of numbers.
 *
 * @param {number[]} nums
 * @return {TreeNode|null}
 */
function constructMaximumBinaryTree(nums) {
    // Base case: empty array returns null
    if (nums.length === 0) {
        return null;
    }

    // Find the maximum value and its index
    let maxValue = nums[0];
    let maxIndex = 0;

    for (let i = 1; i < nums.length; i++) {
        if (nums[i] > maxValue) {
            maxValue = nums[i];
            maxIndex = i;
        }
    }

    // Create the root node and recursively construct subtrees
    return new TreeNode(
        maxValue,
        constructMaximumBinaryTree(nums.slice(0, maxIndex)),
        constructMaximumBinaryTree(nums.slice(maxIndex + 1))
    );
}
