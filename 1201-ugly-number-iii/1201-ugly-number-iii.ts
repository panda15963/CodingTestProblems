function nthUglyNumber(n: number, a: number, b: number, c: number): number {
    // Calculate least common multiples for pairs and triplet
    const lcmAB = lcm(BigInt(a), BigInt(b));
    const lcmBC = lcm(BigInt(b), BigInt(c));
    const lcmAC = lcm(BigInt(a), BigInt(c));
    const lcmABC = lcm(BigInt(a), lcmBC);

    // Feasible function: check if there are at least n ugly numbers <= x
    const feasible = (x: bigint): boolean => {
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
    let right = BigInt(2e9);
    let firstTrueIndex = -1n;

    // Binary search to find the smallest x where count >= n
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

function gcd(a: bigint, b: bigint): bigint {
    return b === 0n ? a : gcd(b, a % b);
}

function lcm(a: bigint, b: bigint): bigint {
    return (a * b) / gcd(a, b);
}
