/**
 * Counts the number of palindromic substrings in a string
 * @param {string} s
 * @returns {number}
 */
var countSubstrings = function(s) {
    function countPalindromesAroundCenter(left, right) {
        let count = 0;

        while (left >= 0 && right < s.length && s[left] === s[right]) {
            count++;
            left--;
            right++;
        }

        return count;
    }

    let totalPalindromes = 0;

    for (let i = 0; i < s.length; i++) {
        // Count odd length palindromes
        totalPalindromes += countPalindromesAroundCenter(i, i);

        // Count even length palindromes
        totalPalindromes += countPalindromesAroundCenter(i, i + 1);
    }

    return totalPalindromes;
};