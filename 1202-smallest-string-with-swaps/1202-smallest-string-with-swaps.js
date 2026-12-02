
/**
 * Returns the lexicographically smallest string after applying swaps.
 *
 * @param {string} s
 * @param {number[][]} pairs
 * @return {string}
 */
function smallestStringWithSwaps(s, pairs) {
    const stringLength = s.length;

    // Initialize parent array for Union-Find
    const parent = new Array(stringLength)
        .fill(0)
        .map((_, index) => index);

    /**
     * Find the root parent with path compression.
     *
     * @param {number} node
     * @return {number}
     */
    const findRoot = (node) => {
        if (parent[node] !== node) {
            parent[node] = findRoot(parent[node]);
        }

        return parent[node];
    };

    // Array to store characters grouped by connected components
    const connectedGroups = new Array(stringLength)
        .fill(0)
        .map(() => []);

    // Union operation
    for (const [indexA, indexB] of pairs) {
        parent[findRoot(indexA)] = findRoot(indexB);
    }

    // Group characters by their connected component root
    for (let i = 0; i < stringLength; i++) {
        connectedGroups[findRoot(i)].push(s[i]);
    }

    // Sort each connected component in descending order
    for (const group of connectedGroups) {
        group.sort((charA, charB) =>
            charB.charCodeAt(0) - charA.charCodeAt(0)
        );
    }

    // Build the lexicographically smallest string
    const resultArray = [];

    for (let i = 0; i < stringLength; i++) {
        resultArray.push(
            connectedGroups[findRoot(i)].pop()
        );
    }

    return resultArray.join('');
}
