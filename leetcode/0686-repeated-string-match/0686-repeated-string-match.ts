/**
 * Finds the minimum number of times string 'a' must be repeated
 * so that string 'b' becomes a substring of the repeated string.
 * 
 * @param a - The string to be repeated
 * @param b - The target substring to search for
 * @returns The minimum repetition count, or -1 if impossible
 */
function repeatedStringMatch(a: string, b: string): number {
    const lengthA: number = a.length;
    const lengthB: number = b.length;
  
    // Calculate minimum repetitions needed based on length ratio
    let repetitionCount: number = Math.ceil(lengthB / lengthA);
  
    // Build initial repeated string
    let repeatedString: string = a.repeat(repetitionCount);
  
    // Try up to 3 iterations to find substring b
    // This accounts for cases where b might span across boundaries
    for (let attempt = 0; attempt < 3; attempt++) {
        // Check if current repeated string contains b
        if (repeatedString.includes(b)) {
            return repetitionCount;
        }
      
        // Add one more repetition for next attempt
        repetitionCount++;
        repeatedString += a;
    }
  
    // Return -1 if b cannot be found after all attempts
    return -1;
}
