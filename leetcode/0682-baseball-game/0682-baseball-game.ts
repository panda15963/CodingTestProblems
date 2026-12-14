/**
 * Calculate the sum of points in a baseball game based on operations
 * @param operations - Array of strings representing operations
 * @returns The sum of all valid points
 */
function calPoints(operations: string[]): number {
    // Stack to store valid scores
    const scoreStack: number[] = [];
  
    // Process each operation
    for (const operation of operations) {
        if (operation === '+') {
            // Add sum of last two scores
            const lastScore = scoreStack.at(-1)!;
            const secondLastScore = scoreStack.at(-2)!;
            scoreStack.push(lastScore + secondLastScore);
        } else if (operation === 'D') {
            // Double the last score (using left shift for multiplication by 2)
            const lastScore = scoreStack.at(-1)!;
            scoreStack.push(lastScore << 1);
        } else if (operation === 'C') {
            // Cancel/remove the last score
            scoreStack.pop();
        } else {
            // Parse and add numeric score
            scoreStack.push(Number(operation));
        }
    }
  
    // Calculate and return the sum of all scores
    return scoreStack.reduce((sum, score) => sum + score, 0);
}
