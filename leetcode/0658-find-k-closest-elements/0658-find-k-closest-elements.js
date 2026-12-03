
/**
 * @param {number[]} arr
 * @param {number} k
 * @param {number} x
 * @return {number[]}
 */
var findClosestElements = function(arr, k, x) {
    const n = arr.length;

    // Binary search: find the first element >= x
    let left = 0;
    let right = n;

    while (left < right) {
        const mid = Math.floor(left + (right - left) / 2);

        if (arr[mid] < x) {
            left = mid + 1;
        } else {
            right = mid;
        }
    }

    const idx = left;

    // Handle boundary cases
    if (idx === 0) {
        return arr.slice(0, k);
    }

    if (idx === n) {
        return arr.slice(n - k);
    }

    // Initialize search range
    left = Math.max(0, idx - k);
    right = Math.min(n - 1, idx + k);

    // Shrink the range until only k elements remain
    while (right - left + 1 > k) {
        if (x - arr[left] <= arr[right] - x) {
            right--;
        } else {
            left++;
        }
    }

    return arr.slice(left, right + 1);
};
