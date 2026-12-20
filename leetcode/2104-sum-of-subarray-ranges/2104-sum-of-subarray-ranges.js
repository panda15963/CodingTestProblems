var subArrayRanges = function(nums) {
    const arrayLength = nums.length;
    let totalRangeSum = 0;

    for (let startIndex = 0; startIndex < arrayLength - 1; startIndex++) {
        let currentMin = nums[startIndex];
        let currentMax = nums[startIndex];

        for (let endIndex = startIndex + 1; endIndex < arrayLength; endIndex++) {
            currentMin = Math.min(currentMin, nums[endIndex]);
            currentMax = Math.max(currentMax, nums[endIndex]);

            totalRangeSum += currentMax - currentMin;
        }
    }

    return totalRangeSum;
};