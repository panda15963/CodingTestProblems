/**
 * Sorts items based on group constraints and dependency relationships
 * @param n - Number of items
 * @param m - Number of initial groups
 * @param group - Array where group[i] is the group of item i (-1 means no group)
 * @param beforeItems - Array where beforeItems[i] contains items that must come before item i
 * @returns Sorted array of items, or empty array if no valid ordering exists
 */
function sortItems(n: number, m: number, group: number[], beforeItems: number[][]): number[] {
    // Track next available group ID for ungrouped items
    let nextGroupId = m;
  
    // Initialize data structures
    // groupItems[i] contains all items belonging to group i
    const groupItems: number[][] = new Array(n + m).fill(0).map(() => []);
    // itemDegree[i] tracks in-degree for item i within its group
    const itemDegree: number[] = new Array(n).fill(0);
    // groupDegree[i] tracks in-degree for group i
    const groupDegree: number[] = new Array(n + m).fill(0);
    // itemGraph[i] contains items that depend on item i within the same group
    const itemGraph: number[][] = new Array(n).fill(0).map(() => []);
    // groupGraph[i] contains groups that depend on group i
    const groupGraph: number[][] = new Array(n + m).fill(0).map(() => []);
  
    // Assign ungrouped items to new groups and populate groupItems
    for (let i = 0; i < n; i++) {
        if (group[i] === -1) {
            // Assign ungrouped item to a new unique group
            group[i] = nextGroupId++;
        }
        groupItems[group[i]].push(i);
    }
  
    // Build dependency graphs for both items and groups
    for (let currentItem = 0; currentItem < n; currentItem++) {
        for (const prerequisiteItem of beforeItems[currentItem]) {
            if (group[currentItem] === group[prerequisiteItem]) {
                // Same group: add edge in item graph
                itemDegree[currentItem]++;
                itemGraph[prerequisiteItem].push(currentItem);
            } else {
                // Different groups: add edge in group graph
                groupDegree[group[currentItem]]++;
                groupGraph[group[prerequisiteItem]].push(group[currentItem]);
            }
        }
    }
  
    // Create array of all group IDs for topological sorting
    const allGroupIds = new Array(n + m).fill(0).map((_, index) => index);
  
    /**
     * Performs topological sort using Kahn's algorithm
     * @param graph - Adjacency list representation of the graph
     * @param degree - In-degree array for nodes
     * @param nodes - Array of nodes to sort
     * @returns Topologically sorted array, or empty array if cycle detected
     */
    const topologicalSort = (graph: number[][], degree: number[], nodes: number[]): number[] => {
        const queue: number[] = [];
      
        // Find all nodes with in-degree 0
        for (const node of nodes) {
            if (degree[node] === 0) {
                queue.push(node);
            }
        }
      
        const result: number[] = [];
      
        // Process nodes with BFS
        while (queue.length > 0) {
            const currentNode = queue.pop()!;
            result.push(currentNode);
          
            // Decrease in-degree for all neighbors
            for (const neighbor of graph[currentNode]) {
                degree[neighbor]--;
                if (degree[neighbor] === 0) {
                    queue.push(neighbor);
                }
            }
        }
      
        // Check if all nodes were processed (no cycle)
        return result.length === nodes.length ? result : [];
    };
  
    // Sort groups topologically
    const sortedGroups = topologicalSort(groupGraph, groupDegree, allGroupIds);
    if (sortedGroups.length === 0) {
        // Cycle detected in group dependencies
        return [];
    }
  
    const finalResult: number[] = [];
  
    // Process each group in sorted order
    for (const groupId of sortedGroups) {
        const itemsInGroup = groupItems[groupId];
      
        // Sort items within the current group
        const sortedItemsInGroup = topologicalSort(itemGraph, itemDegree, itemsInGroup);
      
        // Check if all items in the group were successfully sorted
        if (sortedItemsInGroup.length !== itemsInGroup.length) {
            // Cycle detected within group
            return [];
        }
      
        // Add sorted items to final result
        finalResult.push(...sortedItemsInGroup);
    }
  
    return finalResult;
}
