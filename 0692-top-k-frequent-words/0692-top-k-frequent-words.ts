/**
 * Find the k most frequent words in an array
 * @param words - Array of words to analyze
 * @param k - Number of top frequent words to return
 * @returns Array of k most frequent words, sorted by frequency (descending) and lexicographically for ties
 */
function topKFrequent(words: string[], k: number): string[] {
    // Create a frequency map to count occurrences of each word
    const frequencyMap: Map<string, number> = new Map();
  
    // Count the frequency of each word
    for (const word of words) {
        frequencyMap.set(word, (frequencyMap.get(word) || 0) + 1);
    }
  
    // Get all unique words from the frequency map
    const uniqueWords: string[] = Array.from(frequencyMap.keys());
  
    // Sort words by frequency (descending), then lexicographically for words with same frequency
    uniqueWords.sort((wordA, wordB) => {
        const frequencyA = frequencyMap.get(wordA)!;
        const frequencyB = frequencyMap.get(wordB)!;
      
        if (frequencyA === frequencyB) {
            // If frequencies are equal, sort lexicographically (ascending)
            return wordA.localeCompare(wordB);
        }
        // Sort by frequency in descending order
        return frequencyB - frequencyA;
    });
  
    // Return the top k most frequent words
    return uniqueWords.slice(0, k);
}
