function flipLights(n: number, presses: number): number {
    // Optimize by considering only first 6 lights (pattern repeats)
    n = Math.min(n, 6);
  
    // Define the 4 button operations as bitmasks (for first 6 lights)
    // Button 1: Flip all lights (bits 0-5)
    // Button 2: Flip even position lights (1-indexed: 2, 4, 6 => 0-indexed: 1, 3, 5)
    // Button 3: Flip odd position lights (1-indexed: 1, 3, 5 => 0-indexed: 0, 2, 4)
    // Button 4: Flip lights at positions 3k+1 (1-indexed: 1, 4 => 0-indexed: 0, 3)
    const buttonOperations: number[] = [
        0b111111,  // Button 1: flip all 6 lights
        0b010101,  // Button 2: flip lights at positions 2, 4, 6 (1-indexed)
        0b101010,  // Button 3: flip lights at positions 1, 3, 5 (1-indexed)
        0b100100   // Button 4: flip lights at positions 1, 4 (1-indexed)
    ];
  
    // Set to store unique light states after operations
    const uniqueStates: Set<number> = new Set<number>();
  
    // Try all possible combinations of button presses (2^4 = 16 combinations)
    for (let buttonMask = 0; buttonMask < (1 << 4); buttonMask++) {
        // Count how many buttons are pressed in this combination
        let buttonPressCount = 0;
        let tempMask = buttonMask;
        while (tempMask > 0) {
            buttonPressCount += tempMask & 1;
            tempMask >>= 1;
        }
      
        // Skip if button count doesn't match constraints:
        // 1. Can't press more buttons than allowed
        // 2. Parity must match (pressing same button twice cancels out)
        if (buttonPressCount > presses || buttonPressCount % 2 !== presses % 2) {
            continue;
        }
      
        // Calculate final light state after applying selected operations
        let lightState = 0;
        for (let buttonIndex = 0; buttonIndex < 4; buttonIndex++) {
            // Check if this button is pressed in current combination
            if ((buttonMask >> buttonIndex) & 1) {
                // XOR to apply the button operation
                lightState ^= buttonOperations[buttonIndex];
            }
        }
      
        // Keep only the first 6 bits (representing 6 lights)
        lightState &= (1 << 6) - 1;
      
        // Shift right to keep only n lights (remove extra bits if n < 6)
        lightState >>= (6 - n);
      
        // Add this unique state to the set
        uniqueStates.add(lightState);
    }
  
    // Return the count of unique light configurations
    return uniqueStates.size;
}
