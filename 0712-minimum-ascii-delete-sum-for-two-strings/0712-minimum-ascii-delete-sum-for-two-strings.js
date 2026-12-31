/**
 * @param {string} s1
 * @param {string} s2
 * @return {number}
 */
var minimumDeleteSum = function(s1, s2) {
    const length1 = s1.length;
    const length2 = s2.length;

    // dp[i][j] represents the minimum ASCII sum of deleted characters
    const dp = Array.from(
        { length: length1 + 1 },
        () => Array(length2 + 1).fill(0)
    );

    // Initialize first column
    for (let i = 1; i <= length1; i++) {
        dp[i][0] = dp[i - 1][0] + s1.charCodeAt(i - 1);
    }

    // Initialize first row
    for (let j = 1; j <= length2; j++) {
        dp[0][j] = dp[0][j - 1] + s2.charCodeAt(j - 1);
    }

    // Fill the DP table
    for (let i = 1; i <= length1; i++) {
        for (let j = 1; j <= length2; j++) {
            if (s1[i - 1] === s2[j - 1]) {
                dp[i][j] = dp[i - 1][j - 1];
            } else {
                dp[i][j] = Math.min(
                    dp[i - 1][j] + s1.charCodeAt(i - 1),
                    dp[i][j - 1] + s2.charCodeAt(j - 1)
                );
            }
        }
    }

    return dp[length1][length2];
};