import axios from 'axios';

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: 30000,
  headers: {
    'Content-Type': 'application/json',
  },
});

/**
 * Compare products across multiple sites
 * @param {string} query - Product name or URL
 * @param {string} type - 'name' or 'url'
 * @returns {Promise<Object>} Comparison results
 */
export const compareProducts = async (query, type = 'name') => {
  try {
    const response = await api.get('/compare', {
      params: { product: query, type }
    });
    return response.data;
  } catch (error) {
    throw new Error(error.response?.data?.error?.message || 'Failed to compare products');
  }
};

/**
 * Scrape specific product URL
 * @param {string} url - Product URL
 * @returns {Promise<Object>} Product data
 */
export const scrapeProduct = async (url) => {
  try {
    const response = await api.get('/compare/scrape', {
      params: { url }
    });
    return response.data;
  } catch (error) {
    throw new Error(error.response?.data?.error?.message || 'Failed to scrape product');
  }
};

export default api;