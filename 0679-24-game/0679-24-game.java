class Solution {
    // Define available operations
    private final char[] operations = {'+', '-', '*', '/'};
    // Epsilon for floating point comparison
    private static final double EPSILON = 1e-6;
  
    /**
     * Determines if four cards can make 24 using basic arithmetic operations
     * @param cards array of 4 integers representing card values
     * @return true if the cards can make 24, false otherwise
     */
    public boolean judgePoint24(int[] cards) {
        // Convert integer cards to double list for precision in division
        List<Double> numbers = new ArrayList<>();
        for (int card : cards) {
            numbers.add((double) card);
        }
        return backtrack(numbers);
    }
  
    /**
     * Recursively tries all possible combinations of operations on pairs of numbers
     * @param numbers current list of numbers to work with
     * @return true if current combination can reach 24
     */
    private boolean backtrack(List<Double> numbers) {
        int size = numbers.size();
      
        // Base case: if only one number left, check if it equals 24
        if (size == 1) {
            return Math.abs(numbers.get(0) - 24) < EPSILON;
        }
      
        // Try all pairs of numbers
        for (int i = 0; i < size; i++) {
            for (int j = 0; j < size; j++) {
                // Skip if same index
                if (i == j) {
                    continue;
                }
              
                // Create new list with remaining numbers (excluding i and j)
                List<Double> nextNumbers = new ArrayList<>();
                for (int k = 0; k < size; k++) {
                    if (k != i && k != j) {
                        nextNumbers.add(numbers.get(k));
                    }
                }
              
                // Try all operations on the selected pair
                for (char operation : operations) {
                    // Calculate result based on operation
                    double result = 0;
                    boolean validOperation = true;
                  
                    switch (operation) {
                        case '+':
                            result = numbers.get(i) + numbers.get(j);
                            break;
                        case '-':
                            result = numbers.get(i) - numbers.get(j);
                            break;
                        case '*':
                            result = numbers.get(i) * numbers.get(j);
                            break;
                        case '/':
                            // Check for division by zero
                            if (Math.abs(numbers.get(j)) < EPSILON) {
                                validOperation = false;
                            } else {
                                result = numbers.get(i) / numbers.get(j);
                            }
                            break;
                    }
                  
                    // Skip invalid operations
                    if (!validOperation) {
                        continue;
                    }
                  
                    // Add the result to the next list
                    nextNumbers.add(result);
                  
                    // Recursively check if this path leads to 24
                    if (backtrack(nextNumbers)) {
                        return true;
                    }
                  
                    // Backtrack: remove the added result for next iteration
                    nextNumbers.remove(nextNumbers.size() - 1);
                }
            }
        }
      
        return false;
    }
}
