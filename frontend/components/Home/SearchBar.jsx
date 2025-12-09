import { useState } from 'react';
import { FiSearch, FiLink, FiGlobe } from 'react-icons/fi';
import { motion } from 'framer-motion';
import toast from 'react-hot-toast';

export default function SearchBar({ onSearch }) {
  const [query, setQuery] = useState('');
  const [searchType, setSearchType] = useState('name');
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!query.trim()) {
      toast.error('Please enter a product name or URL');
      return;
    }

    if (searchType === 'url') {
      try {
        new URL(query);
      } catch {
        toast.error('Please enter a valid URL');
        return;
      }
    }

    setIsLoading(true);
    try {
      await onSearch(query, searchType);
    } catch (error) {
      toast.error('Failed to search. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <motion.div
      initial={{ scale: 0.95, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      className="glass-card rounded-2xl p-8 shadow-2xl"
    >
      <div className="flex flex-col md:flex-row gap-4 mb-6">
        <button
          onClick={() => setSearchType('name')}
          className={`flex-1 flex items-center justify-center gap-3 px-6 py-4 rounded-xl transition-all ${searchType === 'name' ? 'bg-gradient-to-r from-primary-500 to-secondary-500 text-white' : 'bg-white/10 hover:bg-white/20'}`}
        >
          <FiGlobe className="text-xl" />
          <span className="font-semibold">Search by Product Name</span>
        </button>

        <button
          onClick={() => setSearchType('url')}
          className={`flex-1 flex items-center justify-center gap-3 px-6 py-4 rounded-xl transition-all ${searchType === 'url' ? 'bg-gradient-to-r from-primary-500 to-secondary-500 text-white' : 'bg-white/10 hover:bg-white/20'}`}
        >
          <FiLink className="text-xl" />
          <span className="font-semibold">Paste Product URL</span>
        </button>
      </div>

      <form onSubmit={handleSubmit} className="relative">
        <div className="flex gap-2">
          <div className="flex-1 relative">
            <FiSearch className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 text-xl" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={searchType === 'name' ? 'Enter product name (e.g., "iPhone 15 Pro")' : 'Paste product URL from Amazon, Flipkart, etc.'}
              className="w-full pl-12 pr-4 py-4 bg-white/5 border border-white/10 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent text-white placeholder-gray-400"
            />
          </div>

          <button
            type="submit"
            disabled={isLoading}
            className="btn-primary flex items-center gap-2 px-8"
          >
            {isLoading ? (
              <>
                <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                Searching...
              </>
            ) : (
              <>
                <FiSearch className="text-lg" />
                Compare Now
              </>
            )}
          </button>
        </div>

        <div className="mt-4 text-sm text-gray-500 flex items-center gap-2">
          <span>Try:</span>
          <button
            type="button"
            onClick={() => {
              setQuery(searchType === 'name' ? 'Wireless Headphones' : 'https://www.amazon.in/dp/B0CHWRXH66');
              toast.success('Example loaded! Click Compare Now');
            }}
            className="text-primary-500 hover:text-primary-400 underline"
          >
            {searchType === 'name' ? '"Wireless Headphones"' : 'Amazon Product URL'}
          </button>
        </div>
      </form>
    </motion.div>
  );
}