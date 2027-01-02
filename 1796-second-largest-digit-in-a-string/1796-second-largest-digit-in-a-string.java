class Solution {
    /**
     * Finds the second highest digit in a string.
     * 
     * @param s the input string containing alphanumeric characters
     * @return the second highest digit, or -1 if it doesn't exist
     */
    public int secondHighest(String s) {
        // Initialize variables to track the highest and second highest digits
        int highestDigit = -1;
        int secondHighestDigit = -1;
      
        // Iterate through each character in the string
        for (int index = 0; index < s.length(); index++) {
            char currentChar = s.charAt(index);
          
            // Check if the current character is a digit
            if (Character.isDigit(currentChar)) {
                // Convert character digit to integer value
                int digitValue = currentChar - '0';
              
                // Update highest and second highest based on current digit
                if (digitValue > highestDigit) {
                    // Current digit becomes new highest, previous highest becomes second
                    secondHighestDigit = highestDigit;
                    highestDigit = digitValue;
                } else if (digitValue > secondHighestDigit && digitValue < highestDigit) {
                    // Current digit is between second highest and highest
                    secondHighestDigit = digitValue;
                }
            }
        }
      
        // Return the second highest digit (or -1 if not found)
        return secondHighestDigit;
    }
}
