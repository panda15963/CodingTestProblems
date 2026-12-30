/**
 * @param {string[]} arr
 * @param {number} k
 * @return {string}
 */
var kthDistinct = function(arr, k) {
    const frequencyMap = new Map();

    // 1. Count occurrences of each string
    for (const str of arr) {
        frequencyMap.set(str, (frequencyMap.get(str) || 0) + 1);
    }

    // 2. Find the kth distinct string
    for (const str of arr) {
        if (frequencyMap.get(str) === 1) {
            k--;

            if (k === 0) {
                return str;
            }
        }
    }

    return '';
};