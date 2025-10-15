const inventory = [
  { product: 'laptop', price: 999, inStock: true },
  { product: 'phone', price: 599, inStock: false },
  { product: 'tablet', price: 399, inStock: true },
  { product: 'watch', price: 199, inStock: true },
];

// 1. Filter products that are in stock
// const inStockProducts
// console.log("In stock products:", inStockProducts);

const inStockProducts = inventory.filter(
  (inventory) => inventory.inStock === true
);
console.log('In stock products:', inStockProducts);

// 2. Find the most expensive product
// const mostExpensive
// console.log("Most expensive product:", mostExpensive);

const mostExpensive = inventory.sort((a, b) => b.price - a.price)[0];
console.log('Most expensive product:', mostExpensive);

// 3. Check if any product costs more than $500
// const hasExpensiveProduct
// console.log("Has product > $500:", hasExpensiveProduct); // true

const hasExpensiveProduct = inventory.some(
  (inventory) => inventory.price > 500
);
console.log('Has product > $500:', hasExpensiveProduct);

// 4. Get total value of all in-stock products
// console.log("Total in-stock value:", totalInStockValue); // 1597
const totalInStockValue = inStockProducts.reduce(
  (n, { price }) => n + price,
  0
);
console.log('Total in-stock value:', totalInStockValue);

// 5. Sort products by price (ascending)
// console.log("Sorted by price:", sortedByPrice);

const sortedByPrice = inventory.sort((a, b) => b.price - a.price);
console.log('Sorted by price:', sortedByPrice);
