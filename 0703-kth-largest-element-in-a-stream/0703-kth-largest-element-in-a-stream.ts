class KthLargest {
    private k: number;
    private minHeap: MinPriorityQueue<number>;

    constructor(k: number, nums: number[]) {
        this.k = k;
        this.minHeap = new MinPriorityQueue<number>();

        for (const num of nums) {
            this.add(num);
        }
    }

    add(val: number): number {
        this.minHeap.enqueue(val);

        if (this.minHeap.size() > this.k) {
            this.minHeap.dequeue();
        }

        return this.minHeap.front();
    }
}