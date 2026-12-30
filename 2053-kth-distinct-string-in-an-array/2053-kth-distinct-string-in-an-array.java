class Solution {
    /**
     * Finds the kth distinct string that appears exactly once in the array.
     * A distinct string is one that appears exactly once in the array.
     * 
     * @param arr the input array of strings
     * @param k the position (1-indexed) of the distinct string to return
     * @return the kth distinct string, or empty string if there are fewer than k distinct strings
     */
    public String kthDistinct(String[] arr, int k) {
        // Create a frequency map to count occurrences of each string
        Map<String, Integer> frequencyMap = new HashMap<>();
      
        // Count the frequency of each string in the array
        for (String str : arr) {
            frequencyMap.merge(str, 1, Integer::sum);
        }
      
        // Iterate through the array in original order to find the kth distinct string
        for (String str : arr) {
            // Check if current string appears exactly once (is distinct)
            if (frequencyMap.get(str) == 1) {
                // Decrement k and check if we've found the kth distinct string
                k--;
                if (k == 0) {
                    return str;
                }
            }
        }
      
        // Return empty string if there are fewer than k distinct strings
        return "";
    }
}
