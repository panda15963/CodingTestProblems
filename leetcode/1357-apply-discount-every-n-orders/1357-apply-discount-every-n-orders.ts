class Cashier {
    private customerCount: number = 0;
    private nthCustomer: number;
    private discountPercent: number;
    private productPriceMap: Map<number, number> = new Map();

    constructor(n: number, discount: number, products: number[], prices: number[]) {
        this.nthCustomer = n;
        this.discountPercent = discount;

        for (let i = 0; i < products.length; i++) {
            this.productPriceMap.set(products[i], prices[i]);
        }
    }

    getBill(product: number[], amount: number[]): number {
        this.customerCount++;

        const currentDiscount =
            this.customerCount % this.nthCustomer === 0
                ? this.discountPercent
                : 0;

        let totalBill = 0;

        for (let i = 0; i < product.length; i++) {
            const productPrice = this.productPriceMap.get(product[i]) ?? 0;
            const productCost = productPrice * amount[i];

            totalBill += productCost - (currentDiscount * productCost) / 100;
        }

        return totalBill;
    }
}