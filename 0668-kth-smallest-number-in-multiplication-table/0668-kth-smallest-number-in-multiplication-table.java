class Solution {
    /**
     * Finds the kth smallest number in an m x n multiplication table.
     * Uses binary search template with firstTrueIndex.
     */
    public int findKthNumber(int m, int n, int k) {
        int left = 1;
        int right = m * n;
        int firstTrueIndex = -1;

        while (left <= right) {
            int mid = left + (right - left) / 2;

            // Count how many numbers in the multiplication table are <= mid
            int count = 0;
            for (int row = 1; row <= m; row++) {
                count += Math.min(mid / row, n);
            }

            // Feasible: count >= k means the kth number is at most mid
            if (count >= k) {
                firstTrueIndex = mid;
                right = mid - 1;
            } else {
                left = mid + 1;
            }
        }

        return firstTrueIndex;
    }
}
