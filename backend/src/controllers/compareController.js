const scraperService = require('../services/scraperService');

class CompareController {
  /**
   * Compare product across multiple sites
   * @param {Object} req - Express request object
   * @param {Object} res - Express response object
   * @param {Function} next - Express next middleware function
   */
  async compareProduct(req, res, next) {
    try {
      const { product, type = 'name' } = req.query;

      if (!product) {
        return res.status(400).json({
          error: 'Missing parameter',
          message: 'Product name or URL is required'
        });
      }

      const sites = ['amazon', 'flipkart', 'meesho'];
      const results = {};

      // If type is 'url', scrape the specific product
      if (type === 'url') {
        const site = scraperService.getSiteFromUrl(product);
        const productData = await scraperService.scrapeProduct(product);
        results[site] = productData;

        // Get from other sites (simulated for demo)
        for (const otherSite of sites.filter(s => s !== site)) {
          const searchResults = await scraperService.searchProducts(productData.title, otherSite);
          results[otherSite] = searchResults[0] || null;
        }
      }
      // If type is 'name', search on all sites
      else {
        const promises = sites.map(site =>
          scraperService.searchProducts(product, site)
            .then(products => products[0] || null)
            .catch(() => null)
        );

        const siteResults = await Promise.all(promises);
        sites.forEach((site, index) => {
          results[site] = siteResults[index];
        });
      }

      // Filter out null results
      Object.keys(results).forEach(key => {
        if (!results[key]) delete results[key];
      });

      res.json({
        success: true,
        query: product,
        type: type,
        timestamp: new Date().toISOString(),
        results: results
      });

    } catch (error) {
      next(error);
    }
  }

  /**
   * Scrape specific URL
   * @param {Object} req - Express request object
   * @param {Object} res - Express response object
   * @param {Function} next - Express next middleware function
   */
  async scrapeUrl(req, res, next) {
    try {
      const { url } = req.query;

      if (!url) {
        return res.status(400).json({
          error: 'Missing parameter',
          message: 'URL is required'
        });
      }

      const productData = await scraperService.scrapeProduct(url);

      res.json({
        success: true,
        data: productData,
        timestamp: new Date().toISOString()
      });

    } catch (error) {
      next(error);
    }
  }
}

module.exports = new CompareController();