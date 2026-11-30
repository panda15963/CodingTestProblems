class Cashier {
    constructor(n, discount, products, prices) {
        this.customerCount = 0;
        this.nthCustomer = n;
        this.discountPercent = discount;
        this.productPriceMap = new Map();

        for (let i = 0; i < products.length; i++) {
            this.productPriceMap.set(products[i], prices[i]);
        }
    }

    getBill(product, amount) {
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