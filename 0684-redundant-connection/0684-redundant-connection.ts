/**
 * Finds the redundant connection in an undirected graph that forms a cycle.
 * Uses Union-Find (Disjoint Set Union) data structure to detect cycles.
 * 
 * @param edges - Array of edges where each edge is [node1, node2] with 1-indexed nodes
 * @returns The redundant edge that creates a cycle when added
 */
function findRedundantConnection(edges: number[][]): number[] {
    // Number of nodes equals number of edges (since we have exactly one extra edge)
    const nodeCount: number = edges.length;
  
    // Parent array for Union-Find, initialized with each node as its own parent
    // Using 0-indexed internally while edges use 1-indexed nodes
    const parent: number[] = Array.from({ length: nodeCount }, (_, index) => index);
  
    /**
     * Find operation with path compression optimization.
     * Finds the root parent of a node and compresses the path for efficiency.
     * 
     * @param node - The node to find the root parent for
     * @returns The root parent of the node
     */
    const find = (node: number): number => {
        // If node is not its own parent, recursively find root and compress path
        if (parent[node] !== node) {
            parent[node] = find(parent[node]);
        }
        return parent[node];
    };
  
    // Process each edge in order
    for (let i = 0; ; ++i) {
        // Convert from 1-indexed to 0-indexed and find root parents
        const rootA: number = find(edges[i][0] - 1);
        const rootB: number = find(edges[i][1] - 1);
      
        // If both nodes already belong to the same set, this edge creates a cycle
        if (rootA === rootB) {
            return edges[i];
        }
      
        // Union operation: merge the two sets by making one root parent of the other
        parent[rootA] = rootB;
    }
}
