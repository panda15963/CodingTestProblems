var MyLinkedList = function() {
    this.head = null;
};

var LinkNode = function(val, next = null) {
    this.val = val;
    this.next = next;
};

// Get value at index
MyLinkedList.prototype.get = function(index) {
    if (index < 0 || this.head === null) {
        return -1;
    }

    let currentNode = this.head;
    let currentIndex = 0;

    while (currentIndex < index) {
        if (currentNode.next === null) {
            return -1;
        }

        currentNode = currentNode.next;
        currentIndex++;
    }

    return currentNode.val;
};

// Add node at head
MyLinkedList.prototype.addAtHead = function(val) {
    this.head = new LinkNode(val, this.head);
};

// Add node at tail
MyLinkedList.prototype.addAtTail = function(val) {
    const newNode = new LinkNode(val);

    if (this.head === null) {
        this.head = newNode;
        return;
    }

    let currentNode = this.head;

    while (currentNode.next !== null) {
        currentNode = currentNode.next;
    }

    currentNode.next = newNode;
};

// Add node at index
MyLinkedList.prototype.addAtIndex = function(index, val) {
    if (index <= 0) {
        this.addAtHead(val);
        return;
    }

    const dummyNode = new LinkNode(0, this.head);
    let currentNode = dummyNode;
    let currentIndex = 0;

    while (currentIndex < index) {
        if (currentNode.next === null) {
            return;
        }

        currentNode = currentNode.next;
        currentIndex++;
    }

    currentNode.next = new LinkNode(val, currentNode.next);

    this.head = dummyNode.next;
};

// Delete node at index
MyLinkedList.prototype.deleteAtIndex = function(index) {
    if (index < 0) {
        return;
    }

    const dummyNode = new LinkNode(0, this.head);
    let currentNode = dummyNode;
    let currentIndex = 0;

    while (currentIndex < index) {
        if (currentNode.next === null) {
            return;
        }

        currentNode = currentNode.next;
        currentIndex++;
    }

    if (currentNode.next !== null) {
        currentNode.next = currentNode.next.next;
    }

    this.head = dummyNode.next;
};