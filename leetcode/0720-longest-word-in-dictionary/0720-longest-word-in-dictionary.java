/**
 * Trie (Prefix Tree) data structure implementation
 * Used for efficient string prefix searching and validation
 */
class Trie {
    // Array to store 26 children nodes (one for each lowercase letter a-z)
    private Trie[] children = new Trie[26];
    // Flag to mark if current node represents end of a word
    private boolean isEnd = false;

    /**
     * Inserts a word into the trie
     * @param word The word to insert
     */
    public void insert(String word) {
        Trie currentNode = this;
      
        // Traverse each character in the word
        for (char character : word.toCharArray()) {
            // Calculate array index (0-25) for the character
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
     * Searches for a word in the trie with special condition:
     * Every prefix of the word must also be a complete word
     * @param word The word to search
     * @return true if word exists and all its prefixes are complete words
     */
    public boolean search(String word) {
        Trie currentNode = this;
      
        // Check each character in the word
        for (char character : word.toCharArray()) {
            // Calculate array index for the character
            int index = character - 'a';
          
            // Return false if path doesn't exist or prefix is not a complete word
            if (currentNode.children[index] == null || !currentNode.children[index].isEnd) {
                return false;
            }
          
            // Move to the child node
            currentNode = currentNode.children[index];
        }
      
        return true;
    }
}

/**
 * Solution class for finding the longest word that can be built
 * one character at a time by other words in the array
 */
class Solution {
    /**
     * Finds the longest word where every prefix is also a word in the array
     * If multiple words have same length, returns the lexicographically smallest
     * @param words Array of words to process
     * @return The longest valid word, or empty string if none exists
     */
    public String longestWord(String[] words) {
        // Initialize trie and insert all words
        Trie trie = new Trie();
        for (String word : words) {
            trie.insert(word);
        }
      
        // Track the best answer found so far
        String answer = "";
      
        // Check each word to see if it's valid
        for (String word : words) {
            // Word is valid if all its prefixes exist as complete words
            if (trie.search(word)) {
                // Update answer if current word is longer
                // or same length but lexicographically smaller
                if (answer.length() < word.length() || 
                    (answer.length() == word.length() && word.compareTo(answer) < 0)) {
                    answer = word;
                }
            }
        }
      
        return answer;
    }
}
