class Solution {
    public int minStickers(String[] stickers, String target) {
        int targetLength = target.length();
      
        // Queue for BFS traversal, storing bitmask states
        Deque<Integer> queue = new ArrayDeque<>();
        queue.offer(0); // Start with empty state (no characters covered)
      
        // Track visited states to avoid redundant processing
        // Each bit represents whether a character in target is covered
        boolean[] visited = new boolean[1 << targetLength];
        visited[0] = true;
      
        // BFS level by level, each level represents using one more sticker
        for (int stickersUsed = 0; !queue.isEmpty(); stickersUsed++) {
            int levelSize = queue.size();
          
            // Process all states at current level
            for (int i = 0; i < levelSize; i++) {
                int currentState = queue.poll();
              
                // Check if all target characters are covered
                if (currentState == (1 << targetLength) - 1) {
                    return stickersUsed;
                }
              
                // Try each sticker
                for (String sticker : stickers) {
                    // Count available characters in current sticker
                    int[] charCount = new int[26];
                    for (char ch : sticker.toCharArray()) {
                        charCount[ch - 'a']++;
                    }
                  
                    // Build next state by using characters from this sticker
                    int nextState = currentState;
                    for (int j = 0; j < targetLength; j++) {
                        int charIndex = target.charAt(j) - 'a';
                      
                        // If this position is not covered and sticker has this character
                        if ((currentState >> j & 1) == 0 && charCount[charIndex] > 0) {
                            charCount[charIndex]--;
                            nextState |= 1 << j; // Mark this position as covered
                        }
                    }
                  
                    // Add new state to queue if not visited
                    if (!visited[nextState]) {
                        visited[nextState] = true;
                        queue.offer(nextState);
                    }
                }
            }
        }
      
        // Target cannot be formed with given stickers
        return -1;
    }
}
