# CJ Pet Auto-Lister

A small Node command-line tool that turns a curated catalog of pet products into import files for TikTok Shop and Shopify. It takes a product list with cost, retail price and warehouse details, keeps the items that clear a minimum profit margin, and writes out both a TikTok Shop CSV feed and a JSON feed a store can read.

It is a demo of a dropshipping listing pipeline. The catalog in `scraper.js` is sample data, not a live scrape of any supplier, and all SKUs, prices and images are illustrative.

## Features

- Filters a product catalog by a minimum net profit per item.
- Computes net profit and margin percentage from cost and retail price.
- Writes a TikTok Shop import CSV (`tiktok_shop_feed.csv`) with the columns the platform expects.
- Writes a JSON feed (`winning_pet_products.json`) for a storefront or a later import step.
- Prints a ranked summary of the selected products to the console.

## Tech stack

- Node.js 18+ (ES modules)

## Getting started

```sh
git clone https://github.com/Jeann-Carlos/cj-pet-autolister.git
cd cj-pet-autolister
npm start
```

`npm start` runs `node index.js`, which selects the winners and writes the two feed files into the current directory.

## How it works

| File | Role |
| --- | --- |
| `index.js` | CLI entry point. Fetches the winners, prints them, and triggers the export. |
| `scraper.js` | Returns the product catalog and applies the minimum-profit filter. Replace its dataset with a real supplier feed to use it for real. |
| `autolister.js` | Writes the JSON and the TikTok Shop CSV from the selected products. |

`tiktok_shop_feed.csv` and `winning_pet_products.json` are sample outputs of a previous run.

## License

Released under the MIT license. See [`LICENSE`](LICENSE).
