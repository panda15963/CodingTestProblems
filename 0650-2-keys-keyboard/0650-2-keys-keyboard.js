let memo;

function minSteps(n) {
    memo = new Array(n + 1).fill(-1);
    return dfs(n);
}

function dfs(n) {
    // Base case
    if (n === 1) {
        return 0;
    }

    // Return cached result
    if (memo[n] !== -1) {
        return memo[n];
    }

    let result = n;

    // Try all possible factors
    for (let factor = 2; factor * factor <= n; factor++) {
        if (n % factor === 0) {
            result = Math.min(
                result,
                dfs(Math.floor(n / factor)) + factor
            );
        }
    }

    // Cache result
    memo[n] = result;
    return result;
}