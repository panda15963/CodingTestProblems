/**
 * @param {TreeNode} root
 * @param {number} val
 * @return {TreeNode}
 */
var insertIntoBST = function(root, val) {
    // Base case: create a new node if position is empty
    if (!root) {
        return new TreeNode(val);
    }

    // Insert into the left subtree
    if (root.val > val) {
        root.left = insertIntoBST(root.left, val);
    } else {
        // Insert into the right subtree
        root.right = insertIntoBST(root.right, val);
    }

    return root;
};