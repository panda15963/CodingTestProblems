class Solution {
    public String toLowerCase(String s) {
        // Convert string to character array for in-place modification
        char[] characters = s.toCharArray();
      
        // Iterate through each character in the array
        for (int i = 0; i < characters.length; i++) {
            // Check if current character is an uppercase letter (A-Z)
            if (characters[i] >= 'A' && characters[i] <= 'Z') {
                // Convert uppercase to lowercase using bitwise OR with 32
                // This works because uppercase and lowercase letters differ by 32 in ASCII
                // 'A' = 65 (01000001), 'a' = 97 (01100001)
                // OR with 32 (00100000) sets the 6th bit, converting to lowercase
                characters[i] |= 32;
            }
        }
      
        // Convert character array back to string and return
        return String.valueOf(characters);
    }
}
