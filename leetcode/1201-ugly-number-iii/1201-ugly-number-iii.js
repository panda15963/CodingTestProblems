function nthUglyNumber(n, a, b, c) {
    // Calculate least common multiples for pairs and triplet
    const lcmAB = lcm(BigInt(a), BigInt(b));
    const lcmBC = lcm(BigInt(b), BigInt(c));
    const lcmAC = lcm(BigInt(a), BigInt(c));
    const lcmABC = lcm(BigInt(a), lcmBC);

    // Feasible function
    const feasible = (x) => {
        const count =
            x / BigInt(a) +
            x / BigInt(b) +
            x / BigInt(c) -
            x / lcmAB -
            x / lcmBC -
            x / lcmAC +
            x / lcmABC;

        return count >= BigInt(n);
    };

    // Binary search range
    let left = 1n;
    let right = 2000000000n;
    let firstTrueIndex = -1n;

    // Binary search
    while (left <= right) {
        const mid = (left + right) / 2n;

        if (feasible(mid)) {
            firstTrueIndex = mid;
            right = mid - 1n;
        } else {
            left = mid + 1n;
        }
    }

    return Number(firstTrueIndex);
}

function gcd(a, b) {
    return b === 0n ? a : gcd(b, a % b);
}

function lcm(a, b) {
    return (a * b) / gcd(a, b);
}