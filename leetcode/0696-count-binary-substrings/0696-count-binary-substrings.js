/**
 * @param {string} s
 * @return {number}
 */
var countBinarySubstrings = function(s) {
    let currentIndex = 0;
    const stringLength = s.length;
    const groupSizes = [];

    // Count consecutive groups of 0s and 1s
    while (currentIndex < stringLength) {
        let groupCount = 1;

        // Count consecutive same characters
        while (
            currentIndex + 1 < stringLength &&
            s[currentIndex + 1] === s[currentIndex]
        ) {
            groupCount++;
            currentIndex++;
        }

        // Store the group size
        groupSizes.push(groupCount);
        currentIndex++;
    }

    let result = 0;

    // Calculate valid substrings from adjacent groups
    for (let i = 1; i < groupSizes.length; i++) {
        result += Math.min(
            groupSizes[i - 1],
            groupSizes[i]
        );
    }

    return result;
};