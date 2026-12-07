class Solution {
    /**
     * Finds the minimum number of buckets needed to collect rainwater for all houses.
     * Each bucket placed at an empty spot '.' can serve houses 'H' on its immediate left and/or right.
     * 
     * @param street A string where 'H' represents a house and '.' represents an empty spot
     * @return The minimum number of buckets needed, or -1 if it's impossible
     */
    public int minimumBuckets(String street) {
        int streetLength = street.length();
        int bucketCount = 0;
      
        // Iterate through each position in the street
        for (int currentIndex = 0; currentIndex < streetLength; currentIndex++) {
            // Check if current position is a house that needs water
            if (street.charAt(currentIndex) == 'H') {
                // Strategy: Prefer placing bucket on the right side of the house
                // This allows the bucket to potentially serve two houses
                if (currentIndex + 1 < streetLength && street.charAt(currentIndex + 1) == '.') {
                    // Place bucket on the right side of current house
                    bucketCount++;
                    // Skip the next two positions (the bucket position and potentially another house)
                    // as the bucket can serve both current house and next house if it exists
                    currentIndex += 2;
                } else if (currentIndex > 0 && street.charAt(currentIndex - 1) == '.') {
                    // If right side is not available, place bucket on the left side
                    bucketCount++;
                } else {
                    // No empty spot available on either side - impossible to serve this house
                    return -1;
                }
            }
        }
      
        return bucketCount;
    }
}
