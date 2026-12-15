class Solution {
    // Parent array for Union-Find data structure
    private int[] parent;

    /**
     * Finds the redundant edge that forms a cycle in the graph.
     * Uses Union-Find (Disjoint Set Union) to detect cycles.
     * 
     * @param edges Array of edges where each edge connects two nodes
     * @return The redundant edge that creates a cycle
     */
    public int[] findRedundantConnection(int[][] edges) {
        int n = edges.length;
      
        // Initialize parent array where each node is its own parent initially
        parent = new int[n];
        for (int i = 0; i < n; i++) {
            parent[i] = i;
        }
      
        // Process each edge in order
        for (int i = 0; ; i++) {
            // Find the root parents of both nodes (converting 1-indexed to 0-indexed)
            int rootA = find(edges[i][0] - 1);
            int rootB = find(edges[i][1] - 1);
          
            // If both nodes have the same root, adding this edge creates a cycle
            if (rootA == rootB) {
                return edges[i];
            }
          
            // Union: Connect the two components by making one root the parent of the other
            parent[rootA] = rootB;
        }
    }

    /**
     * Finds the root parent of a node using path compression.
     * Path compression optimizes future queries by directly connecting nodes to their root.
     * 
     * @param x The node to find the root parent for
     * @return The root parent of node x
     */
    private int find(int x) {
        // If x is not its own parent, recursively find the root and compress the path
        if (parent[x] != x) {
            parent[x] = find(parent[x]);
        }
        return parent[x];
    }
}
