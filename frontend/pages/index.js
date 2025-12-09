import { useState } from 'react';
import { useRouter } from 'next/router';
import { motion } from 'framer-motion';
import HeroSection from '@/components/Home/HeroSection';
import SearchBar from '@/components/Home/SearchBar';
import FeatureGrid from '@/components/Home/FeatureGrid';

export default function Home() {
  const router = useRouter();

  const handleSearch = async (query, type) => {
    router.push(`/compare?product=${encodeURIComponent(query)}&type=${type}`);
  };

  return (
    <div className="min-h-screen">
      <HeroSection />

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="container mx-auto px-4 -mt-12 relative z-10"
      >
        <div className="max-w-4xl mx-auto">
          <SearchBar onSearch={handleSearch} />
        </div>
      </motion.div>

      <FeatureGrid />

      {/* Stats Section */}
      <motion.section
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        className="py-20 bg-gradient-to-r from-primary-50 to-secondary-50 dark:from-dark-100 dark:to-dark-200 mt-20"
      >
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 text-center">
            <div className="p-6">
              <div className="text-4xl font-bold gradient-text mb-2">50K+</div>
              <div className="text-gray-600 dark:text-gray-400">Products Compared</div>
            </div>
            <div className="p-6">
              <div className="text-4xl font-bold gradient-text mb-2">₹10M+</div>
              <div className="text-gray-600 dark:text-gray-400">Saved for Users</div>
            </div>
            <div className="p-6">
              <div className="text-4xl font-bold gradient-text mb-2">99.8%</div>
              <div className="text-gray-600 dark:text-gray-400">Accuracy Rate</div>
            </div>
            <div className="p-6">
              <div className="text-4xl font-bold gradient-text mb-2">24/7</div>
              <div className="text-gray-600 dark:text-gray-400">Real-time Updates</div>
            </div>
          </div>
        </div>
      </motion.section>
    </div>
  );
}