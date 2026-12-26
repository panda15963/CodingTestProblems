class Solution {
    public int findShortestSubArray(int[] nums) {
        // Map to store frequency count of each number
        Map<Integer, Integer> frequencyMap = new HashMap<>();
        // Map to store the first occurrence index of each number
        Map<Integer, Integer> firstIndexMap = new HashMap<>();
        // Map to store the last occurrence index of each number
        Map<Integer, Integer> lastIndexMap = new HashMap<>();
      
        // Variable to track the maximum frequency (degree of array)
        int maxFrequency = 0;
      
        // Single pass through the array to populate all maps
        for (int i = 0; i < nums.length; i++) {
            int currentNum = nums[i];
          
            // Update frequency count
            frequencyMap.put(currentNum, frequencyMap.getOrDefault(currentNum, 0) + 1);
          
            // Update maximum frequency
            maxFrequency = Math.max(maxFrequency, frequencyMap.get(currentNum));
          
            // Record first occurrence index if not already recorded
            if (!firstIndexMap.containsKey(currentNum)) {
                firstIndexMap.put(currentNum, i);
            }
          
            // Always update last occurrence index
            lastIndexMap.put(currentNum, i);
        }
      
        // Initialize minimum length to a large value
        int minLength = Integer.MAX_VALUE;
      
        // Check each number to find the shortest subarray with degree equal to array degree
        for (int num : nums) {
            // Only consider numbers that have frequency equal to the array degree
            if (frequencyMap.get(num) == maxFrequency) {
                // Calculate length of subarray containing all occurrences of this number
                int subarrayLength = lastIndexMap.get(num) - firstIndexMap.get(num) + 1;
              
                // Update minimum length if current subarray is shorter
                if (subarrayLength < minLength) {
                    minLength = subarrayLength;
                }
            }
        }
      
        return minLength;
    }
}
