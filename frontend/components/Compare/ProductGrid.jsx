import PriceCard from './PriceCard';

export default function ProductGrid({ products }) {
  if (products.length === 0) {
    return (
      <div className="text-center py-12">
        <p className="text-gray-500 dark:text-gray-400">No products to display</p>
      </div>
    );
  }

  // Find best price
  const validProducts = products.filter(([, product]) => product && product.price);
  const bestPrice = validProducts.length > 0
    ? Math.min(...validProducts.map(([, product]) => product.price))
    : null;

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {products.map(([site, product]) => {
        if (!product) return null;

        return (
          <PriceCard
            key={site}
            product={product}
            isBestPrice={product.price === bestPrice}
          />
        );
      })}
    </div>
  );
}