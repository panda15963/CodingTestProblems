
/**
 * Finds the second highest digit in a string.
 *
 * @param {string} s - Input string containing characters and digits
 * @returns {number} The second highest digit, or -1 if not found
 */
function secondHighest(s) {
    // Initialize highest and second highest digits
    let highestDigit = -1;
    let secondHighestDigit = -1;

    // Iterate through each character
    for (const char of s) {

        // Check if the character is a digit (0-9)
        if (char >= '0' && char <= '9') {

            // Convert character to a number
            const digitValue = char.charCodeAt(0) - '0'.charCodeAt(0);

            // Update highest and second highest digits
            if (digitValue > highestDigit) {

                // Move current highest to second highest
                secondHighestDigit = highestDigit;
                highestDigit = digitValue;

            } else if (
                digitValue !== highestDigit &&
                digitValue > secondHighestDigit
            ) {

                // Update second highest digit
                secondHighestDigit = digitValue;
            }
        }
    }

    return secondHighestDigit;
}
