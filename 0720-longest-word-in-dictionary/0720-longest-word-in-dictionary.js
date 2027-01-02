
/**
 * Trie node structure with children array and end-of-word flag.
 */

// Create a new trie node with 26 null children (a-z)
function createTrieNode() {
    return {
        children: new Array(26).fill(null),
        isEnd: false
    };
}

// Insert a word into the trie
function insert(root, word) {
    let currentNode = root;

    // Traverse through each character
    for (let i = 0; i < word.length; i++) {
        // Calculate character index (0-25)
        const charIndex = word.charCodeAt(i) - 'a'.charCodeAt(0);

        // Create a new node if it doesn't exist
        if (currentNode.children[charIndex] === null) {
            currentNode.children[charIndex] = createTrieNode();
        }

        // Move to the next node
        currentNode = currentNode.children[charIndex];
    }

    // Mark the end of the word
    currentNode.isEnd = true;
}

// Search for a word, ensuring all prefixes are complete words
function search(root, word) {
    let currentNode = root;

    // Traverse through each character
    for (let i = 0; i < word.length; i++) {
        // Calculate character index
        const charIndex = word.charCodeAt(i) - 'a'.charCodeAt(0);

        // Check if the path exists and prefix is a complete word
        if (
            currentNode.children[charIndex] === null ||
            !currentNode.children[charIndex].isEnd
        ) {
            return false;
        }

        // Move to the next node
        currentNode = currentNode.children[charIndex];
    }

    return true;
}

// Find the longest word where every prefix is also a word
function longestWord(words) {
    // Initialize trie root
    const trieRoot = createTrieNode();

    // Insert all words into the trie
    for (const word of words) {
        insert(trieRoot, word);
    }

    // Track the longest valid word
    let longestValidWord = '';

    // Check each word
    for (const word of words) {
        if (
            search(trieRoot, word) &&
            (
                longestValidWord.length < word.length ||
                (
                    longestValidWord.length === word.length &&
                    word < longestValidWord
                )
            )
        ) {
            longestValidWord = word;
        }
    }

    return longestValidWord;
}
