/**
 * Trie (Prefix Tree) implementation for efficient string storage and search
 */
class Trie {
    // Array to store child nodes for each letter (a-z)
    private Trie[] children = new Trie[26];
    // Flag to mark if current node represents end of a word
    private boolean isEnd;

    /**
     * Inserts a word into the trie
     * @param word The word to insert
     */
    public void insert(String word) {
        Trie currentNode = this;
      
        // Traverse through each character in the word
        for (char character : word.toCharArray()) {
            int index = character - 'a';
          
            // Create new node if path doesn't exist
            if (currentNode.children[index] == null) {
                currentNode.children[index] = new Trie();
            }
          
            // Move to the child node
            currentNode = currentNode.children[index];
        }
      
        // Mark the last node as end of word
        currentNode.isEnd = true;
    }

    /**
     * Searches for a word with exactly one character difference
     * @param word The word to search for
     * @return true if a word exists with exactly one character difference
     */
    public boolean search(String word) {
        return dfs(word, 0, this, 0);
    }

    /**
     * Depth-first search to find a word with specified number of differences
     * @param word The target word to search
     * @param charIndex Current character index being processed
     * @param currentNode Current trie node being explored
     * @param diffCount Number of character differences encountered so far
     * @return true if valid word found with exactly one difference
     */
    private boolean dfs(String word, int charIndex, Trie currentNode, int diffCount) {
        // Base case: reached end of word
        if (charIndex == word.length()) {
            // Valid only if exactly one difference and current node is end of a word
            return diffCount == 1 && currentNode.isEnd;
        }
      
        // Get the index for current character
        int currentCharIndex = word.charAt(charIndex) - 'a';
      
        // Try following the exact path (no additional difference)
        if (currentNode.children[currentCharIndex] != null) {
            if (dfs(word, charIndex + 1, currentNode.children[currentCharIndex], diffCount)) {
                return true;
            }
        }
      
        // If no difference used yet, try all other possible characters (introducing one difference)
        if (diffCount == 0) {
            for (int alternativeIndex = 0; alternativeIndex < 26; alternativeIndex++) {
                // Skip the original character and null children
                if (alternativeIndex != currentCharIndex && currentNode.children[alternativeIndex] != null) {
                    // Continue search with one difference counted
                    if (dfs(word, charIndex + 1, currentNode.children[alternativeIndex], 1)) {
                        return true;
                    }
                }
            }
        }
      
        return false;
    }
}

/**
 * Magic Dictionary that supports searching for words with exactly one character modification
 */
class MagicDictionary {
    // Trie data structure to store dictionary words
    private Trie trie = new Trie();

    /**
     * Constructor for MagicDictionary
     */
    public MagicDictionary() {
        // Initialize with empty trie (already done in field declaration)
    }

    /**
     * Builds the dictionary from an array of words
     * @param dictionary Array of words to add to the dictionary
     */
    public void buildDict(String[] dictionary) {
        // Insert each word into the trie
        for (String word : dictionary) {
            trie.insert(word);
        }
    }

    /**
     * Searches if there exists a word in the dictionary that differs by exactly one character
     * @param searchWord The word to search for
     * @return true if such a word exists in the dictionary
     */
    public boolean search(String searchWord) {
        return trie.search(searchWord);
    }
}

/**
 * Your MagicDictionary object will be instantiated and called as such:
 * MagicDictionary obj = new MagicDictionary();
 * obj.buildDict(dictionary);
 * boolean param_2 = obj.search(searchWord);
 */
