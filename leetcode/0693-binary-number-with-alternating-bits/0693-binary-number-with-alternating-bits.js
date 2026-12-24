/**
 * @param {number} n
 * @return {boolean}
 */
var hasAlternatingBits = function(n) {
    // Initialize previous bit to -1
    let previousBit = -1;

    // Process each bit from right to left
    while (n > 0) {
        // Extract the rightmost bit
        const currentBit = n & 1;

        // Check if consecutive bits are the same
        if (previousBit === currentBit) {
            return false;
        }

        // Update previous bit
        previousBit = currentBit;

        // Move to the next bit
        n >>= 1;
    }

    return true;
};