import { FiGlobe, FiShoppingBag, FiPackage, FiShield, FiZap, FiTrendingUp } from 'react-icons/fi';
import { motion } from 'framer-motion';

const features = [
  {
    title: 'Real-time Prices',
    description: 'Live prices updated every hour from all major stores.',
    icon: FiZap,
    color: 'from-blue-500 to-cyan-500',
    delay: 0.1
  },
  {
    title: 'Price History',
    description: 'Track price trends over time for best buying decisions.',
    icon: FiTrendingUp,
    color: 'from-purple-500 to-pink-500',
    delay: 0.2
  },
  {
    title: 'Multi-store Search',
    description: 'Compare across Amazon, Flipkart, Meesho and more.',
    icon: FiGlobe,
    color: 'from-green-500 to-emerald-500',
    delay: 0.3
  },
  {
    title: 'Price Drop Alerts',
    description: 'Get notified when prices drop on your favorite products.',
    icon: FiShoppingBag,
    color: 'from-orange-500 to-red-500',
    delay: 0.4
  },
  {
    title: 'Secure & Private',
    description: 'We never store your personal data or search history.',
    icon: FiShield,
    color: 'from-indigo-500 to-purple-500',
    delay: 0.5
  },
  {
    title: 'Easy to Use',
    description: 'Simple interface that works on all devices.',
    icon: FiPackage,
    color: 'from-yellow-500 to-orange-500',
    delay: 0.6
  },
];

export default function FeatureGrid() {
  return (
    <section className="py-20">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <h2 className="text-4xl font-bold mb-6">
            Why Choose <span className="gradient-text">PriceCompare</span>?
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-300">
            Everything you need to shop smarter and save money
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: feature.delay }}
              whileHover={{ y: -5 }}
              className="glass-card p-6 rounded-2xl group cursor-pointer"
            >
              <div className={`w-14 h-14 rounded-xl bg-gradient-to-r ${feature.color} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform`}>
                <feature.icon className="text-2xl text-white" />
              </div>
              <h3 className="text-xl font-bold mb-3">{feature.title}</h3>
              <p className="text-gray-600 dark:text-gray-300">{feature.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}