
/**
 * @param {number[]} nums
 * @return {boolean}
 */
function isPossible(nums) {
    // Map to store ending values and their subsequence lengths
    const endingValueToLengths = new Map();

    // Get the minimum subsequence length
    const getMinLength = (lengths) => {
        return Math.min(...lengths);
    };

    // Remove the minimum subsequence length
    const removeMinLength = (lengths) => {
        const minValue = Math.min(...lengths);
        const index = lengths.indexOf(minValue);

        lengths.splice(index, 1);
    };

    // Process each number
    for (const currentNum of nums) {
        // Check if there's a subsequence ending at currentNum - 1
        if (endingValueToLengths.has(currentNum - 1)) {
            const previousSubsequences =
                endingValueToLengths.get(currentNum - 1);

            // Extend the shortest subsequence
            const shortestLength = getMinLength(previousSubsequences);

            // Initialize array for current number if necessary
            if (!endingValueToLengths.has(currentNum)) {
                endingValueToLengths.set(currentNum, []);
            }

            endingValueToLengths.get(currentNum).push(shortestLength + 1);

            // Remove the extended subsequence
            removeMinLength(previousSubsequences);

            // Delete empty entries
            if (previousSubsequences.length === 0) {
                endingValueToLengths.delete(currentNum - 1);
            }
        } else {
            // Start a new subsequence
            if (!endingValueToLengths.has(currentNum)) {
                endingValueToLengths.set(currentNum, []);
            }

            endingValueToLengths.get(currentNum).push(1);
        }
    }

    // Check if every subsequence has length >= 3
    for (const [endingValue, lengthsArray] of endingValueToLengths) {
        if (getMinLength(lengthsArray) < 3) {
            return false;
        }
    }

    return true;
}
