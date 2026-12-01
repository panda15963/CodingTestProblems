let visitedValues;

function depthFirstSearch(node, target) {
    // Base case
    if (!node) {
        return false;
    }

    // Check if complement exists
    const complement = target - node.val;

    if (visitedValues.has(complement)) {
        return true;
    }

    // Add current node value
    visitedValues.add(node.val);

    // Search left and right subtrees
    return depthFirstSearch(node.left, target) ||
           depthFirstSearch(node.right, target);
}

function findTarget(root, k) {
    // Initialize Set
    visitedValues = new Set();

    // Start DFS
    return depthFirstSearch(root, k);
}