/**
 * Node class representing a node in the segment tree
 * Each node maintains information about a range [l, r]
 */
class Node {
    Node left;      // Left child node
    Node right;     // Right child node
    int l;          // Left boundary of the range
    int r;          // Right boundary of the range
    int mid;        // Midpoint of the range
    int v;          // Maximum value in this range
    int add;        // Lazy propagation value
  
    public Node(int l, int r) {
        this.l = l;
        this.r = r;
        this.mid = (l + r) >> 1;  // Equivalent to (l + r) / 2
    }
}

/**
 * Segment Tree implementation with lazy propagation
 * Supports range updates and range maximum queries
 */
class SegmentTree {
    private Node root = new Node(1, (int) 1e9);  // Root node covering range [1, 10^9]
  
    public SegmentTree() {
    }
  
    /**
     * Public method to modify a range [l, r] with value v
     */
    public void modify(int l, int r, int v) {
        modify(l, r, v, root);
    }
  
    /**
     * Private recursive method to modify a range [l, r] with value v
     * @param l Left boundary of the range to modify
     * @param r Right boundary of the range to modify
     * @param v Value to set in the range
     * @param node Current node being processed
     */
    public void modify(int l, int r, int v, Node node) {
        // Base case: invalid range
        if (l > r) {
            return;
        }
      
        // If current node's range is completely within [l, r]
        if (node.l >= l && node.r <= r) {
            node.v = v;     // Update node value
            node.add = v;   // Mark for lazy propagation
            return;
        }
      
        // Push down lazy updates to children
        pushdown(node);
      
        // Recursively update left subtree if needed
        if (l <= node.mid) {
            modify(l, r, v, node.left);
        }
      
        // Recursively update right subtree if needed
        if (r > node.mid) {
            modify(l, r, v, node.right);
        }
      
        // Update current node's value based on children
        pushup(node);
    }
  
    /**
     * Public method to query maximum value in range [l, r]
     */
    public int query(int l, int r) {
        return query(l, r, root);
    }
  
    /**
     * Private recursive method to query maximum value in range [l, r]
     * @param l Left boundary of the query range
     * @param r Right boundary of the query range
     * @param node Current node being processed
     * @return Maximum value in the range [l, r]
     */
    public int query(int l, int r, Node node) {
        // Base case: invalid range
        if (l > r) {
            return 0;
        }
      
        // If current node's range is completely within [l, r]
        if (node.l >= l && node.r <= r) {
            return node.v;
        }
      
        // Push down lazy updates to children
        pushdown(node);
      
        int maxValue = 0;
      
        // Query left subtree if needed
        if (l <= node.mid) {
            maxValue = Math.max(maxValue, query(l, r, node.left));
        }
      
        // Query right subtree if needed
        if (r > node.mid) {
            maxValue = Math.max(maxValue, query(l, r, node.right));
        }
      
        return maxValue;
    }
  
    /**
     * Push up operation: Update parent node value based on children
     * @param node Node to update
     */
    public void pushup(Node node) {
        node.v = Math.max(node.left.v, node.right.v);
    }
  
    /**
     * Push down operation: Propagate lazy updates to children
     * Creates children nodes if they don't exist (dynamic segment tree)
     * @param node Node whose updates need to be pushed down
     */
    public void pushdown(Node node) {
        // Create left child if it doesn't exist
        if (node.left == null) {
            node.left = new Node(node.l, node.mid);
        }
      
        // Create right child if it doesn't exist
        if (node.right == null) {
            node.right = new Node(node.mid + 1, node.r);
        }
      
        // Propagate lazy update to children if exists
        if (node.add != 0) {
            Node leftChild = node.left;
            Node rightChild = node.right;
          
            // Apply lazy update to children
            leftChild.add = node.add;
            rightChild.add = node.add;
            leftChild.v = node.add;
            rightChild.v = node.add;
          
            // Clear lazy update from current node
            node.add = 0;
        }
    }
}

/**
 * Solution class for the Falling Squares problem
 */
class Solution {
    /**
     * Simulates falling squares and returns the maximum height after each drop
     * @param positions Array where positions[i] = [left_i, sideLength_i]
     * @return List of maximum heights after each square falls
     */
    public List<Integer> fallingSquares(int[][] positions) {
        List<Integer> ans = new ArrayList<>();
        SegmentTree tree = new SegmentTree();
        int maxHeight = 0;
      
        // Process each falling square
        for (int[] position : positions) {
            int left = position[0];
            int sideLength = position[1];
            int right = left + sideLength - 1;
          
            // Find current maximum height in the range where square will land
            int currentMaxHeight = tree.query(left, right);
          
            // Calculate new height after square lands
            int newHeight = currentMaxHeight + sideLength;
          
            // Update overall maximum height
            maxHeight = Math.max(maxHeight, newHeight);
            ans.add(maxHeight);
          
            // Update the range with new height
            tree.modify(left, right, newHeight);
        }
      
        return ans;
    }
}
