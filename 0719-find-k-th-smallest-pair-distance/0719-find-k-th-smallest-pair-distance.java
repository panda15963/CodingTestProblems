class Solution {
    /**
     * Finds the k-th smallest distance among all pairs of integers in the array.
     * Uses binary search on the answer space (distance values).
     *
     * @param nums the input array of integers
     * @param k the k-th smallest distance to find (1-indexed)
     * @return the k-th smallest distance
     */
    public int smallestDistancePair(int[] nums, int k) {
        // Sort the array to enable binary search
        Arrays.sort(nums);

        // Binary search on the distance value using the template
        // Minimum possible distance is 0, maximum is the difference between max and min elements
        int left = 0;
        int right = nums[nums.length - 1] - nums[0];
        int firstTrueIndex = -1;

        // Binary search using the template: feasible(mid) = count >= k
        while (left <= right) {
            int mid = left + (right - left) / 2;

            if (count(mid, nums) >= k) {
                firstTrueIndex = mid;
                right = mid - 1;
            } else {
                left = mid + 1;
            }
        }

        return firstTrueIndex;
    }

    /**
     * Counts the number of pairs in the sorted array with distance <= targetDistance.
     * For each element, uses binary search to find the leftmost element that forms
     * a valid pair (distance <= targetDistance).
     *
     * @param targetDistance the maximum distance to consider
     * @param nums the sorted array of integers
     * @return the count of pairs with distance <= targetDistance
     */
    private int count(int targetDistance, int[] nums) {
        int pairCount = 0;

        // For each element at index i, find all valid pairs where nums[i] is the larger element
        for (int i = 0; i < nums.length; ++i) {
            // Binary search using the template to find the leftmost index
            // where nums[midIndex] >= nums[i] - targetDistance
            int left = 0;
            int right = i - 1;
            int firstTrueIndex = i;  // Default to i (no valid pairs)

            while (left <= right) {
                int mid = left + (right - left) / 2;

                // Calculate the minimum value that can form a valid pair with nums[i]
                int minimumValue = nums[i] - targetDistance;

                if (nums[mid] >= minimumValue) {
                    firstTrueIndex = mid;
                    right = mid - 1;
                } else {
                    left = mid + 1;
                }
            }

            // All elements from firstTrueIndex to i-1 can form valid pairs with nums[i]
            pairCount += i - firstTrueIndex;
        }

        return pairCount;
    }
}
