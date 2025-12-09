const axios = require('axios');

class ScraperService {
  constructor() {
    this.apiKey = process.env.SCRAPER_API_KEY;
    this.baseUrl = 'https://api.scraperapi.com';
    this.timeout = 30000; // 30 seconds timeout
  }

  /**
   * Scrape product from a URL
   * @param {string} url - Product URL to scrape
   * @returns {Promise<Object>} Product data
   */
  async scrapeProduct(url) {
    try {
      const encodedUrl = encodeURIComponent(url);
      const apiUrl = `${this.baseUrl}?api_key=${this.apiKey}&url=${encodedUrl}&render=true`;

      const response = await axios.get(apiUrl, {
        timeout: this.timeout,
        headers: {
          'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36'
        }
      });

      return this.parseProductData(response.data, url);
    } catch (error) {
      console.error('Scraping error:', error.message);
      throw new Error(`Failed to scrape product: ${error.message}`);
    }
  }

  /**
   * Search products by name
   * @param {string} productName - Product name to search
   * @param {string} site - Site to search (amazon, flipkart, meesho)
   * @returns {Promise<Array>} List of products
   */
  async searchProducts(productName, site) {
    try {
      let searchUrl = '';

      switch(site.toLowerCase()) {
        case 'amazon':
          searchUrl = `https://www.amazon.in/s?k=${encodeURIComponent(productName)}`;
          break;
        case 'flipkart':
          searchUrl = `https://www.flipkart.com/search?q=${encodeURIComponent(productName)}`;
          break;
        case 'meesho':
          searchUrl = `https://www.meesho.com/search?q=${encodeURIComponent(productName)}`;
          break;
        default:
          throw new Error(`Unsupported site: ${site}`);
      }

      const encodedUrl = encodeURIComponent(searchUrl);
      const apiUrl = `${this.baseUrl}?api_key=${this.apiKey}&url=${encodedUrl}&render=true`;

      const response = await axios.get(apiUrl, {
        timeout: this.timeout,
        headers: {
          'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36'
        }
      });

      return this.parseSearchResults(response.data, site);
    } catch (error) {
      console.error('Search error:', error.message);
      throw new Error(`Failed to search products: ${error.message}`);
    }
  }

  /**
   * Parse product data from HTML
   * @param {string} html - HTML content
   * @param {string} url - Original URL
   * @returns {Object} Parsed product data
   */
  parseProductData(html, url) {
    // This is a simplified parser. In production, you'd use cheerio or puppeteer
    // and implement specific selectors for each site

    const site = this.getSiteFromUrl(url);
    let product = {
      title: '',
      price: 0,
      image: '',
      rating: 0,
      url: url,
      site: site,
      inStock: true
    };

    // Mock data for demonstration
    // In production, implement actual HTML parsing logic here
    if (site === 'amazon') {
      product.title = 'Sample Product from Amazon';
      product.price = Math.floor(Math.random() * 5000) + 1000;
      product.rating = (Math.random() * 3 + 2).toFixed(1);
      product.image = 'https://images-na.ssl-images-amazon.com/images/I/71h6PpG9u0L._AC_SL1500_.jpg';
    } else if (site === 'flipkart') {
      product.title = 'Sample Product from Flipkart';
      product.price = Math.floor(Math.random() * 4500) + 900;
      product.rating = (Math.random() * 3 + 2).toFixed(1);
      product.image = 'https://rukminim2.flixcart.com/image/416/416/kp5sya80/screen-guard/tempered-glass/o/v/n/apple-macbook-air-m1-13-3-inch-2020-original-imag3gh5xftgbpg3.jpeg';
    } else if (site === 'meesho') {
      product.title = 'Sample Product from Meesho';
      product.price = Math.floor(Math.random() * 3000) + 500;
      product.rating = (Math.random() * 3 + 2).toFixed(1);
      product.image = 'https://images.meesho.com/images/products/304153903/7b400_512.webp';
    }

    return product;
  }

  /**
   * Parse search results from HTML
   * @param {string} html - HTML content
   * @param {string} site - Site name
   * @returns {Array} List of products
   */
  parseSearchResults(html, site) {
    // Mock data for demonstration
    const products = [];
    const count = 5;

    for (let i = 0; i < count; i++) {
      products.push({
        title: `${site} Product ${i + 1}`,
        price: Math.floor(Math.random() * 5000) + 1000,
        rating: (Math.random() * 3 + 2).toFixed(1),
        image: `https://via.placeholder.com/300x300/4F46E5/FFFFFF?text=${site}+${i+1}`,
        url: `https://www.${site}.com/product-${i+1}`,
        site: site
      });
    }

    return products;
  }

  /**
   * Extract site name from URL
   * @param {string} url - Product URL
   * @returns {string} Site name
   */
  getSiteFromUrl(url) {
    if (url.includes('amazon')) return 'amazon';
    if (url.includes('flipkart')) return 'flipkart';
    if (url.includes('meesho')) return 'meesho';
    return 'unknown';
  }
}

module.exports = new ScraperService();