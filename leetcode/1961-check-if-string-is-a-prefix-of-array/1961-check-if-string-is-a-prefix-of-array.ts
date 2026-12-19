/**
 * Checks if string s is exactly formed by concatenating a prefix of the words array
 * @param s - The target string to check
 * @param words - Array of words to concatenate
 * @returns true if s equals the concatenation of some prefix of words array, false otherwise
 */
function isPrefixString(s: string, words: string[]): boolean {
    // Array to collect words that form the prefix
    const prefixWords: string[] = [];
  
    // Length of the target string
    const targetLength: number = s.length;
  
    // Running total of concatenated characters
    let currentLength: number = 0;
  
    // Iterate through each word in the words array
    for (const word of words) {
        // Add current word's length to running total
        currentLength += word.length;
      
        // If we've exceeded the target string length, it's not a valid prefix
        if (currentLength > targetLength) {
            return false;
        }
      
        // Add current word to our prefix collection
        prefixWords.push(word);
      
        // If lengths match exactly, check if concatenation equals target string
        if (currentLength === targetLength) {
            return s === prefixWords.join('');
        }
    }
  
    // If we've used all words but haven't matched the target length, return false
    return false;
}
