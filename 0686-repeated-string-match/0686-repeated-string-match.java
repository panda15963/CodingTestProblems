class Solution {
    public int repeatedStringMatch(String a, String b) {
        int lengthA = a.length();
        int lengthB = b.length();
      
        // Calculate minimum number of repetitions needed
        // This ensures the repeated string is at least as long as b
        int minRepetitions = (lengthB + lengthA - 1) / lengthA;
      
        // Build initial repeated string with minimum repetitions
        StringBuilder repeatedString = new StringBuilder(a.repeat(minRepetitions));
      
        // Try up to 3 additional repetitions to find b as substring
        // We need at most 2 extra repetitions to handle edge cases where
        // b starts near the end of one repetition and ends in the next
        for (int additionalAttempts = 0; additionalAttempts < 3; additionalAttempts++) {
            // Check if current repeated string contains b
            if (repeatedString.toString().contains(b)) {
                return minRepetitions;
            }
          
            // Add one more repetition of a and increment counter
            minRepetitions++;
            repeatedString.append(a);
        }
      
        // If b is not found after sufficient repetitions, return -1
        return -1;
    }
}
