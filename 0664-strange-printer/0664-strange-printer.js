/**
 * @param {string} s
 * @return {number}
 */
var strangePrinter = function(s) {
    const stringLength = s.length;

    if (stringLength === 0) {
        return 0;
    }

    // dp[i][j]: i부터 j까지의 부분 문자열을 출력하는 최소 횟수
    const dp = Array.from(
        { length: stringLength },
        () => new Array(stringLength).fill(1 << 30)
    );

    for (let startIndex = stringLength - 1; startIndex >= 0; startIndex--) {
        // 문자 하나를 출력하는 데 필요한 횟수는 1
        dp[startIndex][startIndex] = 1;

        for (
            let endIndex = startIndex + 1;
            endIndex < stringLength;
            endIndex++
        ) {
            if (s[startIndex] === s[endIndex]) {
                dp[startIndex][endIndex] = dp[startIndex][endIndex - 1];
            } else {
                for (
                    let splitPoint = startIndex;
                    splitPoint < endIndex;
                    splitPoint++
                ) {
                    dp[startIndex][endIndex] = Math.min(
                        dp[startIndex][endIndex],
                        dp[startIndex][splitPoint] +
                            dp[splitPoint + 1][endIndex]
                    );
                }
            }
        }
    }

    return dp[0][stringLength - 1];
};