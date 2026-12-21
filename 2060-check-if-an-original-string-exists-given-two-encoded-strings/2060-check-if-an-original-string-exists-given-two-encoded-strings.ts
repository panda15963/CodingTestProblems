function possiblyEquals(s1: string, s2: string): boolean {
    const s1Length = s1.length;
    const s2Length = s2.length;

    const dp: Set<number>[][] = Array.from(
        { length: s1Length + 1 },
        () => Array.from(
            { length: s2Length + 1 },
            () => new Set<number>()
        )
    );

    dp[0][0].add(0);

    for (let i = 0; i <= s1Length; i++) {
        for (let j = 0; j <= s2Length; j++) {
            for (const delta of dp[i][j]) {

                // Case 1: Parse numbers in s1
                if (delta <= 0) {
                    let wildcardValue = 0;

                    for (let nextPos = i; nextPos < Math.min(i + 3, s1Length); nextPos++) {
                        if (isDigit(s1[nextPos])) {
                            wildcardValue = wildcardValue * 10 + Number(s1[nextPos]);
                            dp[nextPos + 1][j].add(delta + wildcardValue);
                        } else {
                            break;
                        }
                    }
                }

                // Case 2: Parse numbers in s2
                if (delta >= 0) {
                    let wildcardValue = 0;

                    for (let nextPos = j; nextPos < Math.min(j + 3, s2Length); nextPos++) {
                        if (isDigit(s2[nextPos])) {
                            wildcardValue = wildcardValue * 10 + Number(s2[nextPos]);
                            dp[i][nextPos + 1].add(delta - wildcardValue);
                        } else {
                            break;
                        }
                    }
                }

                // Case 3: Match a letter in s1
                if (i < s1Length && delta < 0 && !isDigit(s1[i])) {
                    dp[i + 1][j].add(delta + 1);
                }

                // Case 4: Match a letter in s2
                if (j < s2Length && delta > 0 && !isDigit(s2[j])) {
                    dp[i][j + 1].add(delta - 1);
                }

                // Case 5: Match identical letters
                if (
                    i < s1Length &&
                    j < s2Length &&
                    delta === 0 &&
                    s1[i] === s2[j]
                ) {
                    dp[i + 1][j + 1].add(0);
                }
            }
        }
    }

    return dp[s1Length][s2Length].has(0);
}

function isDigit(c: string): boolean {
    return c >= '0' && c <= '9';
}