class Solution {
    public boolean matchReplacement(String s, String sub, char[][] mappings) {
        // Build a map where each character maps to a set of characters it can be replaced with
        // Key: original character from sub, Value: set of possible replacement characters
        Map<Character, Set<Character>> replacementMap = new HashMap<>();
      
        // Process each mapping rule [original, replacement]
        for (char[] mapping : mappings) {
            char originalChar = mapping[0];
            char replacementChar = mapping[1];
          
            // If the original character doesn't exist in map, create a new HashSet for it
            // Then add the replacement character to the set
            replacementMap.computeIfAbsent(originalChar, key -> new HashSet<>())
                         .add(replacementChar);
        }
      
        int mainStringLength = s.length();
        int subStringLength = sub.length();
      
        // Try to match substring starting from each possible position in the main string
        for (int startIndex = 0; startIndex <= mainStringLength - subStringLength; startIndex++) {
            boolean isMatch = true;
          
            // Check if substring matches at current starting position
            for (int subIndex = 0; subIndex < subStringLength && isMatch; subIndex++) {
                char mainChar = s.charAt(startIndex + subIndex);
                char subChar = sub.charAt(subIndex);
              
                // Characters must either be equal, or mainChar must be a valid replacement for subChar
                boolean charactersMatch = (mainChar == subChar);
                boolean isValidReplacement = replacementMap.getOrDefault(subChar, Collections.emptySet())
                                                           .contains(mainChar);
              
                if (!charactersMatch && !isValidReplacement) {
                    isMatch = false;
                }
            }
          
            // If we found a complete match at this position, return true
            if (isMatch) {
                return true;
            }
        }
      
        // No match found at any starting position
        return false;
    }
}
