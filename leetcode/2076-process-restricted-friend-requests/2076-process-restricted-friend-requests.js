/**
 * Process friend requests with restrictions using Union-Find data structure
 * @param n - Number of people (indexed from 0 to n-1)
 * @param restrictions - Array of pairs [x, y] where x and y cannot be friends (directly or indirectly)
 * @param requests - Array of friend requests [u, v] to process in order
 * @returns Array of booleans indicating whether each request was successful
 */
function friendRequests(n, restrictions, requests) {
    // Initialize parent array for Union-Find structure
    const parent = Array.from({ length: n }, (_, index) => index);

    /**
     * Find the root parent of a node with path compression
     * @param node - The node to find the root parent for
     * @returns The root parent of the node
     */
    const findRoot = (node) => {
        if (parent[node] !== node) {
            parent[node] = findRoot(parent[node]);
        }
        return parent[node];
    };

    // Array to store the results for each request
    const results = [];

    // Process each friend request
    for (const [user1, user2] of requests) {
        const root1 = findRoot(user1);
        const root2 = findRoot(user2);

        // If both users are already in the same group
        if (root1 === root2) {
            results.push(true);
        } else {
            // Check if merging these two groups would violate any restrictions
            let isValid = true;

            for (const [restrictedUser1, restrictedUser2] of restrictions) {
                const restrictedRoot1 = findRoot(restrictedUser1);
                const restrictedRoot2 = findRoot(restrictedUser2);

                if (
                    (restrictedRoot1 === root1 && restrictedRoot2 === root2) ||
                    (restrictedRoot1 === root2 && restrictedRoot2 === root1)
                ) {
                    isValid = false;
                    break;
                }
            }

            results.push(isValid);

            // If the request is valid, merge the two groups
            if (isValid) {
                parent[root1] = root2;
            }
        }
    }

    return results;
}