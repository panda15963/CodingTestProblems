/**
 * @param {number[]} bulbs
 * @return {number[]}
 */
var toggleLightBulbs = function(bulbs) {
    const st = new Array(101).fill(0);

    // Toggle each bulb state
    for (const x of bulbs) {
        st[x] ^= 1;
    }

    // Collect bulbs that are ON
    const ans = [];

    for (let i = 0; i < 101; i++) {
        if (st[i] === 1) {
            ans.push(i);
        }
    }

    return ans;
};