/**
 * @param {number[][]} positions
 * @return {number[]}
 */
var fallingSquares = function(positions) {
    // Create a new segment tree node
    const createNode = (leftBound, rightBound) => {
        return {
            left: null,
            right: null,
            leftBound: leftBound,
            rightBound: rightBound,
            midPoint: (leftBound + rightBound) >> 1,
            value: 0,
            lazyTag: 0
        };
    };

    // Root of the segment tree
    let segmentTreeRoot = createNode(1, 1e9);

    // Push down lazy updates to children
    const pushdown = (node) => {
        if (node.left === null) {
            node.left = createNode(node.leftBound, node.midPoint);
        }

        if (node.right === null) {
            node.right = createNode(node.midPoint + 1, node.rightBound);
        }

        if (node.lazyTag !== 0) {
            const leftChild = node.left;
            const rightChild = node.right;

            leftChild.lazyTag = node.lazyTag;
            rightChild.lazyTag = node.lazyTag;

            leftChild.value = node.lazyTag;
            rightChild.value = node.lazyTag;

            node.lazyTag = 0;
        }
    };

    // Update parent node based on children
    const pushup = (node) => {
        node.value = Math.max(
            node.left.value,
            node.right.value
        );
    };

    // Modify a range in the segment tree
    const modifyNode = (left, right, value, node) => {
        if (left > right) {
            return;
        }

        if (
            node.leftBound >= left &&
            node.rightBound <= right
        ) {
            node.value = value;
            node.lazyTag = value;
            return;
        }

        pushdown(node);

        if (left <= node.midPoint) {
            modifyNode(left, right, value, node.left);
        }

        if (right > node.midPoint) {
            modifyNode(left, right, value, node.right);
        }

        pushup(node);
    };

    // Modify wrapper
    const modify = (left, right, value) => {
        modifyNode(left, right, value, segmentTreeRoot);
    };

    // Query maximum value in a range
    const queryNode = (left, right, node) => {
        if (left > right) {
            return 0;
        }

        if (
            node.leftBound >= left &&
            node.rightBound <= right
        ) {
            return node.value;
        }

        pushdown(node);

        let maxValue = 0;

        if (left <= node.midPoint) {
            maxValue = Math.max(
                maxValue,
                queryNode(left, right, node.left)
            );
        }

        if (right > node.midPoint) {
            maxValue = Math.max(
                maxValue,
                queryNode(left, right, node.right)
            );
        }

        return maxValue;
    };

    // Query wrapper
    const query = (left, right) => {
        return queryNode(left, right, segmentTreeRoot);
    };

    // Process falling squares
    const result = [];
    let maxHeight = 0;

    for (const [leftPosition, sideLength] of positions) {
        const rightPosition = leftPosition + sideLength - 1;

        // Calculate the new height
        const currentHeight =
            query(leftPosition, rightPosition) + sideLength;

        // Update maximum height
        maxHeight = Math.max(maxHeight, currentHeight);
        result.push(maxHeight);

        // Update segment tree
        modify(leftPosition, rightPosition, currentHeight);
    }

    return result;
};