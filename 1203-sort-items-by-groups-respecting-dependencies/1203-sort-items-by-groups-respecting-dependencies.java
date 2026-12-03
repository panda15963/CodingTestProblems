class Solution {
    public int[] sortItems(int n, int m, int[] group, List<List<Integer>> beforeItems) {
        // Assign unique group IDs to items without a group (group == -1)
        int nextGroupId = m;
      
        // Initialize data structures for group and item management
        List<Integer>[] groupItems = new List[n + m];  // Items belonging to each group
        int[] itemInDegree = new int[n];                // In-degree for each item
        int[] groupInDegree = new int[n + m];           // In-degree for each group
        List<Integer>[] itemGraph = new List[n];        // Dependency graph for items
        List<Integer>[] groupGraph = new List[n + m];   // Dependency graph for groups
      
        // Initialize all lists
        Arrays.setAll(groupItems, k -> new ArrayList<>());
        Arrays.setAll(itemGraph, k -> new ArrayList<>());
        Arrays.setAll(groupGraph, k -> new ArrayList<>());
      
        // Assign unique group IDs to ungrouped items and populate groupItems
        for (int item = 0; item < n; item++) {
            if (group[item] == -1) {
                group[item] = nextGroupId++;
            }
            groupItems[group[item]].add(item);
        }
      
        // Build dependency graphs based on beforeItems constraints
        for (int currentItem = 0; currentItem < n; currentItem++) {
            for (int prerequisiteItem : beforeItems.get(currentItem)) {
                if (group[currentItem] == group[prerequisiteItem]) {
                    // Same group: add item-level dependency
                    itemInDegree[currentItem]++;
                    itemGraph[prerequisiteItem].add(currentItem);
                } else {
                    // Different groups: add group-level dependency
                    groupInDegree[group[currentItem]]++;
                    groupGraph[group[prerequisiteItem]].add(group[currentItem]);
                }
            }
        }
      
        // Create list of all group IDs for topological sort
        List<Integer> allGroups = new ArrayList<>();
        for (int groupId = 0; groupId < n + m; groupId++) {
            allGroups.add(groupId);
        }
      
        // Perform topological sort on groups
        List<Integer> groupOrder = topoSort(groupInDegree, groupGraph, allGroups);
        if (groupOrder.isEmpty()) {
            return new int[0];  // Cycle detected in group dependencies
        }
      
        // Process each group in topological order
        List<Integer> result = new ArrayList<>();
        for (int groupId : groupOrder) {
            List<Integer> itemsInGroup = groupItems[groupId];
          
            // Perform topological sort on items within the group
            List<Integer> itemOrder = topoSort(itemInDegree, itemGraph, itemsInGroup);
            if (itemOrder.size() != itemsInGroup.size()) {
                return new int[0];  // Cycle detected in item dependencies
            }
          
            result.addAll(itemOrder);
        }
      
        // Convert result list to array
        return result.stream().mapToInt(Integer::intValue).toArray();
    }
  
    /**
     * Performs topological sort using Kahn's algorithm
     * @param inDegree Array of in-degrees for nodes
     * @param graph Adjacency list representation of the graph
     * @param nodes List of nodes to be sorted
     * @return Topologically sorted list of nodes, or empty list if cycle exists
     */
    private List<Integer> topoSort(int[] inDegree, List<Integer>[] graph, List<Integer> nodes) {
        // Initialize queue with nodes having zero in-degree
        Deque<Integer> queue = new ArrayDeque<>();
        for (int node : nodes) {
            if (inDegree[node] == 0) {
                queue.offer(node);
            }
        }
      
        // Process nodes in topological order
        List<Integer> sortedNodes = new ArrayList<>();
        while (!queue.isEmpty()) {
            int currentNode = queue.poll();
            sortedNodes.add(currentNode);
          
            // Reduce in-degree for adjacent nodes
            for (int adjacentNode : graph[currentNode]) {
                if (--inDegree[adjacentNode] == 0) {
                    queue.offer(adjacentNode);
                }
            }
        }
      
        // Return sorted list if all nodes are processed, otherwise return empty list (cycle exists)
        return sortedNodes.size() == nodes.size() ? sortedNodes : List.of();
    }
}
