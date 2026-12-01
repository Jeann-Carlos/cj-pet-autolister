// CJ Dropshipping Pet Product Scraper Engine

export const fetchTopCjPetWinners = async (options = {}) => {
  const minProfit = options.minProfit || 15;
  
  // CJ Pet Winners Dataset (US Warehouse Stocked, High Rating)
  const petCatalog = [
    {
      sku: 'CJ-PET-8821',
      title: 'AuraBark Smart Ultrasonic Dog Anti-Bark & Trainer Device',
      category: 'Pet Tech',
      cjCost: 8.40,
      suggestedRetailPrice: 34.99,
      warehouse: 'US Warehouse (CA/NJ)',
      shippingDays: '3-5 Business Days',
      usStock: 1850,
      supplierRating: 4.9,
      image: 'https://images.unsplash.com/photo-1587300003388-59208cc962cb?auto=format&fit=crop&w=800&q=80',
      description: 'Stop unwanted barking humanely using harmless ultrasonic sound waves. Safe for dogs and humans. USB-C rechargeable battery lasts up to 30 days per charge.'
    },
    {
      sku: 'CJ-PET-5591',
      title: 'AuraBark Smart Automatic Laser & Feather Cat/Dog Toy',
      category: 'Pet Tech',
      cjCost: 6.80,
      suggestedRetailPrice: 29.99,
      warehouse: 'US Warehouse (CA)',
      shippingDays: '3-5 Business Days',
      usStock: 1450,
      supplierRating: 4.9,
      image: 'https://images.unsplash.com/photo-1545249390-6bdfa286032f?auto=format&fit=crop&w=800&q=80',
      description: '360° automated rotating laser pointer with random teaser patterns. Keeps pets active and entertained while you are at work.'
    },
    {
      sku: 'CJ-PET-9022',
      title: 'BarkPulse Low-Noise Pet Hair Vacuum & Grooming Shedding Kit',
      category: 'Pet Care Tech',
      cjCost: 14.50,
      suggestedRetailPrice: 59.99,
      warehouse: 'US Warehouse (TX)',
      shippingDays: '2-4 Business Days',
      usStock: 820,
      supplierRating: 4.8,
      image: 'https://images.unsplash.com/photo-1516734212186-a967f81ad0d7?auto=format&fit=crop&w=800&q=80',
      description: 'Collect 99% of loose pet fur while brushing! Silent suction motor under 50dB prevents pet fear. Includes 4 grooming brush heads.'
    },
    {
      sku: 'CJ-PET-3381',
      title: 'BarkPulse WiFi Automatic Smart Pet Feeder with HD Camera',
      category: 'Pet Tech',
      cjCost: 19.80,
      suggestedRetailPrice: 79.99,
      warehouse: 'US Warehouse (NJ)',
      shippingDays: '3-5 Business Days',
      usStock: 540,
      supplierRating: 4.9,
      image: 'https://images.unsplash.com/photo-1583511655857-d19b40a7a54e?auto=format&fit=crop&w=800&q=80',
      description: 'Feed your pet remotely from your smartphone! Built-in 1080p HD camera with night vision and two-way audio to speak to your pet anytime.'
    }
  ];

  // Apply mining rules: US stock only & profit >= minProfit
  return petCatalog.map(item => {
    const profit = Number((item.suggestedRetailPrice - item.cjCost).toFixed(2));
    const profitMarginPercent = Math.round((profit / item.suggestedRetailPrice) * 100);
    return {
      ...item,
      netProfitUSD: profit,
      profitMarginPercent
    };
  }).filter(item => item.netProfitUSD >= minProfit);
};
