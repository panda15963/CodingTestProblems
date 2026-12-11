
class Solution {
    public boolean canMakeSubsequence(String s, String t) {
        int n = s.length(), m = t.length();

        if (n > m) {
            return false;
        }

        int[] pref = new int[n];
        int[] suff = new int[n];

        Arrays.fill(pref, -1);
        Arrays.fill(suff, -1);

        int i = 0, j = 0;

        // Find the earliest matching position from left to right
        while (j < m) {
            if (s.charAt(i) == t.charAt(j)) {
                pref[i] = j;
                i++;

                if (i == n) {
                    break;
                }
            }
            j++;
        }

        // Find the latest matching position from right to left
        i = n - 1;
        j = m - 1;

        while (j >= 0) {
            if (s.charAt(i) == t.charAt(j)) {
                suff[i] = j;
                i--;

                if (i == -1) {
                    break;
                }
            }
            j--;
        }

        if (n == 1 || pref[n - 1] != -1) {
            return true;
        }

        if ((suff[1] != -1 && suff[1] > 0) ||
            (pref[n - 2] != -1 && pref[n - 2] < m - 1)) {
            return true;
        }

        for (i = 1; i < n - 1; i++) {
            int left = pref[i - 1];
            int right = suff[i + 1];

            if (left != -1 && right != -1 && left < right - 1) {
                return true;
            }
        }

        return false;
    }
}
