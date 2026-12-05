class Solution {
    /**
     * Applies a smoothing filter to an image by replacing each pixel value
     * with the average of its surrounding cells (including itself).
     * 
     * @param img The input 2D array representing the image
     * @return A new 2D array with smoothed values
     */
    public int[][] imageSmoother(int[][] img) {
        // Get dimensions of the input image
        int rows = img.length;
        int cols = img[0].length;
      
        // Initialize result array with same dimensions
        int[][] result = new int[rows][cols];
      
        // Iterate through each pixel in the image
        for (int row = 0; row < rows; row++) {
            for (int col = 0; col < cols; col++) {
                // Calculate smoothed value for current pixel
                int sum = 0;
                int validCellCount = 0;
              
                // Check all 9 cells in the 3x3 grid centered at (row, col)
                for (int neighborRow = row - 1; neighborRow <= row + 1; neighborRow++) {
                    for (int neighborCol = col - 1; neighborCol <= col + 1; neighborCol++) {
                        // Only include cells that are within image boundaries
                        if (neighborRow >= 0 && neighborRow < rows && 
                            neighborCol >= 0 && neighborCol < cols) {
                            validCellCount++;
                            sum += img[neighborRow][neighborCol];
                        }
                    }
                }
              
                // Calculate average and apply floor division
                result[row][col] = sum / validCellCount;
            }
        }
      
        return result;
    }
}
