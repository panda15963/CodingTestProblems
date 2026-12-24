class Solution {
    /**
     * Checks if a positive integer has alternating bits.
     * A number has alternating bits if adjacent bits are always different.
     * For example: 5 (binary: 101) has alternating bits, 7 (binary: 111) does not.
     * 
     * @param n The positive integer to check
     * @return true if n has alternating bits, false otherwise
     */
    public boolean hasAlternatingBits(int n) {
        // Initialize previous bit to -1 (invalid value) for first comparison
        int previousBit = -1;
      
        // Process each bit of the number from right to left
        while (n != 0) {
            // Extract the least significant bit (rightmost bit)
            int currentBit = n & 1;
          
            // Check if current bit is same as previous bit
            // If they are the same, bits are not alternating
            if (previousBit == currentBit) {
                return false;
            }
          
            // Update previous bit for next iteration
            previousBit = currentBit;
          
            // Right shift to process the next bit
            n >>= 1;
        }
      
        // All adjacent bits were different, so bits are alternating
        return true;
    }
}
