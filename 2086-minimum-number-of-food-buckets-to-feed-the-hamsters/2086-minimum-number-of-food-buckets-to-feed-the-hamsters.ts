function minimumBuckets(street: string): number {
    const streetLength: number = street.length;
    let bucketCount: number = 0;
  
    // Iterate through each position in the street
    for (let i = 0; i < streetLength; i++) {
        // Process only houses (represented by 'H')
        if (street[i] === 'H') {
            // Strategy 1: Try to place bucket on the right side of the house
            // This is preferred as it can potentially serve the next house too
            if (i + 1 < streetLength && street[i + 1] === '.') {
                bucketCount++;
                i += 2; // Skip the next two positions (current house and bucket position)
            }
            // Strategy 2: If right side is not available, check if left side has a bucket
            // This means a bucket was already placed for the previous house
            else if (i > 0 && street[i - 1] === '.') {
                bucketCount++;
            }
            // If neither side is available (blocked or out of bounds), it's impossible
            else {
                return -1;
            }
        }
    }
  
    return bucketCount;
}
