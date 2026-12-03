
function findClosestElements(
    arr: number[],
    k: number,
    x: number
): number[] {
    const n: number = arr.length;

    // Binary search: find the first element >= x
    let left: number = 0;
    let right: number = n;

    while (left < right) {
        const mid: number = Math.floor(left + (right - left) / 2);

        if (arr[mid] < x) {
            left = mid + 1;
        } else {
            right = mid;
        }
    }

    const idx: number = left;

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
}
