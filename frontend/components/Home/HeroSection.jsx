import { motion } from 'framer-motion';
import { FiTrendingUp, FiShoppingBag, FiDollarSign } from 'react-icons/fi';

export default function HeroSection() {
  return (
    <section className="relative pt-20 pb-32 overflow-hidden">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary-500/10 via-transparent to-secondary-500/10" />

      {/* Floating elements */}
      <motion.div
        animate={{ y: [0, -20, 0] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-20 left-10 w-72 h-72 bg-primary-500/10 rounded-full blur-3xl"
      />
      <motion.div
        animate={{ y: [0, 20, 0] }}
        transition={{ duration: 7, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
        className="absolute bottom-20 right-10 w-96 h-96 bg-secondary-500/10 rounded-full blur-3xl"
      />

      <div className="container mx-auto px-4 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-4xl mx-auto"
        >
          <h1 className="text-5xl md:text-7xl font-bold mb-6">
            <span className="gradient-text">Compare Prices</span>
            <br />
            <span className="text-gray-800 dark:text-white">Save Money Instantly</span>
          </h1>

          <p className="text-xl text-gray-600 dark:text-gray-300 mb-10 max-w-2xl mx-auto">
            Find the best deals across Amazon, Flipkart, Meesho and more.
            Compare prices in real-time and make smarter shopping decisions.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-16">
            <div className="flex items-center gap-2 px-4 py-2 bg-green-500/10 rounded-full">
              <FiTrendingUp className="text-green-500" />
              <span className="text-green-600 dark:text-green-400 font-medium">Live Price Tracking</span>
            </div>
            <div className="flex items-center gap-2 px-4 py-2 bg-blue-500/10 rounded-full">
              <FiShoppingBag className="text-blue-500" />
              <span className="text-blue-600 dark:text-blue-400 font-medium">1000+ Stores</span>
            </div>
            <div className="flex items-center gap-2 px-4 py-2 bg-purple-500/10 rounded-full">
              <FiDollarSign className="text-purple-500" />
              <span className="text-purple-600 dark:text-purple-400 font-medium">Best Price Guarantee</span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}