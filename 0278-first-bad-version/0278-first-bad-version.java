
/**
 * The isBadVersion API is already defined.
 * boolean isBadVersion(int version);
 */

public class Solution extends VersionControl {
    public int firstBadVersion(int n) {
        int left = 1;
        int right = n;
        int bad = -1;

        while (left <= right) {
            int mid = left + (right - left) / 2;

            if (isBadVersion(mid)) {
                right = mid - 1;
                bad = mid;
            } else {
                left = mid + 1;
            }
        }

        return bad;
    }
}
