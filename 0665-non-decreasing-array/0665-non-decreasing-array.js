
/**
 * Checks if the array can become non-decreasing by modifying at most one element
 * @param {number[]} nums - The input array of numbers
 * @returns {boolean} True if the array can become non-decreasing with at most one modification
 */
var checkPossibility = function(nums) {
    /**
     * Checks if an array is sorted in non-decreasing order
     * @param {number[]} nums - The array to check
     * @returns {boolean}
     */
    const isSorted = (nums) => {
        for (let i = 0; i < nums.length - 1; i++) {
            if (nums[i] > nums[i + 1]) {
                return false;
            }
        }
        return true;
    };

    // Find the first violation of non-decreasing order
    for (let i = 0; i < nums.length - 1; i++) {
        const currentElement = nums[i];
        const nextElement = nums[i + 1];

        if (currentElement > nextElement) {
            // Strategy 1: Modify the current element
            nums[i] = nextElement;

            if (isSorted(nums)) {
                return true;
            }

            // Strategy 2: Restore and modify the next element
            nums[i] = currentElement;
            nums[i + 1] = currentElement;

            return isSorted(nums);
        }
    }

    // Already non-decreasing
    return true;
};
