
class TrieNode {
    constructor() {
        this.children = new Array(26).fill(null);
        this.value = 0;
    }
}

class MapSum {
    constructor() {
        this.keyValueMap = new Map();
        this.trieRoot = new TrieNode();
    }

    trieInsert(root, word, valueToAdd) {
        let currentNode = root;

        for (const char of word) {
            const index = char.charCodeAt(0) - 97;

            if (!currentNode.children[index]) {
                currentNode.children[index] = new TrieNode();
            }

            currentNode = currentNode.children[index];
            currentNode.value += valueToAdd;
        }
    }

    trieSearch(root, prefix) {
        let currentNode = root;

        for (const char of prefix) {
            const index = char.charCodeAt(0) - 97;

            if (!currentNode.children[index]) {
                return 0;
            }

            currentNode = currentNode.children[index];
        }

        return currentNode.value;
    }

    insert(key, val) {
        const previousValue = this.keyValueMap.get(key) ?? 0;
        const valueDifference = val - previousValue;

        this.keyValueMap.set(key, val);

        this.trieInsert(
            this.trieRoot,
            key,
            valueDifference
        );
    }

    sum(prefix) {
        return this.trieSearch(this.trieRoot, prefix);
    }
}
