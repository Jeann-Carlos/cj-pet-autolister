// Auto-Lister Payload Generator for TikTok Shop & Shopify

import fs from 'fs';
import path from 'path';

export const generateListingFiles = (scrapedProducts, outputDir = '.') => {
  // 1. Generate JSON Payload
  const jsonPath = path.join(outputDir, 'winning_pet_products.json');
  fs.writeFileSync(jsonPath, JSON.stringify(scrapedProducts, null, 2));

  // 2. Generate TikTok Shop CSV Import Feed
  const csvHeaders = ['SKU', 'Title', 'Category', 'Retail Price ($)', 'CJ Cost ($)', 'Net Profit ($)', 'Warehouse', 'Shipping Speed', 'Image URL'];
  const csvRows = scrapedProducts.map(p => [
    `"${p.sku}"`,
    `"${p.title.replace(/"/g, '""')}"`,
    `"${p.category}"`,
    p.suggestedRetailPrice,
    p.cjCost,
    p.netProfitUSD,
    `"${p.warehouse}"`,
    `"${p.shippingDays}"`,
    `"${p.image}"`
  ].join(','));

  const csvContent = [csvHeaders.join(','), ...csvRows].join('\n');
  const csvPath = path.join(outputDir, 'tiktok_shop_feed.csv');
  fs.writeFileSync(csvPath, csvContent);

  return { jsonPath, csvPath };
};
