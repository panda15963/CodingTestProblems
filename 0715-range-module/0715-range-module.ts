
interface SegmentNode {
    leftChild: SegmentNode | null;
    rightChild: SegmentNode | null;
    lazyTag: number;
    isCovered: boolean;
}

function createNode(): SegmentNode {
    return {
        leftChild: null,
        rightChild: null,
        lazyTag: 0,
        isCovered: false
    };
}

class RangeModule {
    private root: SegmentNode;

    constructor() {
        this.root = createNode();
    }

    private pushUp(node: SegmentNode): void {
        node.isCovered = !!(
            node.leftChild &&
            node.leftChild.isCovered &&
            node.rightChild &&
            node.rightChild.isCovered
        );
    }

    private pushDown(node: SegmentNode): void {
        if (node.leftChild === null) {
            node.leftChild = createNode();
        }

        if (node.rightChild === null) {
            node.rightChild = createNode();
        }

        if (node.lazyTag !== 0) {
            node.leftChild.lazyTag = node.lazyTag;
            node.rightChild.lazyTag = node.lazyTag;

            node.leftChild.isCovered = node.lazyTag === 1;
            node.rightChild.isCovered = node.lazyTag === 1;

            node.lazyTag = 0;
        }
    }

    private modifyRange(
        targetLeft: number,
        targetRight: number,
        value: number,
        currentLeft: number = 1,
        currentRight: number = 1e9,
        node: SegmentNode = this.root
    ): void {
        if (
            targetLeft <= currentLeft &&
            currentRight <= targetRight
        ) {
            node.isCovered = value === 1;
            node.lazyTag = value;
            return;
        }

        this.pushDown(node);

        const mid = Math.floor(
            (currentLeft + currentRight) / 2
        );

        if (targetLeft <= mid) {
            this.modifyRange(
                targetLeft,
                targetRight,
                value,
                currentLeft,
                mid,
                node.leftChild!
            );
        }

        if (targetRight > mid) {
            this.modifyRange(
                targetLeft,
                targetRight,
                value,
                mid + 1,
                currentRight,
                node.rightChild!
            );
        }

        this.pushUp(node);
    }

    private queryRangeInternal(
        targetLeft: number,
        targetRight: number,
        currentLeft: number = 1,
        currentRight: number = 1e9,
        node: SegmentNode = this.root
    ): boolean {
        if (
            targetLeft <= currentLeft &&
            currentRight <= targetRight
        ) {
            return node.isCovered;
        }

        this.pushDown(node);

        const mid = Math.floor(
            (currentLeft + currentRight) / 2
        );

        let result = true;

        if (targetLeft <= mid) {
            result = result && this.queryRangeInternal(
                targetLeft,
                targetRight,
                currentLeft,
                mid,
                node.leftChild!
            );
        }

        if (targetRight > mid) {
            result = result && this.queryRangeInternal(
                targetLeft,
                targetRight,
                mid + 1,
                currentRight,
                node.rightChild!
            );
        }

        return result;
    }

    addRange(left: number, right: number): void {
        if (left >= right) return;

        this.modifyRange(left, right - 1, 1);
    }

    queryRange(left: number, right: number): boolean {
        if (left >= right) return true;

        return this.queryRangeInternal(left, right - 1);
    }

    removeRange(left: number, right: number): void {
        if (left >= right) return;

        this.modifyRange(left, right - 1, -1);
    }
}
