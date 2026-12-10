
var findSecondMinimumValue = function(root) {
    // Initialize result as -1
    let secondMinimum = -1;

    // Store the root value (minimum value in the tree)
    const minimumValue = root.val;

    // Depth-first search
    function dfs(node) {
        // Base case
        if (!node) {
            return;
        }

        // Traverse left and right subtrees
        dfs(node.left);
        dfs(node.right);

        // Check if current node is greater than the minimum value
        if (node.val > minimumValue) {
            // Update secondMinimum if a smaller value is found
            if (secondMinimum === -1 || secondMinimum > node.val) {
                secondMinimum = node.val;
            }
        }
    }

    // Start DFS from root
    dfs(root);

    return secondMinimum;
};
