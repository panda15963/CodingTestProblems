class Solution {
    // Parent array for Union-Find data structure
    private int[] parent;

    /**
     * Process friend requests and determine which can be accepted based on restrictions.
     * @param n The number of people (nodes 0 to n-1)
     * @param restrictions Array of restricted pairs that cannot be in the same friend group
     * @param requests Array of friend requests to process
     * @return Boolean array indicating whether each request can be accepted
     */
    public boolean[] friendRequests(int n, int[][] restrictions, int[][] requests) {
        // Initialize Union-Find structure with each person as their own parent
        parent = new int[n];
        for (int i = 0; i < n; i++) {
            parent[i] = i;
        }
      
        int requestCount = requests.length;
        boolean[] result = new boolean[requestCount];
      
        // Process each friend request sequentially
        for (int i = 0; i < requestCount; i++) {
            int person1 = requests[i][0];
            int person2 = requests[i][1];
          
            // Find the root representatives of both people
            int root1 = find(person1);
            int root2 = find(person2);
          
            // If already in the same friend group, request can be accepted
            if (root1 == root2) {
                result[i] = true;
            } else {
                // Check if merging these groups would violate any restriction
                boolean canMerge = true;
              
                for (int[] restriction : restrictions) {
                    int restrictedPerson1 = restriction[0];
                    int restrictedPerson2 = restriction[1];
                  
                    // Find roots of the restricted pair
                    int restrictedRoot1 = find(restrictedPerson1);
                    int restrictedRoot2 = find(restrictedPerson2);
                  
                    // Check if merging would connect the restricted pair
                    if ((root1 == restrictedRoot1 && root2 == restrictedRoot2) || 
                        (root1 == restrictedRoot2 && root2 == restrictedRoot1)) {
                        canMerge = false;
                        break;
                    }
                }
              
                // If no restrictions are violated, accept the request and merge groups
                if (canMerge) {
                    result[i] = true;
                    parent[root1] = root2;  // Union operation: merge the two groups
                }
            }
        }
      
        return result;
    }

    /**
     * Find operation with path compression for Union-Find.
     * @param x The node to find the root for
     * @return The root representative of the node's group
     */
    private int find(int x) {
        // Path compression: make all nodes point directly to root
        if (parent[x] != x) {
            parent[x] = find(parent[x]);
        }
        return parent[x];
    }
}
