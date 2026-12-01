// Standalone CLI Runner for CJ Pet Product Scraper & Lister

import { fetchTopCjPetWinners } from './scraper.js';
import { generateListingFiles } from './autolister.js';

async function main() {
  console.log('\n===============================================================');
  console.log('🐾 BARKPULSE - CJ PET PRODUCT SCRAPER & TIKTOK AUTO-LISTER 🐾');
  console.log('===============================================================\n');
  console.log('🔍 Mining CJ Dropshipping for US-Stocked Pet Winners (Min. $15 Profit)...\n');

  const winners = await fetchTopCjPetWinners({ minProfit: 15 });

  console.log(`✅ Mined ${winners.length} Top US-Stocked Pet Winners:\n`);
  
  winners.forEach((p, idx) => {
    console.log(`[${idx + 1}] ${p.title}`);
    console.log(`    • SKU: ${p.sku} | Category: ${p.category}`);
    console.log(`    • Warehouse: ${p.warehouse} (${p.shippingDays})`);
    console.log(`    • CJ Cost: $${p.cjCost.toFixed(2)} ➔ Retail Price: $${p.suggestedRetailPrice.toFixed(2)}`);
    console.log(`    • 💰 NET PROFIT MARGIN: +$${p.netProfitUSD.toFixed(2)} (${p.profitMarginPercent}% Margin)\n`);
  });

  console.log('📦 Exporting listing payloads for TikTok Shop & Shopify...');
  const { jsonPath, csvPath } = generateListingFiles(winners);

  console.log(`\n🎉 DONE! Exported listing files:`);
  console.log(`   📄 TikTok Shop Feed CSV: ${csvPath}`);
  console.log(`   📄 Store JSON Feed:      ${jsonPath}`);
  console.log('\n===============================================================\n');
}

main().catch(console.error);
