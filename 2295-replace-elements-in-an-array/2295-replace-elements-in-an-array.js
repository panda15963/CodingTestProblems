
var arrayChange = function(nums, operations) {
    // Create a map to track the current index of each value
    // Key: value, Value: index
    const valueToIndexMap = new Map(
        nums.map((value, index) => [value, index])
    );

    // Process each replacement operation
    for (const [oldValue, newValue] of operations) {
        // Get the index of the value to be replaced
        const targetIndex = valueToIndexMap.get(oldValue);

        // Update the array
        nums[targetIndex] = newValue;

        // Update the map with the new value
        valueToIndexMap.set(newValue, targetIndex);

        // Delete the old value from the map
        valueToIndexMap.delete(oldValue);
    }

    return nums;
};
