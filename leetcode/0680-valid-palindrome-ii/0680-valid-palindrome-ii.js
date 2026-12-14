
/**
 * Determines if a string can be a palindrome after deleting at most one character
 * @param {string} s - The input string to check
 * @returns {boolean} true if the string is a valid palindrome (with at most one deletion), false otherwise
 */
function validPalindrome(s) {
    /**
     * Helper function to check if a substring is a palindrome
     * @param {number} leftIndex - Starting index for comparison
     * @param {number} rightIndex - Ending index for comparison
     * @returns {boolean} true if the substring is a palindrome
     */
    const isPalindromeInRange = (leftIndex, rightIndex) => {
        // Compare characters from both ends moving towards the center
        while (leftIndex < rightIndex) {
            if (s[leftIndex] !== s[rightIndex]) {
                return false;
            }
            leftIndex++;
            rightIndex--;
        }
        return true;
    };

    // Initialize two pointers at the start and end of the string
    let leftPointer = 0;
    let rightPointer = s.length - 1;

    // Compare characters from both ends
    while (leftPointer < rightPointer) {
        if (s[leftPointer] !== s[rightPointer]) {
            // If mismatch found, try deleting either the left or right character
            // Check if remaining substring is a palindrome after deletion
            return isPalindromeInRange(leftPointer + 1, rightPointer) ||
                   isPalindromeInRange(leftPointer, rightPointer - 1);
        }

        leftPointer++;
        rightPointer--;
    }

    // If no mismatches found, the string is already a palindrome
    return true;
}
