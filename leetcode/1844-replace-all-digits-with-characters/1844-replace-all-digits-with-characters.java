class Solution {
    /**
     * Replaces digits at odd indices with the character that is 
     * the digit's value positions after the preceding character.
     * 
     * @param s the input string containing alternating letters and digits
     * @return the string with digits replaced by shifted characters
     */
    public String replaceDigits(String s) {
        // Convert string to character array for in-place modification
        char[] charArray = s.toCharArray();
      
        // Iterate through odd indices (1, 3, 5, ...) where digits are located
        for (int index = 1; index < charArray.length; index += 2) {
            // Get the character at the previous position (even index)
            char previousChar = charArray[index - 1];
          
            // Convert current digit character to its numeric value
            int shiftAmount = charArray[index] - '0';
          
            // Replace digit with the character shifted from the previous character
            charArray[index] = (char) (previousChar + shiftAmount);
        }
      
        // Convert the modified character array back to string and return
        return String.valueOf(charArray);
    }
}
