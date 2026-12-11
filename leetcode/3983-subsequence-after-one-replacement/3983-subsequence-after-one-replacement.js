
/**
 * @param {string} s
 * @param {string} t
 * @return {boolean}
 */
var canMakeSubsequence = function(s, t) {
    const n = s.length;
    const m = t.length;

    if (n > m) {
        return false;
    }

    const pref = new Array(n).fill(-1);
    const suff = new Array(n).fill(-1);

    let i = 0;
    let j = 0;

    // Find the earliest matching position from left to right
    while (j < m) {
        if (s[i] === t[j]) {
            pref[i] = j;
            i++;

            if (i === n) break;
        }
        j++;
    }

    // Find the latest matching position from right to left
    i = n - 1;
    j = m - 1;

    while (j >= 0) {
        if (s[i] === t[j]) {
            suff[i] = j;
            i--;

            if (i === -1) break;
        }
        j--;
    }

    if (n === 1 || pref[n - 1] !== -1) {
        return true;
    }

    if (
        (suff[1] !== -1 && suff[1] > 0) ||
        (pref[n - 2] !== -1 && pref[n - 2] < m - 1)
    ) {
        return true;
    }

    for (let i = 1; i < n - 1; i++) {
        const left = pref[i - 1];
        const right = suff[i + 1];

        if (left !== -1 && right !== -1 && left < right - 1) {
            return true;
        }
    }

    return false;
};
