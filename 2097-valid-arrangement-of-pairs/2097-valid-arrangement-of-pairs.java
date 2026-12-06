class Solution {
    public int[][] validArrangement(int[][] pairs) {
        // 그래프 및 진출 차수(out-degree)를 저장
        Map<Integer, Queue<Integer>> graph = new HashMap<>();
        Map<Integer, Integer> inDegree = new HashMap<>();
        Map<Integer, Integer> outDegree = new HashMap<>();

        // 그래프 초기화 및 in-degree, out-degree 계산
        for (int[] pair : pairs) {
            int start = pair[0], end = pair[1];
            graph.putIfAbsent(start, new LinkedList<>());
            graph.get(start).offer(end);
            outDegree.put(start, outDegree.getOrDefault(start, 0) + 1);
            inDegree.put(end, inDegree.getOrDefault(end, 0) + 1);
        }

        // Eulerian Path 시작점을 찾기
        int startNode = pairs[0][0]; // 기본값은 첫 번째 쌍의 시작 노드
        for (int node : graph.keySet()) {
            int out = outDegree.getOrDefault(node, 0);
            int in = inDegree.getOrDefault(node, 0);
            if (out - in == 1) {
                startNode = node; // 시작 노드는 out-degree가 in-degree보다 1 큰 노드
                break;
            }
        }

        // Hierholzer's Algorithm으로 Eulerian Path 생성
        List<int[]> result = new ArrayList<>();
        Deque<Integer> stack = new ArrayDeque<>();
        stack.push(startNode);

        while (!stack.isEmpty()) {
            int node = stack.peek();
            if (graph.containsKey(node) && !graph.get(node).isEmpty()) {
                stack.push(graph.get(node).poll());
            } else {
                stack.pop();
                if (!stack.isEmpty()) {
                    result.add(new int[]{stack.peek(), node});
                }
            }
        }

        // 결과를 뒤집어서 반환 (경로를 거꾸로 탐색했으므로 뒤집어야 함)
        Collections.reverse(result);
        return result.toArray(new int[0][0]);
    }
}