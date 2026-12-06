class Solution {
    /**
     * Checks if array can become non-decreasing by modifying at most one element.
     * 
     * @param nums The input array to check
     * @return true if array can become non-decreasing with at most one modification, false otherwise
     */
    public boolean checkPossibility(int[] nums) {
        // Iterate through the array to find the first violation of non-decreasing order
        for (int i = 0; i < nums.length - 1; i++) {
            int current = nums[i];
            int next = nums[i + 1];
          
            // Found a violation where current element is greater than next element
            if (current > next) {
                // Strategy 1: Try modifying current element to match next element
                nums[i] = next;
                if (isSorted(nums)) {
                    return true;
                }
              
                // Strategy 2: Restore original value and try modifying next element to match current
                nums[i] = current;
                nums[i + 1] = current;
                return isSorted(nums);
            }
        }
      
        // No violations found, array is already non-decreasing
        return true;
    }
  
    /**
     * Helper method to check if array is sorted in non-decreasing order.
     * 
     * @param nums The array to check
     * @return true if array is non-decreasing, false otherwise
     */
    private boolean isSorted(int[] nums) {
        for (int i = 0; i < nums.length - 1; i++) {
            if (nums[i] > nums[i + 1]) {
                return false;
            }
        }
        return true;
    }
}
