
function validArrangement(pairs: number[][]): number[][] {
    // Graph and degree maps
    const graph = new Map<number, number[]>();
    const inDegree = new Map<number, number>();
    const outDegree = new Map<number, number>();

    // Initialize graph and calculate degrees
    for (const [start, end] of pairs) {
        if (!graph.has(start)) {
            graph.set(start, []);
        }

        graph.get(start)!.push(end);

        outDegree.set(
            start,
            (outDegree.get(start) ?? 0) + 1
        );

        inDegree.set(
            end,
            (inDegree.get(end) ?? 0) + 1
        );
    }

    // Find the starting node
    let startNode = pairs[0][0];

    for (const node of graph.keys()) {
        const out = outDegree.get(node) ?? 0;
        const incoming = inDegree.get(node) ?? 0;

        if (out - incoming === 1) {
            startNode = node;
            break;
        }
    }

    // Hierholzer's Algorithm
    const result: number[][] = [];
    const stack: number[] = [startNode];

    while (stack.length > 0) {
        const node = stack[stack.length - 1];
        const neighbors = graph.get(node);

        if (neighbors && neighbors.length > 0) {
            stack.push(neighbors.pop()!);
        } else {
            stack.pop();

            if (stack.length > 0) {
                result.push([
                    stack[stack.length - 1],
                    node
                ]);
            }
        }
    }

    // Reverse the result
    result.reverse();

    return result;
}
