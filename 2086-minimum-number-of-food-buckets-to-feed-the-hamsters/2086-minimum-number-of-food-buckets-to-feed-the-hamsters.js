
var minimumBuckets = function(street) {
    const n = street.length;
    let bucketCount = 0;

    for (let i = 0; i < n; i++) {
        if (street[i] !== 'H') continue;

        // Check if the left side already has a bucket
        if (i > 0 && street[i - 1] === 'B') {
            continue;
        }

        // Prefer placing a bucket on the right
        if (i + 1 < n && street[i + 1] === '.') {
            street = street.substring(0, i + 1) + 'B' + street.substring(i + 2);
            bucketCount++;
        }
        // Otherwise, place a bucket on the left
        else if (i > 0 && street[i - 1] === '.') {
            street = street.substring(0, i - 1) + 'B' + street.substring(i);
            bucketCount++;
        }
        // Neither side is available
        else {
            return -1;
        }
    }

    return bucketCount;
};
