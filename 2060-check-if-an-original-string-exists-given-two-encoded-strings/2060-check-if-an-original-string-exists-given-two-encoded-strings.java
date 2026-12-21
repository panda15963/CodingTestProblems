import java.util.*;

class Solution {
    public boolean possiblyEquals(String s1, String s2) {
        int s1Length = s1.length();
        int s2Length = s2.length();

        Set<Integer>[][] dp = new HashSet[s1Length + 1][s2Length + 1];

        for (int i = 0; i <= s1Length; i++) {
            for (int j = 0; j <= s2Length; j++) {
                dp[i][j] = new HashSet<>();
            }
        }

        dp[0][0].add(0);

        for (int i = 0; i <= s1Length; i++) {
            for (int j = 0; j <= s2Length; j++) {
                for (int delta : dp[i][j]) {

                    // Case 1: Parse numbers in s1
                    if (delta <= 0) {
                        int wildcardValue = 0;

                        for (int nextPos = i; nextPos < Math.min(i + 3, s1Length); nextPos++) {
                            if (isDigit(s1.charAt(nextPos))) {
                                wildcardValue = wildcardValue * 10 + (s1.charAt(nextPos) - '0');
                                dp[nextPos + 1][j].add(delta + wildcardValue);
                            } else {
                                break;
                            }
                        }
                    }

                    // Case 2: Parse numbers in s2
                    if (delta >= 0) {
                        int wildcardValue = 0;

                        for (int nextPos = j; nextPos < Math.min(j + 3, s2Length); nextPos++) {
                            if (isDigit(s2.charAt(nextPos))) {
                                wildcardValue = wildcardValue * 10 + (s2.charAt(nextPos) - '0');
                                dp[i][nextPos + 1].add(delta - wildcardValue);
                            } else {
                                break;
                            }
                        }
                    }

                    // Case 3: Match a letter in s1
                    if (i < s1Length && delta < 0 && !isDigit(s1.charAt(i))) {
                        dp[i + 1][j].add(delta + 1);
                    }

                    // Case 4: Match a letter in s2
                    if (j < s2Length && delta > 0 && !isDigit(s2.charAt(j))) {
                        dp[i][j + 1].add(delta - 1);
                    }

                    // Case 5: Match identical letters
                    if (i < s1Length && j < s2Length &&
                        delta == 0 && s1.charAt(i) == s2.charAt(j)) {
                        dp[i + 1][j + 1].add(0);
                    }
                }
            }
        }

        return dp[s1Length][s2Length].contains(0);
    }

    private boolean isDigit(char c) {
        return c >= '0' && c <= '9';
    }
}