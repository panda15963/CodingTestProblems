
class TrieNode {
    children: (TrieNode | null)[];
    value: number;

    constructor() {
        this.children = new Array(26).fill(null);
        this.value = 0;
    }
}

class MapSum {
    private keyValueMap: Map<string, number>;
    private trieRoot: TrieNode;

    constructor() {
        this.keyValueMap = new Map<string, number>();
        this.trieRoot = new TrieNode();
    }

    private trieInsert(
        root: TrieNode,
        word: string,
        valueToAdd: number
    ): void {
        let currentNode = root;

        for (const char of word) {
            const index = char.charCodeAt(0) - 97;

            if (!currentNode.children[index]) {
                currentNode.children[index] = new TrieNode();
            }

            currentNode = currentNode.children[index]!;
            currentNode.value += valueToAdd;
        }
    }

    private trieSearch(
        root: TrieNode,
        prefix: string
    ): number {
        let currentNode = root;

        for (const char of prefix) {
            const index = char.charCodeAt(0) - 97;

            if (!currentNode.children[index]) {
                return 0;
            }

            currentNode = currentNode.children[index]!;
        }

        return currentNode.value;
    }

    insert(key: string, val: number): void {
        const previousValue = this.keyValueMap.get(key) ?? 0;
        const valueDifference = val - previousValue;

        this.keyValueMap.set(key, val);

        this.trieInsert(
            this.trieRoot,
            key,
            valueDifference
        );
    }

    sum(prefix: string): number {
        return this.trieSearch(this.trieRoot, prefix);
    }
}
