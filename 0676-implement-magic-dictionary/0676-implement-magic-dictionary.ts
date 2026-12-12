
class TrieNode {
    children: (TrieNode | null)[];
    isEndOfWord: boolean;

    constructor() {
        this.children = Array(26).fill(null);
        this.isEndOfWord = false;
    }
}

class MagicDictionary {
    private trieRoot: TrieNode;

    constructor() {
        this.trieRoot = new TrieNode();
    }

    // Inserts a word into the Trie
    private insertWord(word: string): void {
        let currentNode = this.trieRoot;

        for (const char of word) {
            const index = char.charCodeAt(0) - 97;

            if (!currentNode.children[index]) {
                currentNode.children[index] = new TrieNode();
            }

            currentNode = currentNode.children[index]!;
        }

        currentNode.isEndOfWord = true;
    }

    // Builds the dictionary
    buildDict(dictionary: string[]): void {
        this.trieRoot = new TrieNode();

        for (const word of dictionary) {
            this.insertWord(word);
        }
    }

    // Searches for a word with exactly one character difference
    search(searchWord: string): boolean {
        const dfs = (
            charIndex: number,
            node: TrieNode,
            diffCount: number
        ): boolean => {
            if (charIndex === searchWord.length) {
                return diffCount === 1 && node.isEndOfWord;
            }

            const targetIndex =
                searchWord.charCodeAt(charIndex) - 97;

            for (let i = 0; i < 26; i++) {
                const child = node.children[i];

                if (!child) {
                    continue;
                }

                const nextDiffCount =
                    diffCount + (i === targetIndex ? 0 : 1);

                if (
                    nextDiffCount <= 1 &&
                    dfs(charIndex + 1, child, nextDiffCount)
                ) {
                    return true;
                }
            }

            return false;
        };

        return dfs(0, this.trieRoot, 0);
    }
}
