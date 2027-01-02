// Trie node structure with children array and end-of-word flag
interface TrieNode {
    children: (TrieNode | null)[];
    isEnd: boolean;
}

// Create a new trie node with 26 null children (for lowercase letters a-z)
function createTrieNode(): TrieNode {
    return {
        children: new Array(26).fill(null),
        isEnd: false
    };
}

// Insert a word into the trie
function insert(root: TrieNode, word: string): void {
    let currentNode: TrieNode = root;
  
    // Traverse through each character in the word
    for (let i = 0; i < word.length; i++) {
        // Calculate the index for the current character (0-25 for a-z)
        const charIndex: number = word.charCodeAt(i) - 'a'.charCodeAt(0);
      
        // Create a new node if it doesn't exist
        if (currentNode.children[charIndex] === null) {
            currentNode.children[charIndex] = createTrieNode();
        }
      
        // Move to the next node
        currentNode = currentNode.children[charIndex]!;
    }
  
    // Mark the end of the word
    currentNode.isEnd = true;
}

// Search for a word in the trie, ensuring all prefixes are also complete words
function search(root: TrieNode, word: string): boolean {
    let currentNode: TrieNode = root;
  
    // Traverse through each character in the word
    for (let i = 0; i < word.length; i++) {
        // Calculate the index for the current character
        const charIndex: number = word.charCodeAt(i) - 'a'.charCodeAt(0);
      
        // Check if the path exists and each prefix is a complete word
        if (currentNode.children[charIndex] === null || 
            !currentNode.children[charIndex]!.isEnd) {
            return false;
        }
      
        // Move to the next node
        currentNode = currentNode.children[charIndex]!;
    }
  
    return true;
}

// Find the longest word where every prefix is also a word in the array
function longestWord(words: string[]): string {
    // Initialize the trie root
    const trieRoot: TrieNode = createTrieNode();
  
    // Insert all words into the trie
    for (const word of words) {
        insert(trieRoot, word);
    }
  
    // Track the longest valid word
    let longestValidWord: string = '';
  
    // Check each word to see if all its prefixes exist as complete words
    for (const word of words) {
        // If the word is valid and is either longer than current best
        // or same length but lexicographically smaller
        if (search(trieRoot, word) && 
            (longestValidWord.length < word.length || 
             (longestValidWord.length === word.length && word < longestValidWord))) {
            longestValidWord = word;
        }
    }
  
    return longestValidWord;
}
