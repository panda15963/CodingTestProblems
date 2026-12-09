
var trimBST = function(root, low, high) {
    // Base case: if node is null, return null
    if (root === null) {
        return null;
    }

    // If current node's value is less than low,
    // trim the right subtree
    if (root.val < low) {
        return trimBST(root.right, low, high);
    }

    // If current node's value is greater than high,
    // trim the left subtree
    if (root.val > high) {
        return trimBST(root.left, low, high);
    }

    // Current node is within range [low, high]
    // Recursively trim both subtrees
    root.left = trimBST(root.left, low, high);
    root.right = trimBST(root.right, low, high);

    return root;
};
