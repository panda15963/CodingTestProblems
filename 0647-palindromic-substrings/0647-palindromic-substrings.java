class Solution {
    public int countSubstrings(String s) {
        int totalPalindromes = 0;

        for (int i = 0; i < s.length(); i++) {
            // Count odd length palindromes centered at s[i]
            totalPalindromes += countPalindromesAroundCenter(s, i, i);

            // Count even length palindromes centered between s[i] and s[i+1]
            totalPalindromes += countPalindromesAroundCenter(s, i, i + 1);
        }

        return totalPalindromes;
    }

    private int countPalindromesAroundCenter(String s, int left, int right) {
        int count = 0;

        while (left >= 0 && right < s.length() && s.charAt(left) == s.charAt(right)) {
            count++;
            left--;
            right++;
        }

        return count;
    }
}