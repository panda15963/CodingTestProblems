/**
 * The isBadVersion API is defined in the parent class Relation.
 * isBadVersion(version: number): boolean {
 *     ...
 * };
 */

/**
 * Finds the first bad version using the binary search template.
 * Feasible condition: isBadVersion(mid) returns true
 */
const solution = function (isBadVersion: (version: number) => boolean): (n: number) => number {
    return function (n: number): number {
        // Binary search template
        let left: number = 1;
        let right: number = n;
        let firstTrueIndex: number = -1;

        while (left <= right) {
            const mid: number = Math.floor((left + right) / 2);

            // Feasible: is this version bad?
            if (isBadVersion(mid)) {
                firstTrueIndex = mid;
                right = mid - 1;  // Search for earlier bad version
            } else {
                left = mid + 1;
            }
        }

        return firstTrueIndex;
    };
};
