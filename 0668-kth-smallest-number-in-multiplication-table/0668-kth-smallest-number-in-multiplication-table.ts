function findKthNumber(m: number, n: number, k: number): number {
    let left = 1;
    let right = m * n;
    let firstTrueIndex = -1;

    while (left <= right) {
        const mid = Math.floor((left + right) / 2);

        // Count how many numbers in the multiplication table are <= mid
        let count = 0;
        for (let row = 1; row <= m; row++) {
            count += Math.min(Math.floor(mid / row), n);
        }

        // Feasible: count >= k means the kth number is at most mid
        if (count >= k) {
            firstTrueIndex = mid;
            right = mid - 1;
        } else {
            left = mid + 1;
        }
    }

    return firstTrueIndex;
}
