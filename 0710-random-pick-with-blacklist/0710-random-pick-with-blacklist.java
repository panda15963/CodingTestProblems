class Solution {
    // Map to store remapping of blacklisted numbers in range [0, k) to valid numbers in range [k, n)
    private Map<Integer, Integer> remapping = new HashMap<>();
    // Random number generator
    private Random random = new Random();
    // Size of the valid range [0, k) where k = n - blacklist.length
    private int validRangeSize;

    /**
     * Constructor initializes the data structure with total range n and blacklist.
     * Strategy: We want to pick uniformly from [0, n) excluding blacklist.
     * We map the valid range to [0, k) where k = n - blacklist.length.
     * Any blacklisted number in [0, k) is remapped to a non-blacklisted number in [k, n).
     *
     * @param n Total range size [0, n)
     * @param blacklist Array of blacklisted numbers to exclude
     */
    public Solution(int n, int[] blacklist) {
        // Calculate the size of valid numbers (total - blacklisted)
        validRangeSize = n - blacklist.length;

        // Create a set of blacklisted numbers for O(1) lookup
        Set<Integer> blacklistSet = new HashSet<>();
        for (int blacklistedNum : blacklist) {
            blacklistSet.add(blacklistedNum);
        }

        // Start searching for valid replacement numbers from position k
        int replacementIndex = validRangeSize;

        // Remap blacklisted numbers in range [0, k) to valid numbers in range [k, n)
        for (int blacklistedNum : blacklist) {
            // Only need to remap if the blacklisted number is in our target range [0, k)
            if (blacklistedNum < validRangeSize) {
                // Find the next non-blacklisted number in range [k, n)
                while (blacklistSet.contains(replacementIndex)) {
                    replacementIndex++;
                }
                // Map the blacklisted number to a valid replacement
                remapping.put(blacklistedNum, replacementIndex);
                replacementIndex++;
            }
        }
    }

    /**
     * Returns a random integer from the range [0, n) that is not in the blacklist.
     * Picks uniformly at random from all valid numbers.
     *
     * @return A random non-blacklisted integer
     */
    public int pick() {
        // Generate random number in range [0, k)
        int randomValue = random.nextInt(validRangeSize);
        // If the number was remapped (was blacklisted), return its mapping; otherwise return itself
        return remapping.getOrDefault(randomValue, randomValue);
    }
}

/**
 * Your Solution object will be instantiated and called as such:
 * Solution obj = new Solution(n, blacklist);
 * int param_1 = obj.pick();
 */
