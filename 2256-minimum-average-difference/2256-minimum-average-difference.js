
var minimumAverageDifference = function(nums) {
    const arrayLength = nums.length;

    // Track sum of elements from start to current index
    let prefixSum = 0;

    // Initialize suffix sum with total sum of all elements
    let suffixSum = nums.reduce(
        (accumulator, current) => accumulator + current,
        0
    );

    // Track the index with minimum average difference
    let resultIndex = 0;

    // Track the minimum average difference found so far
    let minimumDifference = suffixSum;

    // Iterate through each possible split point
    for (let currentIndex = 0; currentIndex < arrayLength; ++currentIndex) {
        // Update prefix sum
        prefixSum += nums[currentIndex];

        // Update suffix sum
        suffixSum -= nums[currentIndex];

        // Calculate average of left partition
        const leftAverage = Math.floor(
            prefixSum / (currentIndex + 1)
        );

        // Calculate average of right partition
        const rightElementsCount = arrayLength - currentIndex - 1;

        const rightAverage = rightElementsCount === 0
            ? 0
            : Math.floor(suffixSum / rightElementsCount);

        // Calculate absolute difference
        const currentDifference = Math.abs(
            leftAverage - rightAverage
        );

        // Update result if a smaller difference is found
        if (currentDifference < minimumDifference) {
            resultIndex = currentIndex;
            minimumDifference = currentDifference;
        }
    }

    return resultIndex;
};
