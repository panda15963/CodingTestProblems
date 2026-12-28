/**
 * Implementation of a HashSet data structure using a boolean array.
 * This approach uses direct addressing where the key itself serves as the index.
 * Time Complexity: O(1) for all operations (add, remove, contains)
 * Space Complexity: O(n) where n is the range of possible keys (0 to 1000000)
 */
class MyHashSet {
    // Boolean array to store presence of elements
    // Index represents the key, value represents whether the key exists
    private boolean[] data;
  
    // Maximum size based on problem constraints (keys range from 0 to 10^6)
    private static final int MAX_SIZE = 1000001;

    /**
     * Constructor to initialize the HashSet
     * Creates a boolean array with all values initially set to false
     */
    public MyHashSet() {
        data = new boolean[MAX_SIZE];
    }

    /**
     * Adds a key to the HashSet
     * @param key The integer key to be added (0 <= key <= 10^6)
     */
    public void add(int key) {
        data[key] = true;
    }

    /**
     * Removes a key from the HashSet
     * @param key The integer key to be removed
     */
    public void remove(int key) {
        data[key] = false;
    }

    /**
     * Checks if the HashSet contains a specific key
     * @param key The integer key to check for presence
     * @return true if the key exists in the HashSet, false otherwise
     */
    public boolean contains(int key) {
        return data[key];
    }
}

/**
 * Your MyHashSet object will be instantiated and called as such:
 * MyHashSet obj = new MyHashSet();
 * obj.add(key);
 * obj.remove(key);
 * boolean param_3 = obj.contains(key);
 */
