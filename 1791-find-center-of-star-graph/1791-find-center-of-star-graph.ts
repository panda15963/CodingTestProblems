/**
 * Finds the center node of a star graph given its edges.
 * In a star graph, the center node is connected to all other nodes.
 * 
 * @param edges - Array of edges where each edge is represented as [node1, node2]
 * @returns The center node of the star graph
 */
function findCenter(edges: number[][]): number {
    // Check each node in the first edge
    for (const node of edges[0]) {
        // If this node also appears in the second edge, it must be the center
        // (since the center connects to all other nodes)
        if (edges[1].includes(node)) {
            return node;
        }
    }
  
    // This return should never be reached in a valid star graph
    // TypeScript requires all code paths to return a value
    return -1;
}
