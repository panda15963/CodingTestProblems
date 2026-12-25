class KthLargest {
    // Min heap to maintain the k largest elements
    // The root (smallest in heap) will be the kth largest overall
    private PriorityQueue<Integer> minHeap;
    private int k;

    /**
     * Constructor to initialize the KthLargest object
     * @param k The position of the largest element to track (1-indexed)
     * @param nums Initial array of numbers to process
     */
    public KthLargest(int k, int[] nums) {
        this.k = k;
        // Initialize min heap with initial capacity of k for efficiency
        this.minHeap = new PriorityQueue<>(k);
      
        // Add all initial numbers to the heap
        for (int num : nums) {
            add(num);
        }
    }

    /**
     * Adds a value to the stream and returns the kth largest element
     * @param val The value to add to the stream
     * @return The kth largest element after adding the new value
     */
    public int add(int val) {
        // Add the new value to the min heap
        minHeap.offer(val);
      
        // If heap size exceeds k, remove the smallest element
        // This ensures we only keep the k largest elements
        if (minHeap.size() > k) {
            minHeap.poll();
        }
      
        // The root of the min heap is the kth largest element
        return minHeap.peek();
    }
}

/**
 * Your KthLargest object will be instantiated and called as such:
 * KthLargest obj = new KthLargest(k, nums);
 * int param_1 = obj.add(val);
 */
