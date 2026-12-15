
function findRedundantDirectedConnection(edges: number[][]): number[] {
    const n = edges.length;

    // Count in-degree for each node
    const inDegree: number[] = Array(n).fill(0);

    for (const [_, child] of edges) {
        inDegree[child - 1]++;
    }

    // Find edges pointing to nodes with in-degree of 2
    const duplicateParentEdges: number[] = [];

    for (let i = 0; i < n; i++) {
        if (inDegree[edges[i][1] - 1] === 2) {
            duplicateParentEdges.push(i);
        }
    }

    // Initialize parent array for Union-Find
    const parent: number[] = Array.from(
        { length: n },
        (_, index) => index
    );

    // Find operation with path compression
    const find = (x: number): number => {
        if (parent[x] !== x) {
            parent[x] = find(parent[x]);
        }

        return parent[x];
    };

    // Case 1: Node has two parents
    if (duplicateParentEdges.length > 0) {
        for (let i = 0; i < n; i++) {
            if (i === duplicateParentEdges[1]) {
                continue;
            }

            const parentU = find(edges[i][0] - 1);
            const parentV = find(edges[i][1] - 1);

            if (parentU === parentV) {
                return edges[duplicateParentEdges[0]];
            }

            parent[parentU] = parentV;
        }

        return edges[duplicateParentEdges[1]];
    }

    // Case 2: No node has two parents, find the edge creating a cycle
    for (let i = 0; i < n; i++) {
        const parentU = find(edges[i][0] - 1);
        const parentV = find(edges[i][1] - 1);

        if (parentU === parentV) {
            return edges[i];
        }

        parent[parentU] = parentV;
    }

    return [];
}
