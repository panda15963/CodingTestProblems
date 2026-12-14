class Solution {
    public int calPoints(String[] operations) {
        // Use a stack to track scores
        Deque<Integer> scoreStack = new ArrayDeque<>();
      
        // Process each operation
        for (String operation : operations) {
            if ("+".equals(operation)) {
                // Add sum of last two scores
                int lastScore = scoreStack.pop();
                int secondLastScore = scoreStack.peek();
                scoreStack.push(lastScore);  // Restore the last score
                scoreStack.push(lastScore + secondLastScore);  // Push the sum
            } else if ("D".equals(operation)) {
                // Double the last score
                scoreStack.push(scoreStack.peek() * 2);  // Using multiplication instead of bit shift for clarity
            } else if ("C".equals(operation)) {
                // Cancel the last score
                scoreStack.pop();
            } else {
                // Record a new score (numeric value)
                scoreStack.push(Integer.parseInt(operation));
            }
        }
      
        // Calculate and return the sum of all scores
        return scoreStack.stream()
                .mapToInt(Integer::intValue)
                .sum();
    }
}
