import { FiAward, FiTrendingDown, FiClock } from 'react-icons/fi';
import { motion } from 'framer-motion';
import { getSiteConfig } from '@/utils/constants';

export default function BestPriceCard({ products }) {
  if (!products || Object.keys(products).length === 0) return null;

  // Find best price
  const entries = Object.entries(products).filter(([, p]) => p && p.price);
  if (entries.length === 0) return null;

  const [bestSite, bestProduct] = entries.reduce((best, [site, product]) => {
    return (!best[1] || product.price < best[1].price) ? [site, product] : best;
  }, [null, null]);

  const siteConfig = getSiteConfig(bestSite);

  // Calculate savings compared to average
  const prices = entries.map(([, p]) => p.price).filter(p => p);
  const averagePrice = prices.reduce((a, b) => a + b, 0) / prices.length;
  const savings = averagePrice - bestProduct.price;
  const savingsPercent = ((savings / averagePrice) * 100).toFixed(1);

  const formatPrice = (price) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      minimumFractionDigits: 0,
    }).format(price);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="glass-card rounded-2xl p-6 mb-8 border-2 border-green-500/20"
    >
      <div className="flex flex-col lg:flex-row items-center justify-between gap-6">
        {/* Left: Best Price Info */}
        <div className="flex-1">
          <div className="flex items-center gap-3 mb-4">
            <div className="p-3 rounded-full bg-gradient-to-r from-green-500 to-emerald-500">
              <FiAward className="text-2xl text-white" />
            </div>
            <div>
              <h3 className="text-xl font-bold">Best Price Found!</h3>
              <p className="text-gray-600 dark:text-gray-400">
                You save {formatPrice(savings)} ({savingsPercent}%) compared to average
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="p-4 rounded-xl bg-white/5">
              <div className="flex items-center gap-2 mb-2">
                <FiTrendingDown className="text-green-500" />
                <span className="font-semibold">Best Price</span>
              </div>
              <div className="text-2xl font-bold gradient-text">
                {formatPrice(bestProduct.price)}
              </div>
            </div>

            <div className="p-4 rounded-xl bg-white/5">
              <div className="flex items-center gap-2 mb-2">
                <div
                  className="w-6 h-6 rounded-full flex items-center justify-center text-white text-xs"
                  style={{ background: siteConfig.gradient }}
                >
                  {siteConfig.icon}
                </div>
                <span className="font-semibold">Store</span>
              </div>
              <div className="text-xl font-bold">
                {bestSite.charAt(0).toUpperCase() + bestSite.slice(1)}
              </div>
            </div>

            <div className="p-4 rounded-xl bg-white/5">
              <div className="flex items-center gap-2 mb-2">
                <FiClock className="text-blue-500" />
                <span className="font-semibold">Last Updated</span>
              </div>
              <div className="text-lg">
                Just now
              </div>
            </div>
          </div>
        </div>

        {/* Right: CTA */}
        <div className="lg:w-1/3">
          <div className="p-6 rounded-xl bg-gradient-to-br from-green-500/10 to-emerald-500/10 border border-green-500/20">
            <h4 className="font-bold mb-3">Get This Deal Now!</h4>
            <button
              onClick={() => window.open(bestProduct.url, '_blank')}
              className="w-full btn-primary flex items-center justify-center gap-2 py-3"
            >
              Buy on {bestSite.charAt(0).toUpperCase() + bestSite.slice(1)}
            </button>
            <p className="text-xs text-gray-500 dark:text-gray-400 mt-3 text-center">
              Price guaranteed for next 24 hours
            </p>
          </div>
        </div>
      </div>
    </motion.div>
  );
}