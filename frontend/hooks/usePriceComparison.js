import { useState, useCallback } from 'react';
import toast from 'react-hot-toast';
import { compareProducts, scrapeProduct } from '@/utils/api';

export const usePriceComparison = () => {
  const [products, setProducts] = useState({});
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [searchHistory, setSearchHistory] = useState([]);

  const compare = useCallback(async (query, type = 'name') => {
    if (!query?.trim()) {
      toast.error('Please enter a product name or URL');
      return;
    }

    setLoading(true);
    setError(null);

    try {
      const data = await compareProducts(query, type);

      if (data.success && data.results) {
        setProducts(data.results);

        // Add to search history
        const searchEntry = {
          query,
          type,
          timestamp: new Date().toISOString(),
          resultCount: Object.keys(data.results).length,
          results: data.results
        };

        setSearchHistory(prev => [searchEntry, ...prev.slice(0, 9)]); // Keep last 10 searches
        toast.success(`Found prices from ${Object.keys(data.results).length} stores`);

        return data.results;
      } else {
        throw new Error('No results found');
      }
    } catch (err) {
      const errorMessage = err.message || 'Failed to compare prices';
      setError(errorMessage);
      toast.error(errorMessage);
      return null;
    } finally {
      setLoading(false);
    }
  }, []);

  const scrape = useCallback(async (url) => {
    if (!url) {
      toast.error('Please enter a valid URL');
      return;
    }

    try {
      new URL(url);
    } catch {
      toast.error('Invalid URL format');
      return;
    }

    setLoading(true);
    setError(null);

    try {
      const data = await scrapeProduct(url);

      if (data.success) {
        toast.success('Product scraped successfully');
        return data.data;
      } else {
        throw new Error('Failed to scrape product');
      }
    } catch (err) {
      const errorMessage = err.message || 'Failed to scrape product';
      setError(errorMessage);
      toast.error(errorMessage);
      return null;
    } finally {
      setLoading(false);
    }
  }, []);

  const clearSearchHistory = useCallback(() => {
    setSearchHistory([]);
    toast.success('Search history cleared');
  }, []);

  const removeFromHistory = useCallback((index) => {
    setSearchHistory(prev => prev.filter((_, i) => i !== index));
    toast.success('Removed from history');
  }, []);

  const getBestPrice = useCallback(() => {
    const validProducts = Object.values(products).filter(p => p && p.price);

    if (validProducts.length === 0) return null;

    return validProducts.reduce((best, current) => {
      return (!best || current.price < best.price) ? current : best;
    }, null);
  }, [products]);

  const getAveragePrice = useCallback(() => {
    const validProducts = Object.values(products).filter(p => p && p.price);

    if (validProducts.length === 0) return 0;

    const total = validProducts.reduce((sum, product) => sum + product.price, 0);
    return Math.round(total / validProducts.length);
  }, [products]);

  const getTotalSavings = useCallback(() => {
    const bestPrice = getBestPrice();
    const averagePrice = getAveragePrice();

    if (!bestPrice || averagePrice === 0) return 0;

    return averagePrice - bestPrice.price;
  }, [getBestPrice, getAveragePrice]);

  const sortProducts = useCallback((sortBy = 'price', sortOrder = 'asc') => {
    const sortedEntries = Object.entries(products).sort(([, a], [, b]) => {
      if (!a || !b) return 0;

      let comparison = 0;

      switch (sortBy) {
        case 'price':
          comparison = a.price - b.price;
          break;
        case 'rating':
          comparison = (b.rating || 0) - (a.rating || 0);
          break;
        case 'site':
          comparison = a.site.localeCompare(b.site);
          break;
        default:
          comparison = 0;
      }

      return sortOrder === 'asc' ? comparison : -comparison;
    });

    return Object.fromEntries(sortedEntries);
  }, [products]);

  const filterProducts = useCallback((filters) => {
    let filtered = { ...products };

    // Filter by site
    if (filters.sites?.length > 0) {
      Object.keys(filtered).forEach(site => {
        if (!filters.sites.includes(site)) {
          delete filtered[site];
        }
      });
    }

    // Filter by price range
    if (filters.minPrice !== undefined || filters.maxPrice !== undefined) {
      Object.keys(filtered).forEach(site => {
        const product = filtered[site];
        if (!product) return;

        if (filters.minPrice !== undefined && product.price < filters.minPrice) {
          delete filtered[site];
        }

        if (filters.maxPrice !== undefined && product.price > filters.maxPrice) {
          delete filtered[site];
        }
      });
    }

    // Filter by in stock
    if (filters.inStock) {
      Object.keys(filtered).forEach(site => {
        const product = filtered[site];
        if (!product || !product.inStock) {
          delete filtered[site];
        }
      });
    }

    return filtered;
  }, [products]);

  return {
    // State
    products,
    loading,
    error,
    searchHistory,

    // Actions
    compare,
    scrape,
    clearSearchHistory,
    removeFromHistory,

    // Computed values
    getBestPrice,
    getAveragePrice,
    getTotalSavings,
    sortProducts,
    filterProducts,

    // Helper methods
    reset: () => {
      setProducts({});
      setError(null);
    },

    hasResults: Object.keys(products).length > 0,

    getSiteCount: () => Object.keys(products).length,

    getAllPrices: () => Object.values(products)
      .filter(p => p && p.price)
      .map(p => p.price),
  };
};