function countBinarySubstrings(s: string): number {
    let currentIndex = 0;
    const stringLength = s.length;
    const groupSizes: number[] = [];  // Store the size of consecutive groups of same characters
  
    // Count consecutive groups of 0s and 1s
    while (currentIndex < stringLength) {
        let groupCount = 1;  // Count of current group
      
        // Count consecutive same characters
        while (currentIndex + 1 < stringLength && s[currentIndex + 1] === s[currentIndex]) {
            groupCount++;
            currentIndex++;
        }
      
        // Store the group size
        groupSizes.push(groupCount);
        currentIndex++;
    }
  
    let result = 0;
  
    // For each adjacent pair of groups, we can form min(group1, group2) valid substrings
    // Example: "0011" has groups [2,2], we can form min(2,2) = 2 substrings: "01" and "0011"
    for (let i = 1; i < groupSizes.length; i++) {
        result += Math.min(groupSizes[i - 1], groupSizes[i]);
    }
  
    return result;
}
