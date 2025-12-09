import { FiShoppingBag, FiPackage, FiGlobe } from 'react-icons/fi';

export const SITES = {
  amazon: {
    name: 'Amazon',
    color: '#FF9900',
    gradient: 'linear-gradient(135deg, #FF9900, #FFB347)',
    icon: 'A',
    domain: 'amazon.in'
  },
  flipkart: {
    name: 'Flipkart',
    color: '#047BD5',
    gradient: 'linear-gradient(135deg, #047BD5, #1E88E5)',
    icon: 'F',
    domain: 'flipkart.com'
  },
  meesho: {
    name: 'Meesho',
    color: '#F43397',
    gradient: 'linear-gradient(135deg, #F43397, #FF6B9D)',
    icon: 'M',
    domain: 'meesho.com'
  }
};

export const getSiteConfig = (site) => {
  return SITES[site] || {
    name: 'Unknown',
    color: '#666',
    gradient: 'linear-gradient(135deg, #666, #888)',
    icon: '?',
    domain: ''
  };
};

export const FEATURES = [
  {
    title: 'Real-time Price Tracking',
    description: 'Get live prices updated every hour from all major e-commerce platforms.',
    icon: FiGlobe,
    color: 'from-blue-500 to-cyan-500'
  },
  {
    title: 'Price History Charts',
    description: 'View price trends over time to identify the best time to buy.',
    icon: FiShoppingBag,
    color: 'from-purple-500 to-pink-500'
  },
  {
    title: 'Price Drop Alerts',
    description: 'Set alerts and get notified when prices drop on your favorite products.',
    icon: FiPackage,
    color: 'from-green-500 to-emerald-500'
  }
];