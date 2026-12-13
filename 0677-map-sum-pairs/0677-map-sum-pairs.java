/**
 * Trie node implementation for prefix sum calculation
 */
class Trie {
    // Array to store 26 lowercase English letters
    private Trie[] children = new Trie[26];
    // Sum of all values for strings passing through this node
    private int sum;

    /**
     * Inserts a word into the trie and updates sum values along the path
     * @param word the word to insert
     * @param delta the value to add to each node along the path
     */
    public void insert(String word, int delta) {
        Trie currentNode = this;
      
        // Traverse each character in the word
        for (int i = 0; i < word.length(); i++) {
            // Calculate array index for the character (0-25)
            int index = word.charAt(i) - 'a';
          
            // Create new node if path doesn't exist
            if (currentNode.children[index] == null) {
                currentNode.children[index] = new Trie();
            }
          
            // Move to child node
            currentNode = currentNode.children[index];
            // Update sum value at this node
            currentNode.sum += delta;
        }
    }

    /**
     * Searches for a prefix and returns the sum of all values with this prefix
     * @param prefix the prefix to search for
     * @return sum of all values with the given prefix, or 0 if prefix doesn't exist
     */
    public int search(String prefix) {
        Trie currentNode = this;
      
        // Traverse each character in the prefix
        for (int i = 0; i < prefix.length(); i++) {
            // Calculate array index for the character
            int index = prefix.charAt(i) - 'a';
          
            // If path doesn't exist, prefix not found
            if (currentNode.children[index] == null) {
                return 0;
            }
          
            // Move to child node
            currentNode = currentNode.children[index];
        }
      
        // Return the sum at the final node of the prefix
        return currentNode.sum;
    }
}

/**
 * MapSum data structure that maps keys to values and calculates prefix sums
 */
class MapSum {
    // HashMap to store current key-value pairs
    private Map<String, Integer> keyValueMap = new HashMap<>();
    // Trie for efficient prefix sum calculation
    private Trie trie = new Trie();

    /**
     * Constructor for MapSum
     */
    public MapSum() {
    }

    /**
     * Inserts or updates a key-value pair
     * @param key the key to insert or update
     * @param val the new value for the key
     */
    public void insert(String key, int val) {
        // Calculate the difference between new value and old value (0 if new key)
        int delta = val - keyValueMap.getOrDefault(key, 0);
      
        // Update the key-value mapping
        keyValueMap.put(key, val);
      
        // Update the trie with the delta value
        trie.insert(key, delta);
    }

    /**
     * Returns the sum of all values whose keys start with the given prefix
     * @param prefix the prefix to search for
     * @return sum of all values with keys starting with prefix
     */
    public int sum(String prefix) {
        return trie.search(prefix);
    }
}

/**
 * Your MapSum object will be instantiated and called as such:
 * MapSum obj = new MapSum();
 * obj.insert(key,val);
 * int param_2 = obj.sum(prefix);
 */
