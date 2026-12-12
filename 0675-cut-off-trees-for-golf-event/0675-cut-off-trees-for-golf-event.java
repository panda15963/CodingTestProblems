class Solution {
    // Distance array to track shortest distances to each cell (max 60x60 grid = 3600 cells)
    private int[] distance = new int[3600];
    private List<List<Integer>> forest;
    private int rows;
    private int cols;

    /**
     * Main method to calculate minimum steps to cut all trees in height order
     * @param forest 2D grid where 0 = obstacle, 1 = empty, >1 = tree with height
     * @return minimum steps to cut all trees, or -1 if impossible
     */
    public int cutOffTree(List<List<Integer>> forest) {
        this.forest = forest;
        rows = forest.size();
        cols = forest.get(0).size();
      
        // Collect all trees with their heights and positions
        List<int[]> trees = new ArrayList<>();
        for (int row = 0; row < rows; row++) {
            for (int col = 0; col < cols; col++) {
                if (forest.get(row).get(col) > 1) {
                    // Store [height, encoded position] where position = row * cols + col
                    trees.add(new int[] {forest.get(row).get(col), row * cols + col});
                }
            }
        }
      
        // Sort trees by height (ascending order)
        trees.sort(Comparator.comparingInt(tree -> tree[0]));
      
        // Calculate total steps needed
        int totalSteps = 0;
        int currentPosition = 0; // Start at (0, 0) encoded as 0
      
        // Visit each tree in height order
        for (int[] tree : trees) {
            int targetPosition = tree[1];
            int steps = bfs(currentPosition, targetPosition);
          
            // If any tree is unreachable, return -1
            if (steps == -1) {
                return -1;
            }
          
            totalSteps += steps;
            currentPosition = targetPosition;
        }
      
        return totalSteps;
    }

    /**
     * A* search algorithm to find shortest path from start to end
     * @param start encoded starting position
     * @param end encoded ending position
     * @return minimum steps from start to end, or -1 if unreachable
     */
    private int bfs(int start, int end) {
        // Priority queue with [f(n) = g(n) + h(n), position]
        // where g(n) is actual distance, h(n) is heuristic (Manhattan distance)
        PriorityQueue<int[]> priorityQueue = new PriorityQueue<>(
            Comparator.comparingInt(node -> node[0])
        );
      
        priorityQueue.offer(new int[] {getManhattanDistance(start, end), start});
        Arrays.fill(distance, Integer.MAX_VALUE);
        distance[start] = 0;
      
        // Direction vectors for moving up, right, down, left
        int[] directions = {-1, 0, 1, 0, -1};
      
        while (!priorityQueue.isEmpty()) {
            int currentPosition = priorityQueue.poll()[1];
          
            // Reached destination
            if (currentPosition == end) {
                return distance[currentPosition];
            }
          
            // Explore all 4 adjacent cells
            for (int dir = 0; dir < 4; dir++) {
                int newRow = currentPosition / cols + directions[dir];
                int newCol = currentPosition % cols + directions[dir + 1];
              
                // Check if new position is valid and not an obstacle
                if (newRow >= 0 && newRow < rows && newCol >= 0 && newCol < cols 
                    && forest.get(newRow).get(newCol) > 0) {
                  
                    int newPosition = newRow * cols + newCol;
                    int newDistance = distance[currentPosition] + 1;
                  
                    // Update if we found a shorter path
                    if (distance[newPosition] > newDistance) {
                        distance[newPosition] = newDistance;
                        int priority = newDistance + getManhattanDistance(newPosition, end);
                        priorityQueue.offer(new int[] {priority, newPosition});
                    }
                }
            }
        }
      
        // Target is unreachable
        return -1;
    }

    /**
     * Calculate Manhattan distance heuristic between two positions
     * @param start encoded starting position
     * @param end encoded ending position
     * @return Manhattan distance between the two positions
     */
    private int getManhattanDistance(int start, int end) {
        int startRow = start / cols;
        int startCol = start % cols;
        int endRow = end / cols;
        int endCol = end % cols;
        return Math.abs(startRow - endRow) + Math.abs(startCol - endCol);
    }
}
