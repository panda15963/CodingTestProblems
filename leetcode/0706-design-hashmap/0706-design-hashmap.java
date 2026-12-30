/**
 * Implementation of a simple hash map using direct addressing with an array.
 * This approach uses the key directly as an index in the array.
 * Constraint: Keys are in the range [0, 1000000]
 */
class MyHashMap {
    // Array to store key-value pairs, where index represents the key
    // -1 indicates that no value exists for that key
    private int[] data;
  
    // Maximum possible key value plus one
    private static final int MAX_KEY_RANGE = 1000001;
  
    // Sentinel value to indicate absence of a key-value pair
    private static final int EMPTY_VALUE = -1;

    /**
     * Constructor initializes the hash map with all positions set to EMPTY_VALUE
     */
    public MyHashMap() {
        data = new int[MAX_KEY_RANGE];
        Arrays.fill(data, EMPTY_VALUE);
    }

    /**
     * Inserts or updates a key-value pair in the hash map
     * @param key the key to insert or update (0 <= key <= 1000000)
     * @param value the value to associate with the key
     */
    public void put(int key, int value) {
        data[key] = value;
    }

    /**
     * Retrieves the value associated with the given key
     * @param key the key to look up
     * @return the value associated with the key, or -1 if key doesn't exist
     */
    public int get(int key) {
        return data[key];
    }

    /**
     * Removes the key-value pair from the hash map
     * @param key the key to remove
     */
    public void remove(int key) {
        data[key] = EMPTY_VALUE;
    }
}

/**
 * Your MyHashMap object will be instantiated and called as such:
 * MyHashMap obj = new MyHashMap();
 * obj.put(key,value);
 * int param_2 = obj.get(key);
 * obj.remove(key);
 */
