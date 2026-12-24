/**
 * @param {string[]} words
 * @param {number} k
 * @return {string[]}
 */
var topKFrequent = function(words, k) {
    // Create a frequency map
    const frequencyMap = new Map();

    // Count the frequency of each word
    for (const word of words) {
        frequencyMap.set(word, (frequencyMap.get(word) || 0) + 1);
    }

    // Get all unique words
    const uniqueWords = Array.from(frequencyMap.keys());

    // Sort by frequency (descending), then lexicographically (ascending)
    uniqueWords.sort((wordA, wordB) => {
        const frequencyA = frequencyMap.get(wordA);
        const frequencyB = frequencyMap.get(wordB);

        if (frequencyA === frequencyB) {
            return wordA.localeCompare(wordB);
        }

        return frequencyB - frequencyA;
    });

    // Return the top k frequent words
    return uniqueWords.slice(0, k);
};