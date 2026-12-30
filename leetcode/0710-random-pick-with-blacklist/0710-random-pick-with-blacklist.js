var Solution = function(n, blacklist) {
    this.validCount = n - blacklist.length;
    this.remapping = new Map();

    let replacementIndex = this.validCount;

    const blacklistSet = new Set(blacklist);

    for (const blacklistedNum of blacklist) {
        if (blacklistedNum < this.validCount) {
            while (blacklistSet.has(replacementIndex)) {
                replacementIndex++;
            }

            this.remapping.set(blacklistedNum, replacementIndex);
            replacementIndex++;
        }
    }
};

/**
 * @return {number}
 */
Solution.prototype.pick = function() {
    const randomNum = Math.floor(Math.random() * this.validCount);

    return this.remapping.has(randomNum)
        ? this.remapping.get(randomNum)
        : randomNum;
};