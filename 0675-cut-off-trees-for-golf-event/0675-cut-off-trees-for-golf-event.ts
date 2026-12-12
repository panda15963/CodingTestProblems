
function cutOffTree(forest: number[][]): number {
    const rows = forest.length;
    const cols = forest[0].length;

    // Collect all trees with their positions
    const trees: [number, number, number][] = [];

    for (let row = 0; row < rows; row++) {
        for (let col = 0; col < cols; col++) {
            if (forest[row][col] > 1) {
                trees.push([forest[row][col], row, col]);
            }
        }
    }

    // Sort trees by height
    trees.sort((a, b) => a[0] - b[0]);

    const directions = [
        [-1, 0],
        [1, 0],
        [0, -1],
        [0, 1]
    ];

    // BFS to find the shortest distance
    function bfs(
        startRow: number,
        startCol: number,
        targetRow: number,
        targetCol: number
    ): number {
        if (startRow === targetRow && startCol === targetCol) {
            return 0;
        }

        const visited = Array.from(
            { length: rows },
            () => new Array<boolean>(cols).fill(false)
        );

        const queue: [number, number, number][] = [
            [startRow, startCol, 0]
        ];

        visited[startRow][startCol] = true;

        let head = 0;

        while (head < queue.length) {
            const [row, col, distance] = queue[head++];

            for (const [dr, dc] of directions) {
                const newRow = row + dr;
                const newCol = col + dc;

                // Check boundaries and obstacles
                if (
                    newRow < 0 ||
                    newRow >= rows ||
                    newCol < 0 ||
                    newCol >= cols ||
                    forest[newRow][newCol] === 0 ||
                    visited[newRow][newCol]
                ) {
                    continue;
                }

                if (newRow === targetRow && newCol === targetCol) {
                    return distance + 1;
                }

                visited[newRow][newCol] = true;

                queue.push([
                    newRow,
                    newCol,
                    distance + 1
                ]);
            }
        }

        return -1;
    }

    let totalSteps = 0;
    let currentRow = 0;
    let currentCol = 0;

    // Cut trees in ascending order of height
    for (const [, targetRow, targetCol] of trees) {
        const steps = bfs(
            currentRow,
            currentCol,
            targetRow,
            targetCol
        );

        if (steps === -1) {
            return -1;
        }

        totalSteps += steps;

        currentRow = targetRow;
        currentCol = targetCol;
    }

    return totalSteps;
}
