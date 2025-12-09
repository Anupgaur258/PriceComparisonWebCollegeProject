import { useState, useEffect } from 'react';
import { useRouter } from 'next/router';
import { motion, AnimatePresence } from 'framer-motion';
import { FiFilter, FiArrowUp, FiArrowDown, FiAlertCircle } from 'react-icons/fi';
import ProductGrid from '@/components/Compare/ProductGrid';
import SortingControls from '@/components/Compare/SortingControls';
import BestPriceCard from '@/components/Compare/BestPriceCard';
import SkeletonCard from '@/components/Compare/SkeletonCard';
import { compareProducts } from '@/utils/api';
import toast from 'react-hot-toast';

export default function ComparePage() {
  const router = useRouter();
  const { product, type } = router.query;

  const [products, setProducts] = useState({});
  const [isLoading, setIsLoading] = useState(false);
  const [sortBy, setSortBy] = useState('price');
  const [sortOrder, setSortOrder] = useState('asc');
  const [error, setError] = useState(null);

  useEffect(() => {
    if (product) {
      fetchComparison();
    }
  }, [product, type]);

  const fetchComparison = async () => {
    setIsLoading(true);
    setError(null);

    try {
      const data = await compareProducts(product, type);
      setProducts(data.results);
      toast.success(`Found prices from ${Object.keys(data.results).length} stores`);
    } catch (err) {
      setError(err.message);
      toast.error('Failed to compare prices. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleSort = (criteria) => {
    if (sortBy === criteria) {
      setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc');
    } else {
      setSortBy(criteria);
      setSortOrder('asc');
    }
  };

  const sortedProducts = Object.entries(products).sort(([, a], [, b]) => {
    if (!a || !b) return 0;

    let comparison = 0;
    switch (sortBy) {
      case 'price':
        comparison = a.price - b.price;
        break;
      case 'rating':
        comparison = b.rating - a.rating;
        break;
      case 'site':
        comparison = a.site.localeCompare(b.site);
        break;
    }

    return sortOrder === 'asc' ? comparison : -comparison;
  });

  if (error) {
    return (
      <div className="min-h-screen pt-32">
        <div className="container mx-auto px-4">
          <div className="max-w-2xl mx-auto text-center">
            <FiAlertCircle className="text-6xl text-red-500 mx-auto mb-6" />
            <h2 className="text-3xl font-bold mb-4">Comparison Failed</h2>
            <p className="text-gray-600 dark:text-gray-400 mb-8">{error}</p>
            <button
              onClick={() => router.push('/')}
              className="btn-primary"
            >
              Back to Home
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen pt-20 pb-20">
      <div className="container mx-auto px-4">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-10"
        >
          <h1 className="text-4xl font-bold mb-2">
            Comparing: <span className="gradient-text">{product}</span>
          </h1>
          <p className="text-gray-600 dark:text-gray-400">
            Found {Object.keys(products).length} stores with prices
          </p>
        </motion.div>

        {/* Best Price Highlight */}
        <AnimatePresence>
          {!isLoading && Object.keys(products).length > 0 && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
            >
              <BestPriceCard products={products} />
            </motion.div>
          )}
        </AnimatePresence>

        {/* Sorting Controls */}
        <SortingControls
          sortBy={sortBy}
          sortOrder={sortOrder}
          onSort={handleSort}
          productCount={Object.keys(products).length}
        />

        {/* Results Grid */}
        <div className="mt-10">
          {isLoading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[1, 2, 3, 4, 5, 6].map((i) => (
                <SkeletonCard key={i} />
              ))}
            </div>
          ) : Object.keys(products).length > 0 ? (
            <ProductGrid products={sortedProducts} />
          ) : product ? (
            <div className="text-center py-20">
              <FiAlertCircle className="text-6xl text-yellow-500 mx-auto mb-6" />
              <h3 className="text-2xl font-bold mb-2">No Prices Found</h3>
              <p className="text-gray-600 dark:text-gray-400">
                We couldn't find prices for "{product}". Try a different search term.
              </p>
            </div>
          ) : (
            <div className="text-center py-20">
              <h3 className="text-2xl font-bold mb-2">Search for Products</h3>
              <p className="text-gray-600 dark:text-gray-400 mb-6">
                Enter a product name or URL in the search bar above to compare prices.
              </p>
              <button
                onClick={() => router.push('/')}
                className="btn-primary"
              >
                Back to Home
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}