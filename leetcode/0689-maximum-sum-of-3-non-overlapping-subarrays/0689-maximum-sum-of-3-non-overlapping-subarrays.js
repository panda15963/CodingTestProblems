var maxSumOfThreeSubarrays = function(nums, k) {
    const arrayLength = nums.length;

    // Build prefix sum array
    const prefixSum = Array(arrayLength + 1).fill(0);

    for (let i = 0; i < arrayLength; ++i) {
        prefixSum[i + 1] = prefixSum[i] + nums[i];
    }

    // Store best left subarray
    const prefixMax = Array(arrayLength)
        .fill([])
        .map(() => new Array(2).fill(0));

    // Store best right subarray
    const suffixMax = Array(arrayLength)
        .fill([])
        .map(() => new Array(2).fill(0));

    // Calculate prefix maximum
    for (let i = 0, maxSum = 0, bestIndex = 0; i < arrayLength - k + 1; ++i) {
        const currentSum = prefixSum[i + k] - prefixSum[i];

        if (currentSum > maxSum) {
            prefixMax[i + k - 1] = [currentSum, i];
            maxSum = currentSum;
            bestIndex = i;
        } else {
            prefixMax[i + k - 1] = [maxSum, bestIndex];
        }
    }

    // Calculate suffix maximum
    for (let i = arrayLength - k, maxSum = 0, bestIndex = 0; i >= 0; --i) {
        const currentSum = prefixSum[i + k] - prefixSum[i];

        if (currentSum >= maxSum) {
            suffixMax[i] = [currentSum, i];
            maxSum = currentSum;
            bestIndex = i;
        } else {
            suffixMax[i] = [maxSum, bestIndex];
        }
    }

    // Find optimal middle subarray
    let result = [];

    for (let middleStart = k, maxTotalSum = 0;
         middleStart < arrayLength - 2 * k + 1;
         ++middleStart) {

        const currentTotalSum =
            prefixSum[middleStart + k] - prefixSum[middleStart] +
            prefixMax[middleStart - 1][0] +
            suffixMax[middleStart + k][0];

        if (currentTotalSum > maxTotalSum) {
            result = [
                prefixMax[middleStart - 1][1],
                middleStart,
                suffixMax[middleStart + k][1]
            ];

            maxTotalSum = currentTotalSum;
        }
    }

    return result;
};