/**
 * Finds all duplicate subtrees in a binary tree.
 * @param {TreeNode} root
 * @returns {TreeNode[]}
 */
function findDuplicateSubtrees(root) {
    const subtreeCountMap = new Map();
    const duplicateSubtrees = [];

    const serializeAndFindDuplicates = (node) => {
        if (node === null) {
            return '#';
        }

        const leftSerialized = serializeAndFindDuplicates(node.left);
        const rightSerialized = serializeAndFindDuplicates(node.right);

        const currentSubtreeSerialized =
            `${node.val},${leftSerialized},${rightSerialized}`;

        const currentCount = subtreeCountMap.get(currentSubtreeSerialized) ?? 0;
        subtreeCountMap.set(currentSubtreeSerialized, currentCount + 1);

        if (subtreeCountMap.get(currentSubtreeSerialized) === 2) {
            duplicateSubtrees.push(node);
        }

        return currentSubtreeSerialized;
    };

    serializeAndFindDuplicates(root);

    return duplicateSubtrees;
}