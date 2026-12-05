
import java.util.*;

class Solution {
    public int widthOfBinaryTree(TreeNode root) {
        if (root == null) {
            return 0;
        }

        Queue<Pair<TreeNode, Long>> queue = new LinkedList<>();
        queue.offer(new Pair<>(root, 1L));

        int answer = 0;

        while (!queue.isEmpty()) {
            int count = queue.size();

            long firstIndex = queue.peek().getValue();
            long lastIndex = 0;

            for (int i = 0; i < count; i++) {
                Pair<TreeNode, Long> current = queue.poll();

                TreeNode node = current.getKey();
                long index = current.getValue();

                lastIndex = index;

                if (node.left != null) {
                    queue.offer(new Pair<>(node.left, 2 * index - 1));
                }

                if (node.right != null) {
                    queue.offer(new Pair<>(node.right, 2 * index));
                }
            }

            answer = Math.max(answer, (int)(lastIndex - firstIndex + 1));
        }

        return answer;
    }
}
