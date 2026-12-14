class Solution {
    private char[] charArray;

    /**
     * Determines if a string can be a palindrome after deleting at most one character.
     * Uses two-pointer technique to check from both ends of the string.
     * 
     * @param s The input string to validate
     * @return true if the string is a palindrome or can become one by removing at most one character
     */
    public boolean validPalindrome(String s) {
        // Convert string to character array for efficient access
        this.charArray = s.toCharArray();
      
        // Initialize two pointers: left pointer at start, right pointer at end
        int left = 0;
        int right = charArray.length - 1;
      
        // Move pointers toward each other
        while (left < right) {
            // If characters at current positions don't match
            if (charArray[left] != charArray[right]) {
                // Try two possibilities:
                // 1. Skip the character at left pointer and check remaining substring
                // 2. Skip the character at right pointer and check remaining substring
                return isPalindrome(left + 1, right) || isPalindrome(left, right - 1);
            }
            // Move both pointers inward
            left++;
            right--;
        }
      
        // If we've checked all characters without mismatch, it's already a palindrome
        return true;
    }

    /**
     * Helper method to check if a substring is a palindrome.
     * 
     * @param left Starting index of the substring
     * @param right Ending index of the substring
     * @return true if the substring from left to right is a palindrome
     */
    private boolean isPalindrome(int left, int right) {
        // Check characters from both ends moving toward the center
        while (left < right) {
            // If any pair of characters doesn't match, it's not a palindrome
            if (charArray[left] != charArray[right]) {
                return false;
            }
            // Move both pointers inward
            left++;
            right--;
        }
        // All character pairs matched, substring is a palindrome
        return true;
    }
}
