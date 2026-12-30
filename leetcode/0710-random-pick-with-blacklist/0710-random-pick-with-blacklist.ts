class Solution {
    private remapping: Map<number, number>;
    private validCount: number;

    constructor(n: number, blacklist: number[]) {
        this.validCount = n - blacklist.length;
        this.remapping = new Map<number, number>();

        let replacementIndex = this.validCount;

        const blacklistSet = new Set<number>(blacklist);

        for (const blacklistedNum of blacklist) {
            if (blacklistedNum < this.validCount) {
                while (blacklistSet.has(replacementIndex)) {
                    replacementIndex++;
                }

                this.remapping.set(blacklistedNum, replacementIndex);
                replacementIndex++;
            }
        }
    }

    pick(): number {
        const randomNum = Math.floor(Math.random() * this.validCount);

        return this.remapping.has(randomNum)
            ? this.remapping.get(randomNum)!
            : randomNum;
    }
}