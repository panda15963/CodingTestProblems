/**
 * Determines if four cards can be combined using +, -, *, / to get 24
 * @param cards - Array of 4 numbers representing card values
 * @returns true if the cards can make 24, false otherwise
 */
function judgePoint24(cards: number[]): boolean {
    // Define the four basic arithmetic operations
    const operations: string[] = ['+', '-', '*', '/'];
  
    /**
     * Recursive DFS function to try all possible combinations of numbers and operations
     * @param numbers - Current array of numbers to work with
     * @returns true if current combination can reach 24
     */
    const depthFirstSearch = (numbers: number[]): boolean => {
        const count: number = numbers.length;
      
        // Base case: if only one number left, check if it equals 24
        if (count === 1) {
            // Use epsilon comparison for floating point precision
            return Math.abs(numbers[0] - 24) < 1e-6;
        }
      
        let found: boolean = false;
      
        // Try all pairs of numbers
        for (let firstIndex = 0; firstIndex < count; firstIndex++) {
            for (let secondIndex = 0; secondIndex < count; secondIndex++) {
                // Skip if same number (can't combine a number with itself)
                if (firstIndex !== secondIndex) {
                    // Create new array with remaining numbers (excluding the pair)
                    const nextNumbers: number[] = [];
                    for (let k = 0; k < count; k++) {
                        if (k !== firstIndex && k !== secondIndex) {
                            nextNumbers.push(numbers[k]);
                        }
                    }
                  
                    // Try all four operations on the selected pair
                    for (const operation of operations) {
                        // Calculate result based on operation
                        switch (operation) {
                            case '/':
                                // Avoid division by zero
                                if (numbers[secondIndex] === 0) {
                                    continue;
                                }
                                nextNumbers.push(numbers[firstIndex] / numbers[secondIndex]);
                                break;
                            case '*':
                                nextNumbers.push(numbers[firstIndex] * numbers[secondIndex]);
                                break;
                            case '+':
                                nextNumbers.push(numbers[firstIndex] + numbers[secondIndex]);
                                break;
                            case '-':
                                nextNumbers.push(numbers[firstIndex] - numbers[secondIndex]);
                                break;
                        }
                      
                        // Recursively check if this path leads to 24
                        found = found || depthFirstSearch(nextNumbers);
                      
                        // Early return if solution found
                        if (found) {
                            return true;
                        }
                      
                        // Backtrack: remove the result to try next operation
                        nextNumbers.pop();
                    }
                }
            }
        }
      
        return found;
    };
  
    // Start the recursive search with the initial cards
    return depthFirstSearch(cards);
}
