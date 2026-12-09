class Solution {
    public int maximumSwap(int num) {
        // Convert number to character array for digit manipulation
        char[] digits = String.valueOf(num).toCharArray();
        int length = digits.length;
      
        // Array to store the index of the maximum digit to the right (including current position)
        // maxIndexToRight[i] stores the index of the maximum digit from position i to the end
        int[] maxIndexToRight = new int[length];
      
        // Initialize each position with its own index
        for (int i = 0; i < length; i++) {
            maxIndexToRight[i] = i;
        }
      
        // Build the maxIndexToRight array from right to left
        // For each position, store the index of the maximum digit from that position to the end
        for (int i = length - 2; i >= 0; i--) {
            // If current digit is less than or equal to the max digit on the right,
            // update to point to the max digit's index
            if (digits[i] <= digits[maxIndexToRight[i + 1]]) {
                maxIndexToRight[i] = maxIndexToRight[i + 1];
            }
        }
      
        // Find the first position where we can make a beneficial swap
        for (int i = 0; i < length; i++) {
            int maxIndex = maxIndexToRight[i];
          
            // If current digit is smaller than the maximum digit to its right,
            // swap them to maximize the number
            if (digits[i] < digits[maxIndex]) {
                // Perform the swap
                char temp = digits[i];
                digits[i] = digits[maxIndex];
                digits[maxIndex] = temp;
                break; // Only one swap is allowed
            }
        }
      
        // Convert the character array back to integer and return
        return Integer.parseInt(String.valueOf(digits));
    }
}
