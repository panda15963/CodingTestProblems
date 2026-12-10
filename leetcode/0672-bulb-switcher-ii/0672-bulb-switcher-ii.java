class Solution {
    public int flipLights(int n, int presses) {
        // Define the 4 button operations as bitmasks (for up to 6 lights)
        // Button 1: Flip all lights (bits 1-6)
        // Button 2: Flip lights at even positions (2, 4, 6)
        // Button 3: Flip lights at odd positions (1, 3, 5)  
        // Button 4: Flip lights at positions 3k+1 (1, 4)
        int[] buttonOperations = new int[] {
            0b111111,  // Button 1: flip all 6 lights
            0b010101,  // Button 2: flip even positions (2,4,6)
            0b101010,  // Button 3: flip odd positions (1,3,5)
            0b100100   // Button 4: flip positions 1,4 (3k+1)
        };
      
        // Set to store unique light states after operations
        Set<Integer> uniqueStates = new HashSet<>();
      
        // Optimize: only need to consider first 6 lights due to pattern repetition
        n = Math.min(n, 6);
      
        // Try all possible combinations of button presses (2^4 = 16 combinations)
        for (int buttonMask = 0; buttonMask < (1 << 4); ++buttonMask) {
            // Count how many buttons are pressed in this combination
            int buttonPressCount = Integer.bitCount(buttonMask);
          
            // Check if this combination is valid:
            // 1. Total presses doesn't exceed allowed presses
            // 2. Parity matches (pressing a button twice cancels out)
            if (buttonPressCount <= presses && buttonPressCount % 2 == presses % 2) {
                // Apply the button operations to get final light state
                int lightState = 0;
                for (int buttonIndex = 0; buttonIndex < 4; ++buttonIndex) {
                    // If this button is pressed in current combination
                    if (((buttonMask >> buttonIndex) & 1) == 1) {
                        // XOR to apply the button's effect on lights
                        lightState ^= buttonOperations[buttonIndex];
                    }
                }
              
                // Mask to keep only 6 bits (6 lights)
                lightState &= ((1 << 6) - 1);
              
                // Right shift to keep only n lights (discard extra bits)
                lightState >>= (6 - n);
              
                // Add this unique state to the set
                uniqueStates.add(lightState);
            }
        }
      
        // Return the count of unique light states possible
        return uniqueStates.size();
    }
}
