var minDeletion = function(s, k) {
    // Initialize frequency array for 26 lowercase letters
    const characterFrequencies = Array(26).fill(0);

    // Count character frequencies
    for (const character of s) {
        const charIndex = character.charCodeAt(0) - 97;
        characterFrequencies[charIndex]++;
    }

    // Sort frequencies in ascending order
    characterFrequencies.sort((a, b) => a - b);

    // Calculate deletions
    const charactersToDelete = characterFrequencies.slice(0, 26 - k);

    const totalDeletions = charactersToDelete.reduce(
        (sum, frequency) => sum + frequency,
        0
    );

    return totalDeletions;
};