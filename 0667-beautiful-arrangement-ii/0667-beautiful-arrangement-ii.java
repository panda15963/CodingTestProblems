class Solution {
    /**
     * Constructs an array with n elements from 1 to n such that 
     * there are exactly k different absolute differences between consecutive elements.
     * 
     * @param n The size of the array and maximum value (elements are from 1 to n)
     * @param k The number of distinct absolute differences required
     * @return An array containing a valid arrangement
     */
    public int[] constructArray(int n, int k) {
        // Initialize left and right pointers for the range [1, n]
        int left = 1;
        int right = n;
      
        // Create result array of size n
        int[] result = new int[n];
      
        // First phase: Create k different differences by alternating between
        // smallest and largest available numbers
        for (int i = 0; i < k; i++) {
            if (i % 2 == 0) {
                // Even index: take from left (smallest available)
                result[i] = left;
                left++;
            } else {
                // Odd index: take from right (largest available)
                result[i] = right;
                right--;
            }
        }
      
        // Second phase: Fill remaining positions to maintain exactly k differences
        // Continue with remaining numbers in the same order (ascending or descending)
        for (int i = k; i < n; i++) {
            if (k % 2 == 0) {
                // If k is even, continue taking from right (descending)
                result[i] = right;
                right--;
            } else {
                // If k is odd, continue taking from left (ascending)
                result[i] = left;
                left++;
            }
        }
      
        return result;
    }
}
