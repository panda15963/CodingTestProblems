/**
 * Implementation of a singly linked list with indexed operations.
 * Uses a dummy head node to simplify edge cases.
 */
class MyLinkedList {
    // Dummy head node to simplify insertion/deletion at the beginning
    private ListNode dummyHead;
    // Track the number of elements in the linked list
    private int size;
  
    /**
     * Internal node class for the linked list
     */
    private class ListNode {
        int val;
        ListNode next;
      
        ListNode() {
            this.val = 0;
            this.next = null;
        }
      
        ListNode(int val) {
            this.val = val;
            this.next = null;
        }
      
        ListNode(int val, ListNode next) {
            this.val = val;
            this.next = next;
        }
    }

    /**
     * Initialize the linked list
     */
    public MyLinkedList() {
        dummyHead = new ListNode();
        size = 0;
    }

    /**
     * Get the value of the index-th node in the linked list
     * @param index The index of the node to retrieve
     * @return The value at the given index, or -1 if index is invalid
     */
    public int get(int index) {
        // Check if index is valid
        if (index < 0 || index >= size) {
            return -1;
        }
      
        // Traverse to the target node
        ListNode current = dummyHead.next;
        while (index-- > 0) {
            current = current.next;
        }
      
        return current.val;
    }

    /**
     * Add a node with the given value at the head of the linked list
     * @param val The value to add
     */
    public void addAtHead(int val) {
        addAtIndex(0, val);
    }

    /**
     * Add a node with the given value at the tail of the linked list
     * @param val The value to add
     */
    public void addAtTail(int val) {
        addAtIndex(size, val);
    }

    /**
     * Add a node with the given value before the index-th node
     * @param index The position to insert the new node
     * @param val The value to insert
     */
    public void addAtIndex(int index, int val) {
        // If index is greater than size, do nothing
        if (index > size) {
            return;
        }
      
        // If index is negative, insert at head
        index = Math.max(0, index);
      
        // Find the predecessor of the node to be inserted
        ListNode predecessor = dummyHead;
        while (index-- > 0) {
            predecessor = predecessor.next;
        }
      
        // Insert the new node
        predecessor.next = new ListNode(val, predecessor.next);
        size++;
    }

    /**
     * Delete the index-th node in the linked list
     * @param index The index of the node to delete
     */
    public void deleteAtIndex(int index) {
        // Check if index is valid
        if (index < 0 || index >= size) {
            return;
        }
      
        // Find the predecessor of the node to be deleted
        ListNode predecessor = dummyHead;
        while (index-- > 0) {
            predecessor = predecessor.next;
        }
      
        // Delete the node
        ListNode nodeToDelete = predecessor.next;
        predecessor.next = nodeToDelete.next;
        nodeToDelete.next = null; // Help garbage collection
        size--;
    }
}

/**
 * Your MyLinkedList object will be instantiated and called as such:
 * MyLinkedList obj = new MyLinkedList();
 * int param_1 = obj.get(index);
 * obj.addAtHead(val);
 * obj.addAtTail(val);
 * obj.addAtIndex(index,val);
 * obj.deleteAtIndex(index);
 */
