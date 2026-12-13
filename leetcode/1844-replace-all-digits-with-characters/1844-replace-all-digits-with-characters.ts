/**
 * Replaces every digit in the string with a character formed by shifting
 * the previous character by the digit's value in the alphabet.
 * Characters at even indices remain unchanged, while characters at odd indices
 * (which should be digits) are replaced with the result of shifting the previous character.
 * 
 * @param s - The input string containing lowercase letters and digits
 * @returns The transformed string with digits replaced
 */
function replaceDigits(s: string): string {
    // Get the length of the input string
    const stringLength: number = s.length;
  
    // Convert string to array for easier character manipulation
    const resultArray: string[] = [...s];
  
    // Iterate through odd indices (where digits should be located)
    for (let index = 1; index < stringLength; index += 2) {
        // Get the previous character's ASCII code
        const previousCharCode: number = resultArray[index - 1].charCodeAt(0);
      
        // Convert current digit character to number
        const shiftAmount: number = Number(resultArray[index]);
      
        // Calculate new character by shifting previous character by digit amount
        const newCharCode: number = previousCharCode + shiftAmount;
      
        // Replace digit with the new character
        resultArray[index] = String.fromCharCode(newCharCode);
    }
  
    // Join the array back into a string and return
    return resultArray.join('');
}
