
var constructArray = function(n, k) {
    let left = 1;
    let right = n;
    const result = new Array(n);

    // First k elements: alternate between left and right
    for (let i = 0; i < k; i++) {
        if (i % 2 === 0) {
            // Even index: pick from left
            result[i] = left;
            left++;
        } else {
            // Odd index: pick from right
            result[i] = right;
            right--;
        }
    }

    // Remaining elements: continue in the same direction
    for (let i = k; i < n; i++) {
        if (k % 2 === 0) {
            // If k is even, continue from right
            result[i] = right;
            right--;
        } else {
            // If k is odd, continue from left
            result[i] = left;
            left++;
        }
    }

    return result;
};
