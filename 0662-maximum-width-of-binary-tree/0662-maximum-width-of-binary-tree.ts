
/**
 * Definition for a binary tree node.
 * class TreeNode {
 *     val: number
 *     left: TreeNode | null
 *     right: TreeNode | null
 *     constructor(val?: number, left?: TreeNode | null, right?: TreeNode | null) {
 *         this.val = (val === undefined ? 0 : val);
 *         this.left = (left === undefined ? null : left);
 *         this.right = (right === undefined ? null : right);
 *     }
 * }
 */

function widthOfBinaryTree(root: TreeNode | null): number {
    if (root === null) {
        return 0;
    }

    // Queue stores [node, index]
    const queue: [TreeNode, number][] = [[root, 0]];

    let answer: number = 0;
    let head: number = 0;

    while (head < queue.length) {
        const size: number = queue.length - head;

        // Get the first index of the current level
        const firstIndex: number = queue[head][1];

        let lastIndex: number = 0;

        for (let i = 0; i < size; i++) {
            const [node, originalIndex] = queue[head++];

            // Normalize index
            const index: number = originalIndex - firstIndex;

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
}
