var minStickers = function(stickers, target) {
    const targetLength = target.length;

    // BFS queue
    const queue = [0];

    // Track visited states
    const visited = Array(1 << targetLength).fill(false);
    visited[0] = true;

    // BFS
    for (let stickersUsed = 0; queue.length > 0; stickersUsed++) {
        const nextLevelQueue = [];

        for (const currentState of queue) {
            // Check if all target characters are covered
            if (currentState === (1 << targetLength) - 1) {
                return stickersUsed;
            }

            // Try each sticker
            for (const sticker of stickers) {
                const charCount = Array(26).fill(0);

                for (const char of sticker) {
                    charCount[char.charCodeAt(0) - 97]++;
                }

                let nextState = currentState;

                for (let targetIndex = 0; targetIndex < targetLength; targetIndex++) {
                    const charIndex = target.charCodeAt(targetIndex) - 97;

                    if (
                        ((currentState >> targetIndex) & 1) === 0 &&
                        charCount[charIndex] > 0
                    ) {
                        nextState |= 1 << targetIndex;
                        charCount[charIndex]--;
                    }
                }

                if (!visited[nextState]) {
                    visited[nextState] = true;
                    nextLevelQueue.push(nextState);
                }
            }
        }

        queue.splice(0, queue.length, ...nextLevelQueue);
    }

    return -1;
};