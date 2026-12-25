
var flipLights = function(n, presses) {
    // Optimize by considering only the first 6 lights
    n = Math.min(n, 6);

    // Define the 4 button operations as bitmasks
    const buttonOperations = [
        0b111111,  // Button 1: flip all lights
        0b010101,  // Button 2: flip even-positioned lights
        0b101010,  // Button 3: flip odd-positioned lights
        0b100100   // Button 4: flip positions 1, 4, 7, ...
    ];

    // Store unique light states
    const uniqueStates = new Set();

    // Try all possible combinations of button presses
    for (let buttonMask = 0; buttonMask < (1 << 4); buttonMask++) {
        // Count the number of selected buttons
        let buttonPressCount = 0;
        let tempMask = buttonMask;

        while (tempMask > 0) {
            buttonPressCount += tempMask & 1;
            tempMask >>= 1;
        }

        // Check press count and parity constraints
        if (
            buttonPressCount > presses ||
            buttonPressCount % 2 !== presses % 2
        ) {
            continue;
        }

        // Calculate the final light state
        let lightState = 0;

        for (let buttonIndex = 0; buttonIndex < 4; buttonIndex++) {
            if ((buttonMask >> buttonIndex) & 1) {
                lightState ^= buttonOperations[buttonIndex];
            }
        }

        // Keep only the first 6 bits
        lightState &= (1 << 6) - 1;

        // Keep only the first n lights
        lightState >>= (6 - n);

        // Store the unique state
        uniqueStates.add(lightState);
    }

    return uniqueStates.size;
};
