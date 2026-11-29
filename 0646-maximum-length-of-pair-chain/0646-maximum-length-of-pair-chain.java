class Solution {
    public int findLongestChain(int[][] pairs) {
        // Sort pairs by their ending values (second element) in ascending order
        // This greedy approach ensures we always pick pairs that end earliest
        Arrays.sort(pairs, (a, b) -> Integer.compare(a[1], b[1]));
      
        // Initialize the chain length counter
        int chainLength = 0;
      
        // Track the ending value of the last selected pair in the chain
        // Initialize to minimum value to ensure first pair can always be selected
        int previousEnd = Integer.MIN_VALUE;
      
        // Iterate through all sorted pairs
        for (int[] currentPair : pairs) {
            // Check if current pair can be chained after the previous one
            // A pair [c, d] can follow [a, b] if b < c
            if (previousEnd < currentPair[0]) {
                // Include this pair in the chain
                chainLength++;
              
                // Update the end value to current pair's ending value
                previousEnd = currentPair[1];
            }
        }
      
        // Return the maximum chain length found
        return chainLength;
    }
}
