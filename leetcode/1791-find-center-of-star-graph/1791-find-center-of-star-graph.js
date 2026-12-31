/**
 * @param {number[][]} edges
 * @return {number}
 */
var findCenter = function(edges) {
    // Check each node in the first edge
    for (const node of edges[0]) {
        // Check if the node also exists in the second edge
        if (edges[1].includes(node)) {
            return node;
        }
    }

    return -1;
};