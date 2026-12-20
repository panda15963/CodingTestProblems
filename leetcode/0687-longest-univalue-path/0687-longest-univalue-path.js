var longestUnivaluePath = function(root) {
    let maxPathLength = 0;

    const calculateUnivaluePath = function(currentNode) {
        if (!currentNode) {
            return 0;
        }

        let leftPathLength = calculateUnivaluePath(currentNode.left);
        let rightPathLength = calculateUnivaluePath(currentNode.right);

        leftPathLength = currentNode.left && currentNode.left.val === currentNode.val
            ? leftPathLength + 1
            : 0;

        rightPathLength = currentNode.right && currentNode.right.val === currentNode.val
            ? rightPathLength + 1
            : 0;

        maxPathLength = Math.max(
            maxPathLength,
            leftPathLength + rightPathLength
        );

        return Math.max(leftPathLength, rightPathLength);
    };

    calculateUnivaluePath(root);

    return maxPathLength;
};