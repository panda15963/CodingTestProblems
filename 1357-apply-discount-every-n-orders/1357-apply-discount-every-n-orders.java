class Cashier {
    // Counter to track the number of customers
    private int customerCount;
    // Every nth customer gets a discount
    private int n;
    // Discount percentage to apply
    private int discountPercentage;
    // Map to store product ID to price mapping
    private Map<Integer, Integer> productPriceMap = new HashMap<>();

    /**
     * Constructor to initialize the cashier system
     * @param n - Every nth customer receives a discount
     * @param discount - The discount percentage to apply
     * @param products - Array of product IDs
     * @param prices - Array of corresponding product prices
     */
    public Cashier(int n, int discount, int[] products, int[] prices) {
        this.n = n;
        this.discountPercentage = discount;
      
        // Build the product-price mapping
        for (int i = 0; i < products.length; i++) {
            productPriceMap.put(products[i], prices[i]);
        }
    }

    /**
     * Calculate the bill for a customer's purchase
     * @param product - Array of product IDs being purchased
     * @param amount - Array of quantities for each product
     * @return The total bill amount after applying discount if applicable
     */
    public double getBill(int[] product, int[] amount) {
        // Increment customer count and check if this customer gets a discount
        customerCount++;
        int applicableDiscount = (customerCount % n == 0) ? discountPercentage : 0;
      
        double totalBill = 0.0;
      
        // Calculate the total cost for each product
        for (int i = 0; i < product.length; i++) {
            int productId = product[i];
            int quantity = amount[i];
          
            // Calculate subtotal for this product
            int subtotal = productPriceMap.get(productId) * quantity;
          
            // Apply discount if applicable and add to total bill
            totalBill += subtotal - (applicableDiscount * subtotal) / 100.0;
        }
      
        return totalBill;
    }
}

/**
 * Your Cashier object will be instantiated and called as such:
 * Cashier obj = new Cashier(n, discount, products, prices);
 * double param_1 = obj.getBill(product,amount);
 */
