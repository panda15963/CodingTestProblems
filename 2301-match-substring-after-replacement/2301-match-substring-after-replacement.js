
var matchReplacement = function(s, sub, mappings) {
    // Build a mapping dictionary
    // key: original character, value: set of replaceable characters
    const replacementMap = new Map();

    for (const mapping of mappings) {
        if (!replacementMap.has(mapping[0])) {
            replacementMap.set(mapping[0], new Set());
        }

        replacementMap.get(mapping[0]).add(mapping[1]);
    }

    const mainStringLength = s.length;
    const subStringLength = sub.length;

    // Try matching from each possible starting position
    for (let startPos = 0; startPos <= mainStringLength - subStringLength; startPos++) {
        let isMatch = true;

        // Check each character
        for (let offset = 0; offset < subStringLength && isMatch; offset++) {
            const mainChar = s[startPos + offset];
            const subChar = sub[offset];

            // Characters must be equal or a valid replacement
            if (
                mainChar !== subChar &&
                (!replacementMap.has(subChar) ||
                    !replacementMap.get(subChar).has(mainChar))
            ) {
                isMatch = false;
            }
        }

        // Return true if a valid match is found
        if (isMatch) {
            return true;
        }
    }

    // No valid match found
    return false;
};
