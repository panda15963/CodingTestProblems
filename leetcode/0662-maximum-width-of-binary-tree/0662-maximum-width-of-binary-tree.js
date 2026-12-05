
/**
 * @param {TreeNode} root
 * @return {number}
 */
var widthOfBinaryTree = function(root) {
    if (root === null) {
        return 0;
    }

    // Queue stores [node, index]
    const queue = [[root, 0]];

    let answer = 0;
    let head = 0;

    while (head < queue.length) {
        const size = queue.length - head;

        // Get the first index of the current level
        const firstIndex = queue[head][1];

        let lastIndex = 0;

        for (let i = 0; i < size; i++) {
            const [node, originalIndex] = queue[head++];

            // Normalize index to prevent index overflow
            const index = originalIndex - firstIndex;

            lastIndex = index;

            if (node.left !== null) {
                queue.push([node.left, 2 * index]);
            }

            if (node.right !== null) {
                queue.push([node.right, 2 * index + 1]);
            }
        }

        answer = Math.max(answer, lastIndex + 1);
    }

    return answer;
};
