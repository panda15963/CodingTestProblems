/**
 * Finds the second highest digit in a string
 * @param s - Input string containing characters and digits
 * @returns The second highest digit, or -1 if not found
 */
function secondHighest(s: string): number {
    // Initialize tracking variables for highest and second highest digits
    let highestDigit: number = -1;
    let secondHighestDigit: number = -1;
  
    // Iterate through each character in the string
    for (const char of s) {
        // Check if the character is a digit (0-9)
        if (char >= '0' && char <= '9') {
            // Convert character to its numeric value
            const digitValue: number = char.charCodeAt(0) - '0'.charCodeAt(0);
          
            // Update highest and second highest values accordingly
            if (digitValue > highestDigit) {
                // New highest found: shift current highest to second highest
                secondHighestDigit = highestDigit;
                highestDigit = digitValue;
            } else if (digitValue !== highestDigit && digitValue > secondHighestDigit) {
                // New second highest found (not equal to highest)
                secondHighestDigit = digitValue;
            }
        }
    }
  
    return secondHighestDigit;
}
