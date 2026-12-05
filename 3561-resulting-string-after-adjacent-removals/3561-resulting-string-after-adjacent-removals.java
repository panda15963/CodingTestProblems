class Solution {
    /**
     * Removes pairs of contiguous alphabet characters from a string.
     * Two characters are considered contiguous if they are adjacent in the alphabet
     * (including wrap-around from 'z' to 'a').
     * 
     * @param s the input string to process
     * @return the resulting string after removing all contiguous pairs
     */
    public String resultingString(String s) {
        // Use StringBuilder as a stack to efficiently add/remove characters
        StringBuilder stack = new StringBuilder();
      
        // Process each character in the input string
        for (char currentChar : s.toCharArray()) {
            // Check if stack is not empty and top of stack forms a contiguous pair with current character
            if (stack.length() > 0 && isContiguous(stack.charAt(stack.length() - 1), currentChar)) {
                // Remove the last character from stack (forms a pair with current character)
                stack.deleteCharAt(stack.length() - 1);
            } else {
                // Add current character to stack (no contiguous pair found)
                stack.append(currentChar);
            }
        }
      
        // Convert StringBuilder to String and return the result
        return stack.toString();
    }

    /**
     * Checks if two characters are contiguous in the alphabet.
     * Characters are contiguous if they are adjacent (e.g., 'a' and 'b', 'y' and 'z')
     * or wrap around (e.g., 'z' and 'a').
     * 
     * @param a the first character
     * @param b the second character
     * @return true if the characters are contiguous, false otherwise
     */
    private boolean isContiguous(char a, char b) {
        // Calculate the absolute difference between character ASCII values
        int difference = Math.abs(a - b);
      
        // Characters are contiguous if difference is 1 (adjacent) or 25 (wrap-around)
        return difference == 1 || difference == 25;
    }
}
