let memo: number[]; // Memoization array to store computed results

function minSteps(n: number): number {
    // Initialize memoization array with -1 (uncomputed state)
    memo = new Array(n + 1).fill(-1);
    return dfs(n);
}

function dfs(n: number): number {
    // Base case: reaching 1 requires 0 steps
    if (n === 1) {
        return 0;
    }
  
    // Return cached result if already computed
    if (memo[n] !== -1) {
        return memo[n];
    }
  
    // Initialize result with worst case (n steps: n-1 pastes after initial copy)
    let result = n;
  
    // Try all possible factors of n
    for (let factor = 2; factor * factor <= n; factor++) {
        if (n % factor === 0) {
            // If factor divides n, we can reach n by:
            // 1. First reaching n/factor
            // 2. Then performing 1 copy-all and (factor-1) pastes = factor operations
            result = Math.min(result, dfs(Math.floor(n / factor)) + factor);
        }
    }
  
    // Cache and return the result
    memo[n] = result;
    return result;
}
