var appealSum = function(s) {
    // Track the last occurrence of each character
    const lastPositions = Array(26).fill(-1);

    const stringLength = s.length;

    let totalAppealSum = 0;
    let currentContribution = 0;

    for (let i = 0; i < stringLength; ++i) {
        const charIndex = s.charCodeAt(i) - 97;

        // Update contribution
        currentContribution += i - lastPositions[charIndex];

        // Add to total sum
        totalAppealSum += currentContribution;

        // Update last occurrence
        lastPositions[charIndex] = i;
    }

    return totalAppealSum;
};