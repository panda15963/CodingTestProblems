
import java.util.*;

class Solution {
    public List<Integer> findClosestElements(int[] arr, int k, int x) {
        int n = arr.length;

        // Binary search: find the first element >= x
        int idx = lowerBound(arr, x);

        // Handle boundary cases
        if (idx == 0) {
            return toList(arr, 0, k);
        }

        if (idx == n) {
            return toList(arr, n - k, n);
        }

        // Initialize search range
        int left = Math.max(0, idx - k);
        int right = Math.min(n - 1, idx + k);

        // Shrink the range until only k elements remain
        while (right - left + 1 > k) {
            if (x - arr[left] <= arr[right] - x) {
                right--;
            } else {
                left++;
            }
        }

        return toList(arr, left, right + 1);
    }

    private int lowerBound(int[] arr, int x) {
        int left = 0;
        int right = arr.length;

        while (left < right) {
            int mid = left + (right - left) / 2;

            if (arr[mid] < x) {
                left = mid + 1;
            } else {
                right = mid;
            }
        }

        return left;
    }

    private List<Integer> toList(int[] arr, int start, int end) {
        List<Integer> result = new ArrayList<>();

        for (int i = start; i < end; i++) {
            result.add(arr[i]);
        }

        return result;
    }
}
