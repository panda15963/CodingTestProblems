
/**
 * Sorts items based on group constraints and dependency relationships.
 *
 * @param {number} n - Number of items
 * @param {number} m - Number of initial groups
 * @param {number[]} group - Group assignment for each item
 * @param {number[][]} beforeItems - Dependency relationships
 * @return {number[]}
 */
function sortItems(n, m, group, beforeItems) {
    // Track next available group ID
    let nextGroupId = m;

    // Initialize data structures
    const groupItems = new Array(n + m)
        .fill(0)
        .map(() => []);

    const itemDegree = new Array(n).fill(0);
    const groupDegree = new Array(n + m).fill(0);

    const itemGraph = new Array(n)
        .fill(0)
        .map(() => []);

    const groupGraph = new Array(n + m)
        .fill(0)
        .map(() => []);

    // Assign ungrouped items to new groups
    for (let i = 0; i < n; i++) {
        if (group[i] === -1) {
            group[i] = nextGroupId++;
        }

        groupItems[group[i]].push(i);
    }

    // Build dependency graphs
    for (let currentItem = 0; currentItem < n; currentItem++) {
        for (const prerequisiteItem of beforeItems[currentItem]) {
            if (group[currentItem] === group[prerequisiteItem]) {
                // Same group: add edge to item graph
                itemDegree[currentItem]++;
                itemGraph[prerequisiteItem].push(currentItem);
            } else {
                // Different groups: add edge to group graph
                groupDegree[group[currentItem]]++;
                groupGraph[group[prerequisiteItem]].push(
                    group[currentItem]
                );
            }
        }
    }

    // Create array of all group IDs
    const allGroupIds = new Array(n + m)
        .fill(0)
        .map((_, index) => index);

    /**
     * Performs topological sorting using Kahn's algorithm.
     *
     * @param {number[][]} graph
     * @param {number[]} degree
     * @param {number[]} nodes
     * @return {number[]}
     */
    const topologicalSort = (graph, degree, nodes) => {
        const queue = [];

        // Find all nodes with in-degree 0
        for (const node of nodes) {
            if (degree[node] === 0) {
                queue.push(node);
            }
        }

        const result = [];

        // Process nodes using BFS
        while (queue.length > 0) {
            const currentNode = queue.pop();
            result.push(currentNode);

            // Decrease in-degree of neighbors
            for (const neighbor of graph[currentNode]) {
                degree[neighbor]--;

                if (degree[neighbor] === 0) {
                    queue.push(neighbor);
                }
            }
        }

        // Check for cycles
        return result.length === nodes.length ? result : [];
    };

    // Topologically sort groups
    const sortedGroups = topologicalSort(
        groupGraph,
        groupDegree,
        allGroupIds
    );

    if (sortedGroups.length === 0) {
        return [];
    }

    const finalResult = [];

    // Process each group in sorted order
    for (const groupId of sortedGroups) {
        const itemsInGroup = groupItems[groupId];

        // Topologically sort items within the group
        const sortedItemsInGroup = topologicalSort(
            itemGraph,
            itemDegree,
            itemsInGroup
        );

        // Check for cycles within the group
        if (sortedItemsInGroup.length !== itemsInGroup.length) {
            return [];
        }

        // Add sorted items to final result
        finalResult.push(...sortedItemsInGroup);
    }

    return finalResult;
}
