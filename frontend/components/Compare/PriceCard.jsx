import { motion } from 'framer-motion';
import { FiStar, FiShoppingCart, FiExternalLink, FiCheck } from 'react-icons/fi';
import { getSiteConfig } from '@/utils/constants';

export default function PriceCard({ product, isBestPrice = false }) {
  if (!product) return null;

  const siteConfig = getSiteConfig(product.site);

  const formatPrice = (price) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      minimumFractionDigits: 0,
    }).format(price);
  };

  const handleBuyNow = () => {
    window.open(product.url, '_blank', 'noopener,noreferrer');
  };

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      whileHover={{ y: -5, transition: { duration: 0.2 } }}
      className={`relative rounded-2xl overflow-hidden ${isBestPrice ? 'ring-4 ring-green-500/50' : ''}`}
    >
      {/* Best Price Badge */}
      {isBestPrice && (
        <div className="absolute top-4 left-4 z-10">
          <div className="flex items-center gap-1 px-3 py-1 bg-gradient-to-r from-green-500 to-emerald-500 text-white text-sm font-bold rounded-full">
            <FiCheck className="text-xs" />
            BEST PRICE
          </div>
        </div>
      )}

      {/* Site Header */}
      <div
        className="h-3"
        style={{ background: siteConfig.gradient }}
      />

      <div className={`p-6 ${isBestPrice ? 'bg-gradient-to-b from-green-50/20 to-transparent dark:from-emerald-900/10' : 'glass-card'}`}>
        {/* Product Image */}
        <div className="relative mb-6">
          <div className="aspect-square rounded-xl overflow-hidden bg-white/5">
            <img
              src={product.image || '/placeholder.jpg'}
              alt={product.title}
              className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
              onError={(e) => {
                e.target.src = `https://via.placeholder.com/300x300/${siteConfig.color.replace('#', '')}/FFFFFF?text=${product.site}`;
              }}
            />
          </div>

          {/* Site Logo */}
          <div className="absolute -bottom-3 right-4">
            <div
              className="w-12 h-12 rounded-full flex items-center justify-center text-white shadow-lg"
              style={{ background: siteConfig.gradient }}
            >
              {siteConfig.icon}
            </div>
          </div>
        </div>

        {/* Product Info */}
        <div className="mb-4">
          <h3 className="font-bold text-lg mb-2 line-clamp-2 h-14">
            {product.title}
          </h3>

          <div className="flex items-center gap-2 mb-3">
            <div className="flex items-center gap-1 px-2 py-1 bg-yellow-500/10 rounded">
              <FiStar className="text-yellow-500" />
              <span className="font-semibold text-yellow-600 dark:text-yellow-400">
                {product.rating || 'N/A'}
              </span>
            </div>
            <span className="text-sm text-gray-500 dark:text-gray-400">
              {product.site.charAt(0).toUpperCase() + product.site.slice(1)}
            </span>
          </div>

          {/* Price */}
          <div className="mb-4">
            <div className="text-3xl font-bold gradient-text">
              {formatPrice(product.price)}
            </div>
            {product.originalPrice && (
              <div className="text-sm text-gray-500 line-through">
                {formatPrice(product.originalPrice)}
              </div>
            )}
          </div>

          {/* Stock Status */}
          <div className="flex items-center gap-2 mb-6">
            <div className={`w-2 h-2 rounded-full ${product.inStock ? 'bg-green-500' : 'bg-red-500'}`} />
            <span className={`text-sm ${product.inStock ? 'text-green-600' : 'text-red-600'}`}>
              {product.inStock ? 'In Stock' : 'Out of Stock'}
            </span>
          </div>
        </div>

        {/* Actions */}
        <div className="flex gap-3">
          <button
            onClick={handleBuyNow}
            className="flex-1 btn-primary flex items-center justify-center gap-2 py-3"
          >
            <FiShoppingCart />
            Buy Now
          </button>

          <button
            onClick={() => window.open(product.url, '_blank')}
            className="px-4 py-3 bg-white/10 hover:bg-white/20 border border-white/20 rounded-lg transition-colors"
            title="View Product"
          >
            <FiExternalLink />
          </button>
        </div>

        {/* Additional Info */}
        {product.delivery && (
          <div className="mt-4 pt-4 border-t border-white/10 text-sm text-gray-500">
            <div className="flex justify-between">
              <span>Delivery</span>
              <span className="text-green-500">{product.delivery}</span>
            </div>
          </div>
        )}
      </div>
    </motion.div>
  );
}