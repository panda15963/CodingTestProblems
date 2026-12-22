/**
 * Calculates the minimum number of characters to delete from string s
 * to ensure at most k distinct characters remain
 * @param s - The input string containing lowercase letters
 * @param k - The maximum number of distinct characters allowed
 * @returns The minimum number of deletions required
 */
function minDeletion(s: string, k: number): number {
    // Initialize frequency array for 26 lowercase letters (a-z)
    const characterFrequencies: number[] = Array(26).fill(0);
  
    // Count the frequency of each character in the string
    for (const character of s) {
        // Convert character to index (0-25) by subtracting ASCII value of 'a'
        const charIndex = character.charCodeAt(0) - 97;
        characterFrequencies[charIndex]++;
    }
  
    // Sort frequencies in ascending order to prioritize keeping characters with higher frequencies
    characterFrequencies.sort((a, b) => a - b);
  
    // Calculate total deletions by summing frequencies of characters to be removed
    // We keep the (26 - k) least frequent characters, which means keeping the last k characters after sorting
    const charactersToDelete = characterFrequencies.slice(0, 26 - k);
    const totalDeletions = charactersToDelete.reduce((sum, frequency) => sum + frequency, 0);
  
    return totalDeletions;
}
