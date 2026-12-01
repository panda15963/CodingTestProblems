class Solution {
    private long lcmAB, lcmBC, lcmAC, lcmABC;
    private int a, b, c, n;

    public int nthUglyNumber(int n, int a, int b, int c) {
        this.n = n;
        this.a = a;
        this.b = b;
        this.c = c;

        // Calculate LCM for all pairs and triplet
        lcmAB = lcm(a, b);
        lcmBC = lcm(b, c);
        lcmAC = lcm(a, c);
        lcmABC = lcm(lcmAB, c);

        // Binary search range: minimum is 1, maximum is 2 * 10^9
        long left = 1;
        long right = 2000000000L;
        long firstTrueIndex = -1;

        // Binary search to find the smallest x where count >= n
        while (left <= right) {
            long mid = left + (right - left) / 2;

            if (feasible(mid)) {
                firstTrueIndex = mid;
                right = mid - 1;
            } else {
                left = mid + 1;
            }
        }

        return (int) firstTrueIndex;
    }

    private boolean feasible(long x) {
        // Count ugly numbers <= x using inclusion-exclusion principle
        long count = x / a + x / b + x / c
                    - x / lcmAB - x / lcmBC - x / lcmAC
                    + x / lcmABC;
        return count >= n;
    }

    private long gcd(long a, long b) {
        return b == 0 ? a : gcd(b, a % b);
    }

    private long lcm(long a, long b) {
        return a * b / gcd(a, b);
    }
}
