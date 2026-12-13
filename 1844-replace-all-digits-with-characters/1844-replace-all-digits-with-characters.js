
/**
 * Replaces every digit in the string with a character formed by shifting
 * the previous character by the digit's value in the alphabet.
 *
 * @param {string} s - The input string containing lowercase letters and digits
 * @returns {string} The transformed string with digits replaced
 */
function replaceDigits(s) {
    // Get the length of the input string
    const stringLength = s.length;

    // Convert string to array for easier character manipulation
    const resultArray = [...s];

    // Iterate through odd indices (where digits should be located)
    for (let index = 1; index < stringLength; index += 2) {
        // Get the previous character's ASCII code
        const previousCharCode = resultArray[index - 1].charCodeAt(0);

        // Convert current digit character to number
        const shiftAmount = Number(resultArray[index]);

        // Calculate new character by shifting previous character
        const newCharCode = previousCharCode + shiftAmount;

        // Replace digit with the new character
        resultArray[index] = String.fromCharCode(newCharCode);
    }

    // Join the array back into a string and return
    return resultArray.join('');
}
