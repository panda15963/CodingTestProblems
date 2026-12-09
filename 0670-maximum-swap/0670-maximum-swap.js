
var maximumSwap = function(num) {
    // Convert number to array of digits (in reverse order)
    const digits = [];
    let tempNum = num;

    while (tempNum !== 0) {
        digits.push(tempNum % 10);
        tempNum = Math.floor(tempNum / 10);
    }

    const digitCount = digits.length;

    // Track the index of the maximum digit from current position to the right
    const maxIndexFromRight = [];

    for (let i = 0, maxIndex = 0; i < digitCount; i++) {
        if (digits[i] > digits[maxIndex]) {
            maxIndex = i;
        }

        maxIndexFromRight.push(maxIndex);
    }

    // Find the first position where a larger digit can be swapped
    for (let i = digitCount - 1; i >= 0; i--) {
        if (digits[maxIndexFromRight[i]] !== digits[i]) {
            // Swap digits
            [digits[maxIndexFromRight[i]], digits[i]] =
                [digits[i], digits[maxIndexFromRight[i]]];

            break;
        }
    }

    // Reconstruct the number
    let result = 0;

    for (let i = digitCount - 1; i >= 0; i--) {
        result = result * 10 + digits[i];
    }

    return result;
};
