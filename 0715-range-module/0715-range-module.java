/**
 * Node class for the Segment Tree
 * Represents a node in the dynamic segment tree
 */
class Node {
    Node left;          // Left child node
    Node right;         // Right child node
    int lazyTag;        // Lazy propagation tag: 1 for add, -1 for remove, 0 for no operation
    boolean isTracked;  // Whether this range is fully tracked
}

/**
 * Dynamic Segment Tree implementation
 * Supports range update and range query operations
 */
class SegmentTree {
    private static final int MIN_RANGE = 1;
    private static final int MAX_RANGE = (int) 1e9;
    private Node root = new Node();

    public SegmentTree() {
    }

    /**
     * Public method to modify a range
     * @param left Left boundary of the range to modify
     * @param right Right boundary of the range to modify
     * @param value 1 to track the range, -1 to untrack the range
     */
    public void modify(int left, int right, int value) {
        modify(left, right, value, MIN_RANGE, MAX_RANGE, root);
    }

    /**
     * Private recursive method to modify a range in the segment tree
     * @param targetLeft Left boundary of target range
     * @param targetRight Right boundary of target range
     * @param value Update value (1 for track, -1 for untrack)
     * @param currentLeft Current node's left boundary
     * @param currentRight Current node's right boundary
     * @param node Current node being processed
     */
    private void modify(int targetLeft, int targetRight, int value, 
                       int currentLeft, int currentRight, Node node) {
        // If current range is completely within target range
        if (currentLeft >= targetLeft && currentRight <= targetRight) {
            node.isTracked = (value == 1);
            node.lazyTag = value;
            return;
        }
      
        // Push down lazy updates before continuing
        pushDown(node);
      
        int mid = (currentLeft + currentRight) >> 1;
      
        // Recursively update left subtree if needed
        if (targetLeft <= mid) {
            modify(targetLeft, targetRight, value, currentLeft, mid, node.left);
        }
      
        // Recursively update right subtree if needed
        if (targetRight > mid) {
            modify(targetLeft, targetRight, value, mid + 1, currentRight, node.right);
        }
      
        // Update current node based on children
        pushUp(node);
    }

    /**
     * Public method to query if a range is fully tracked
     * @param left Left boundary of the query range
     * @param right Right boundary of the query range
     * @return true if the entire range is tracked, false otherwise
     */
    public boolean query(int left, int right) {
        return query(left, right, MIN_RANGE, MAX_RANGE, root);
    }

    /**
     * Private recursive method to query a range in the segment tree
     * @param targetLeft Left boundary of target range
     * @param targetRight Right boundary of target range
     * @param currentLeft Current node's left boundary
     * @param currentRight Current node's right boundary
     * @param node Current node being processed
     * @return true if the queried range is fully tracked
     */
    private boolean query(int targetLeft, int targetRight, 
                         int currentLeft, int currentRight, Node node) {
        // If current range is completely within target range
        if (currentLeft >= targetLeft && currentRight <= targetRight) {
            return node.isTracked;
        }
      
        // Push down lazy updates before querying
        pushDown(node);
      
        int mid = (currentLeft + currentRight) >> 1;
        boolean result = true;
      
        // Query left subtree if needed
        if (targetLeft <= mid) {
            result = result && query(targetLeft, targetRight, currentLeft, mid, node.left);
        }
      
        // Query right subtree if needed
        if (targetRight > mid) {
            result = result && query(targetLeft, targetRight, mid + 1, currentRight, node.right);
        }
      
        return result;
    }

    /**
     * Update parent node based on children nodes
     * @param node The node to update
     */
    private void pushUp(Node node) {
        node.isTracked = node.left != null && node.left.isTracked && 
                        node.right != null && node.right.isTracked;
    }

    /**
     * Push down lazy updates to children nodes
     * Creates children nodes if they don't exist
     * @param node The node whose lazy updates need to be pushed down
     */
    private void pushDown(Node node) {
        // Create children nodes if they don't exist
        if (node.left == null) {
            node.left = new Node();
        }
        if (node.right == null) {
            node.right = new Node();
        }
      
        // Apply lazy updates to children
        if (node.lazyTag != 0) {
            node.left.lazyTag = node.lazyTag;
            node.right.lazyTag = node.lazyTag;
            node.left.isTracked = (node.lazyTag == 1);
            node.right.isTracked = (node.lazyTag == 1);
            node.lazyTag = 0; // Clear the lazy tag
        }
    }
}

/**
 * RangeModule class to manage ranges
 * Supports adding, querying, and removing ranges
 */
class RangeModule {
    private SegmentTree tree = new SegmentTree();

    public RangeModule() {
    }

    /**
     * Add a range [left, right) to be tracked
     * @param left Inclusive left boundary
     * @param right Exclusive right boundary
     */
    public void addRange(int left, int right) {
        // Convert to inclusive range [left, right-1]
        tree.modify(left, right - 1, 1);
    }

    /**
     * Query if range [left, right) is fully tracked
     * @param left Inclusive left boundary
     * @param right Exclusive right boundary
     * @return true if the entire range is tracked, false otherwise
     */
    public boolean queryRange(int left, int right) {
        // Convert to inclusive range [left, right-1]
        return tree.query(left, right - 1);
    }

    /**
     * Remove a range [left, right) from tracking
     * @param left Inclusive left boundary
     * @param right Exclusive right boundary
     */
    public void removeRange(int left, int right) {
        // Convert to inclusive range [left, right-1]
        tree.modify(left, right - 1, -1);
    }
}

/**
 * Your RangeModule object will be instantiated and called as such:
 * RangeModule obj = new RangeModule();
 * obj.addRange(left,right);
 * boolean param_2 = obj.queryRange(left,right);
 * obj.removeRange(left,right);
 */
