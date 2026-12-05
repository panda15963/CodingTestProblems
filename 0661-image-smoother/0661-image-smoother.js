
/**
 * Applies a smoothing filter to an image.
 *
 * @param {number[][]} img
 * @return {number[][]}
 */
function imageSmoother(img) {
    const rowCount = img.length;
    const columnCount = img[0].length;

    // Initialize result matrix
    const result = Array.from(
        { length: rowCount },
        () => Array(columnCount).fill(0)
    );

    // Process each pixel
    for (let row = 0; row < rowCount; row++) {
        for (let col = 0; col < columnCount; col++) {
            let sum = 0;
            let validCellCount = 0;

            // Check surrounding 3x3 grid
            for (
                let neighborRow = row - 1;
                neighborRow <= row + 1;
                neighborRow++
            ) {
                for (
                    let neighborCol = col - 1;
                    neighborCol <= col + 1;
                    neighborCol++
                ) {
                    // Check image boundaries
                    if (
                        neighborRow >= 0 &&
                        neighborRow < rowCount &&
                        neighborCol >= 0 &&
                        neighborCol < columnCount
                    ) {
                        validCellCount++;
                        sum += img[neighborRow][neighborCol];
                    }
                }
            }

            // Calculate floor of average
            result[row][col] = Math.floor(sum / validCellCount);
        }
    }

    return result;
}
