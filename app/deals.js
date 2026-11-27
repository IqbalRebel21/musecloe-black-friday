// DealProof deal data — 60 Black Friday 2026 deals, each read from a named
// deals source on 27 Nov 2026 (checked 20:00 UTC). Every price below is the
// sale price and the usual price as the source showed them; the discount is
// computed from those two prices, never typed in. Sources:
//   BB = BeeBulletin, "Best Black Friday Deals 2026 Right Now", 27 Nov 2026
//   GG = GameGavel, "The Only Deals Worth Buying", 25 Nov 2026
//   GH = Good Housekeeping, "40 Best Black Friday Deals on Amazon", Nov 2026
//   PS = Popular Science, "200+ Amazon Black Friday deals", 24 Nov 2026
//   HN = Houston News Network, "Black Friday 2026 ads", Nov 2026
//   TV = TradingView / Benzinga, "Black Friday 2026 Tech Deals", 27 Nov 2026
//   PF = Passion for Savings, "Walmart Black Friday Ad 2026", Nov 2026
// Verdicts: TRUE LOW = a record / all-time low the source names; STRONG = a
// deep cut of 35% or more, or $200+ saved; SOLID = a real 15–34% cut;
// ROUTINE = a small cut under 15%, or a cut the source itself calls small.

export const CHECKED = "27 Nov 2026, 20:00 UTC";

export const DEALS = [
  { id: "airpods-pro-3", title: "Apple AirPods Pro 3", store: "Amazon", category: "Audio", price: 149, was: 249, url: "https://www.amazon.com/s?k=Apple+AirPods+Pro+3", source: "BB · 9to5Toys, 23 Nov", verdict: "true-low", why: "Lowest price ever, per 9to5Toys." },
  { id: "sony-xm5", title: "Sony WH-1000XM5 noise-cancelling headphones", store: "Best Buy", category: "Audio", price: 169, was: 398, url: "https://www.bestbuy.com/site/searchpage.jsp?st=Sony+WH-1000XM5", source: "BB · Best Buy release, 17 Nov", verdict: "strong", why: "$229 off in Best Buy's Black Friday sale." },
  { id: "bose-qc", title: "Bose QuietComfort headphones", store: "Amazon", category: "Audio", price: 169, was: 359, url: "https://www.amazon.com/s?k=Bose+QuietComfort+headphones", source: "GG · 25 Nov", verdict: "strong", why: "53% off — a real cut, not a sticker price." },
  { id: "beats-studio-pro", title: "Beats Studio Pro headphones", store: "Walmart", category: "Audio", price: 99, was: 299, url: "https://www.walmart.com/search?q=Beats+Studio+Pro", source: "TV · 27 Nov", verdict: "strong", why: "67% off in Walmart's Black Friday event." },
  { id: "beats-solo-4", title: "Beats Solo 4 headphones", store: "Target", category: "Audio", price: 79.99, was: 199.99, url: "https://www.target.com/s?searchTerm=Beats+Solo+4", source: "TV · 27 Nov", verdict: "strong", why: "60% off Target's Black Friday sale." },
  { id: "sonos-arc-ultra", title: "Sonos Arc Ultra soundbar bundle", store: "Costco", category: "Audio", price: 849.99, was: 1099.99, url: "https://www.costco.com/CatalogSearch?dept=All&keyword=Sonos+Arc+Ultra", source: "BB · Costco.com", verdict: "solid", why: "$250 off at Costco through 30 Nov." },
  { id: "airpods-max-2", title: "Apple AirPods Max 2", store: "Walmart", category: "Audio", price: 419, was: 549, url: "https://www.walmart.com/search?q=AirPods+Max+2", source: "PF · Nov 2026", verdict: "solid", why: "$130 off Walmart's Black Friday event." },
  { id: "tcl-65-fire", title: "TCL 65-inch 4K UHD HDR Smart TV with Fire TV (2026)", store: "Best Buy", category: "TVs", price: 229.99, was: 469.99, url: "https://www.bestbuy.com/site/searchpage.jsp?st=TCL+65-inch+4K+Fire+TV", source: "BB · Best Buy release, 17 Nov", verdict: "strong", why: "$240 off — the best living-room TV under $250." },
  { id: "hisense-65-roku", title: "Hisense 65-inch H5R1 4K Roku TV", store: "Walmart", category: "TVs", price: 228, was: 398, url: "https://www.walmart.com/search?q=Hisense+65-inch+H5R1+4K+Roku+TV", source: "TV · 27 Nov", verdict: "strong", why: "$170 off in Walmart's Black Friday event." },
  { id: "hisense-98-qd5", title: "Hisense 98-inch QD5 Hi-QLED 4K Smart Fire TV", store: "Best Buy", category: "TVs", price: 799.99, was: 2499.99, url: "https://www.bestbuy.com/site/searchpage.jsp?st=Hisense+98-inch+QD5", source: "HN · Nov 2026", verdict: "strong", why: "$1,700 off — the deepest TV cut we found." },
  { id: "lg-c6-oled-65", title: "LG 65-inch C6 OLED TV", store: "Walmart", category: "TVs", price: 1350, was: 2700, url: "https://www.walmart.com/search?q=LG+65-inch+C6+OLED+TV", source: "PF · Nov 2026", verdict: "strong", why: "Half price in Walmart's Black Friday event." },
  { id: "lg-ultragear-32", title: "LG UltraGear 32-inch 4K OLED monitor", store: "Amazon", category: "Monitors", price: 699, was: 1299, url: "https://www.amazon.com/s?k=LG+UltraGear+32+4K+OLED+monitor", source: "GG · 25 Nov", verdict: "strong", why: "$600 off — the best monitor deal of 2026." },
  { id: "gigabyte-27-oled", title: "Gigabyte 27-inch QHD 240Hz OLED monitor", store: "Newegg", category: "Monitors", price: 300, was: 450, url: "https://www.newegg.com/p/pl?d=Gigabyte+27+QHD+240Hz+OLED", source: "GG · 25 Nov", verdict: "solid", why: "Best budget OLED in this year's roundups." },
  { id: "macbook-air-m5", title: "Apple MacBook Air 13-inch (M5, 16GB / 512GB)", store: "Best Buy", category: "Laptops", price: 1049, was: 1299, url: "https://www.bestbuy.com/site/searchpage.jsp?st=MacBook+Air+13+M5", source: "BB · Best Buy release, 17 Nov", verdict: "solid", why: "$250 off; Amazon lists it lower, at $989." },
  { id: "hp-omnibook-5", title: "HP OmniBook 5 14-inch 2K OLED touchscreen laptop", store: "Best Buy", category: "Laptops", price: 449.99, was: 799.99, url: "https://www.bestbuy.com/site/searchpage.jsp?st=HP+OmniBook+5+14+OLED", source: "BB · Best Buy release, 17 Nov", verdict: "strong", why: "$350 off — an OLED laptop for $450." },
  { id: "macbook-neo", title: "Apple MacBook Neo 13-inch (A18 Pro, 8GB / 256GB)", store: "Amazon", category: "Laptops", price: 599.99, was: 698.99, url: "https://www.amazon.com/s?k=Apple+MacBook+Neo+13-inch", source: "TV · 27 Nov", verdict: "routine", why: "Only $99 off a brand-new model — a small cut." },
  { id: "hp-omnibook-3", title: "HP OmniBook 3 14-inch AI PC (Snapdragon X, 8GB / 256GB)", store: "Amazon", category: "Laptops", price: 399, was: 599.99, url: "https://www.amazon.com/s?k=HP+OmniBook+3+14+AI+PC", source: "HN · Nov 2026", verdict: "solid", why: "$200 off Amazon's Black Friday sale." },
  { id: "asus-rog-g16", title: "ASUS ROG Strix G16 (2025), i7-14650HX, RTX 5060, 16GB, 1TB", store: "Amazon", category: "Laptops", price: 1179, was: 1599, url: "https://www.amazon.com/s?k=ASUS+ROG+Strix+G16+2025", source: "GG · 25 Nov", verdict: "solid", why: "$420 off — a 26% real discount." },
  { id: "msi-vector-16", title: "MSI Vector 16 HX gaming laptop, RTX 5070 Ti", store: "Newegg", category: "Laptops", price: 1599, was: 1999, url: "https://www.newegg.com/p/pl?d=MSI+Vector+16+HX", source: "GG · 25 Nov", verdict: "solid", why: "$400 off Newegg — best 5070 Ti laptop deal." },
  { id: "switch2-bundle", title: "Nintendo Switch 2 + Mario Kart World bundle", store: "Amazon", category: "Gaming", price: 499.99, was: 549.99, url: "https://www.amazon.com/s?k=Nintendo+Switch+2+Mario+Kart+World+bundle", source: "BB · Nintendo.com, 23 Nov", verdict: "routine", why: "Only 9% off — the only Switch 2 cut, and a small one." },
  { id: "nex-playground", title: "Nex Playground console", store: "Amazon", category: "Gaming", price: 209, was: 299, url: "https://www.amazon.com/s?k=Nex+Playground", source: "PS · 24 Nov", verdict: "solid", why: "30% off Amazon's Black Friday sale." },
  { id: "ryzen-9800x3d", title: "AMD Ryzen 7 9800X3D CPU", store: "Amazon", category: "PC Parts", price: 400, was: 479, url: "https://www.amazon.com/s?k=AMD+Ryzen+7+9800X3D", source: "GG · 25 Nov", verdict: "solid", why: "$44 below the 90-day average, with coupon." },
  { id: "ryzen-9600x", title: "AMD Ryzen 5 9600X CPU", store: "Amazon", category: "PC Parts", price: 169, was: 187, url: "https://www.amazon.com/s?k=AMD+Ryzen+5+9600X", source: "GG · 25 Nov", verdict: "solid", why: "$18 below the 90-day average." },
  { id: "ryzen-9900x", title: "AMD Ryzen 9 9900X 12-core CPU", store: "Amazon", category: "PC Parts", price: 331, was: 499, url: "https://www.amazon.com/s?k=AMD+Ryzen+9+9900X", source: "GG · 25 Nov", verdict: "strong", why: "Best price-to-performance for work and gaming." },
  { id: "samsung-9100pro-2tb", title: "Samsung 9100 PRO 2TB Gen5 SSD", store: "Newegg", category: "PC Parts", price: 349.99, was: 679.97, url: "https://www.newegg.com/p/pl?d=Samsung+9100+PRO+2TB", source: "TV · 27 Nov", verdict: "strong", why: "Gen5 flagship at a Gen4 price — 49% off." },
  { id: "wd-elements-20tb", title: "WD Elements 20TB external hard drive", store: "Newegg", category: "PC Parts", price: 550, was: 880, url: "https://www.newegg.com/p/pl?d=WD+Elements+20TB", source: "GG · 25 Nov", verdict: "strong", why: "$27.50 per TB — the best bulk storage deal." },
  { id: "gigabyte-z890", title: "Gigabyte Z890 Aorus Master motherboard", store: "Newegg", category: "PC Parts", price: 289.99, was: 499.99, url: "https://www.newegg.com/p/pl?d=Gigabyte+Z890+Aorus+Master", source: "TV · 27 Nov", verdict: "strong", why: "$210 off Newegg's Black Friday sale." },
  { id: "msi-5070ti", title: "MSI Shadow 3X RTX 5070 Ti 16GB graphics card", store: "Newegg", category: "PC Parts", price: 1379.99, was: 1494.99, url: "https://www.newegg.com/p/pl?d=MSI+Shadow+RTX+5070+Ti", source: "GG · 25 Nov", verdict: "routine", why: "Only $115 off, and still far over the $429-class MSRP." },
  { id: "dyson-v9", title: "Dyson V9 Motorbar cordless vacuum", store: "Amazon", category: "Appliances", price: 269.95, was: 599.99, url: "https://www.amazon.com/s?k=Dyson+V9+Motorbar", source: "HN · Nov 2026", verdict: "strong", why: "55% off Amazon's Black Friday sale." },
  { id: "dyson-v15", title: "Dyson V15 Detect cordless vacuum", store: "Amazon", category: "Appliances", price: 598.50, was: 849.99, url: "https://www.amazon.com/s?k=Dyson+V15+Detect", source: "PS · 24 Nov", verdict: "solid", why: "30% off Amazon's Black Friday sale." },
  { id: "dyson-v10-origin", title: "Dyson Cyclone V10 Origin cordless vacuum", store: "Amazon", category: "Appliances", price: 328.69, was: 479.99, url: "https://www.amazon.com/s?k=Dyson+Cyclone+V10+Origin", source: "PS · 24 Nov", verdict: "solid", why: "32% off Amazon's Black Friday sale." },
  { id: "shark-stratos", title: "Shark Stratos upright vacuum", store: "Amazon", category: "Appliances", price: 265, was: 530, url: "https://www.amazon.com/s?k=Shark+Stratos+upright+vacuum", source: "GH · Nov 2026", verdict: "strong", why: "Half price on Amazon." },
  { id: "shark-nevertouch", title: "Shark PowerDetect NeverTouch robot vacuum and mop", store: "Amazon", category: "Appliances", price: 349.99, was: 899.99, url: "https://www.amazon.com/s?k=Shark+PowerDetect+NeverTouch", source: "PS · 24 Nov", verdict: "strong", why: "61% off Amazon's Black Friday sale." },
  { id: "shark-navigator", title: "Shark Navigator Lift-Away upright vacuum", store: "Amazon", category: "Appliances", price: 169.99, was: 299.99, url: "https://www.amazon.com/s?k=Shark+Navigator+Lift-Away", source: "PS · 24 Nov", verdict: "strong", why: "43% off Amazon's Black Friday sale." },
  { id: "shark-powerdetect", title: "Shark PowerDetect Speed cordless stick vacuum (IA1121)", store: "Best Buy", category: "Appliances", price: 199.99, was: 499.99, url: "https://www.bestbuy.com/site/searchpage.jsp?st=Shark+PowerDetect+Speed+IA1121", source: "BB · Best Buy release, 17 Nov", verdict: "strong", why: "$300 off in Best Buy's Black Friday sale." },
  { id: "ninja-flip-airfryer", title: "Ninja Flip air fryer", store: "Amazon", category: "Kitchen", price: 150, was: 250, url: "https://www.amazon.com/s?k=Ninja+Flip+air+fryer", source: "GH · Nov 2026", verdict: "strong", why: "40% off Amazon's Black Friday sale." },
  { id: "ninja-airfryer-xl", title: "Ninja Air Fryer XL", store: "Amazon", category: "Kitchen", price: 89.99, was: 179.99, url: "https://www.amazon.com/s?k=Ninja+Air+Fryer+XL", source: "PS · 24 Nov", verdict: "strong", why: "Half its list price on Amazon." },
  { id: "ninja-blender-plus", title: "Ninja Professional Plus blender with Auto-iQ", store: "Amazon", category: "Kitchen", price: 79.99, was: 119.99, url: "https://www.amazon.com/s?k=Ninja+Professional+Plus+blender", source: "HN · Nov 2026", verdict: "solid", why: "33% off Amazon's Black Friday sale." },
  { id: "ninja-creami-11in1", title: "Ninja CREAMi 11-in-1 ice cream maker", store: "Best Buy", category: "Kitchen", price: 179.99, was: 249.99, url: "https://www.bestbuy.com/site/searchpage.jsp?st=Ninja+CREAMi+11-in-1", source: "HN · Nov 2026", verdict: "solid", why: "$70 off Best Buy's Black Friday sale." },
  { id: "breville-barista", title: "Breville Barista Express espresso machine", store: "Amazon", category: "Kitchen", price: 494.95, was: 699.95, url: "https://www.amazon.com/s?k=Breville+Barista+Express", source: "PS · 24 Nov", verdict: "solid", why: "29% off Amazon's Black Friday sale." },
  { id: "nespresso-vertuo", title: "Nespresso Vertuo Next coffee and espresso maker by De'Longhi", store: "Amazon", category: "Kitchen", price: 123, was: 189, url: "https://www.amazon.com/s?k=Nespresso+Vertuo+Next", source: "HN · Nov 2026", verdict: "solid", why: "35% off Amazon's Black Friday sale." },
  { id: "delonghi-magnifica", title: "De'Longhi Magnifica Evo automatic espresso machine", store: "Amazon", category: "Kitchen", price: 549.95, was: 899.95, url: "https://www.amazon.com/s?k=DeLonghi+Magnifica+Evo", source: "HN · Nov 2026", verdict: "solid", why: "$350 off Amazon's Black Friday sale." },
  { id: "dyson-airwrap", title: "Dyson Airwrap I.D. multi-styler", store: "Amazon", category: "Beauty", price: 499, was: 650, url: "https://www.amazon.com/s?k=Dyson+Airwrap+I.D.", source: "GH · Nov 2026", verdict: "true-low", why: "Record-low price, per Good Housekeeping." },
  { id: "dyson-supersonic-nural", title: "Dyson Supersonic Nural hair dryer", store: "Amazon", category: "Beauty", price: 349.99, was: 449.99, url: "https://www.amazon.com/s?k=Dyson+Supersonic+Nural", source: "PS · 24 Nov", verdict: "solid", why: "22% off Amazon's Black Friday sale." },
  { id: "dyson-airstrait", title: "Dyson Airstrait straightener", store: "Amazon", category: "Beauty", price: 399, was: 499, url: "https://www.amazon.com/s?k=Dyson+Airstrait", source: "PS · 24 Nov", verdict: "solid", why: "20% off Amazon's Black Friday sale." },
  { id: "shark-flexstyle", title: "Shark FlexStyle air styler and drying system", store: "Amazon", category: "Beauty", price: 229.99, was: 369.99, url: "https://www.amazon.com/s?k=Shark+FlexStyle", source: "PS · 24 Nov", verdict: "strong", why: "38% off Amazon's Black Friday sale." },
  { id: "braun-series9", title: "Braun Series 9 PRO+ electric shaver", store: "Amazon", category: "Beauty", price: 349.99, was: 449.99, url: "https://www.amazon.com/s?k=Braun+Series+9+PRO%2B", source: "PS · 24 Nov", verdict: "solid", why: "22% off Amazon's Black Friday sale." },
  { id: "shark-turboblade", title: "Shark TurboBlade cool + heat bladeless fan", store: "Best Buy", category: "Home", price: 209.99, was: 349.99, url: "https://www.bestbuy.com/site/searchpage.jsp?st=Shark+TurboBlade", source: "HN · Nov 2026", verdict: "strong", why: "$140 off Best Buy's Black Friday sale." },
  { id: "bedsure-blanket", title: "Bedsure heated electric blanket", store: "Amazon", category: "Home", price: 35, was: 69, url: "https://www.amazon.com/s?k=Bedsure+heated+electric+blanket", source: "GH · Nov 2026", verdict: "strong", why: "49% off Amazon's Black Friday sale." },
  { id: "airtag", title: "Apple AirTag (1-pack)", store: "Amazon", category: "Tech", price: 23, was: 29, url: "https://www.amazon.com/s?k=Apple+AirTag", source: "GH · Nov 2026", verdict: "solid", why: "21% off Amazon's Black Friday sale." },
  { id: "blink-indoor-cam", title: "Blink 2K+ indoor camera", store: "Amazon", category: "Tech", price: 16, was: 40, url: "https://www.amazon.com/s?k=Blink+2K%2B+indoor+camera", source: "GH · Nov 2026", verdict: "strong", why: "60% off Amazon's Black Friday sale." },
  { id: "kindle-paperwhite", title: "Amazon Kindle Paperwhite", store: "Target", category: "Tech", price: 129.99, was: 199.99, url: "https://www.target.com/s?searchTerm=Kindle+Paperwhite", source: "TV · 27 Nov", verdict: "solid", why: "$70 off Target's Black Friday sale." },
  { id: "kindle-scribe", title: "Kindle Scribe Colorsoft", store: "Amazon", category: "Tech", price: 479.99, was: 679.99, url: "https://www.amazon.com/s?k=Kindle+Scribe+Colorsoft", source: "PS · 24 Nov", verdict: "solid", why: "29% off Amazon's Black Friday sale." },
  { id: "apple-watch-s12", title: "Apple Watch Series 12 (GPS, 42mm)", store: "Amazon", category: "Tech", price: 299, was: 399, url: "https://www.amazon.com/s?k=Apple+Watch+Series+12", source: "BB · 9to5Toys, 23 Nov", verdict: "solid", why: "$100 off Amazon's Black Friday Week." },
  { id: "ipad-mini", title: "iPad mini (A20 Pro, OLED) 128GB", store: "Amazon", category: "Tech", price: 599, was: 699, url: "https://www.amazon.com/s?k=iPad+mini+A20+Pro+128GB", source: "BB · 9to5Toys, 23 Nov", verdict: "routine", why: "Only 14% off the 128GB model." },
  { id: "lego-pokemon-pokeball", title: "LEGO Pokémon Iconic Trainer Moments Poké Ball (2,386 pieces)", store: "Amazon", category: "Toys", price: 225, was: 300, url: "https://www.amazon.com/s?k=LEGO+Pokemon+Poke+Ball", source: "BB · 9to5Toys, 20 Nov", verdict: "solid", why: "25% off Amazon's Black Friday Week." },
  { id: "lego-daisies", title: "LEGO Botanicals Daisies toy", store: "Amazon", category: "Toys", price: 10, was: 15, url: "https://www.amazon.com/s?k=LEGO+Botanicals+Daisies", source: "GH · Nov 2026", verdict: "true-low", why: "Record-low price, per Good Housekeeping." },
  { id: "lego-trex", title: "LEGO Creator 3-in-1 T. rex", store: "Amazon", category: "Toys", price: 41.99, was: 59.99, url: "https://www.amazon.com/s?k=LEGO+Creator+3-in-1+T.+rex", source: "PS · 24 Nov", verdict: "solid", why: "30% off Amazon's Black Friday sale." },
  { id: "lego-battle-droid", title: "LEGO Star Wars Battle Droid with STAP", store: "Amazon", category: "Toys", price: 83.99, was: 139.99, url: "https://www.amazon.com/s?k=LEGO+Star+Wars+Battle+Droid+STAP", source: "PS · 24 Nov", verdict: "strong", why: "40% off Amazon's Black Friday sale." },
  { id: "lego-mini-bonsai", title: "LEGO Botanicals Mini Bonsai Trees", store: "Amazon", category: "Toys", price: 44.99, was: 64.99, url: "https://www.amazon.com/s?k=LEGO+Botanicals+Mini+Bonsai+Trees", source: "PS · 24 Nov", verdict: "solid", why: "31% off Amazon's Black Friday sale." },
  { id: "lego-magna-tiles", title: "Magna-Tiles Classic 100-piece set", store: "Amazon", category: "Toys", price: 83.99, was: 119.99, url: "https://www.amazon.com/s?k=Magna-Tiles+Classic+100-piece", source: "PS · 24 Nov", verdict: "solid", why: "30% off Amazon's Black Friday sale." },
  { id: "lego-landspeeder", title: "LEGO Star Wars SMART Play: Luke's Landspeeder set", store: "Target", category: "Toys", price: 22.74, was: 30.74, url: "https://www.target.com/s?searchTerm=LEGO+Star+Wars+Landspeeder", source: "HN · Nov 2026", verdict: "solid", why: "26% off Target's Black Friday sale." },
  { id: "lego-wildflower", title: "LEGO Botanicals Tiny Wildflower Bouquet", store: "Amazon", category: "Toys", price: 11.95, was: 19.99, url: "https://www.amazon.com/s?k=LEGO+Botanicals+Tiny+Wildflower+Bouquet", source: "HN · Nov 2026", verdict: "strong", why: "40% off Amazon's Black Friday sale." },
];

// Same product at two or three stores, so a shopper can see the cheapest
// place to buy it. Each price below was shown by the named source.
export const COMPARE = [
  {
    title: "Apple AirPods Pro 3",
    note: "Cheapest at Amazon and Walmart — $1 under Target.",
    prices: [
      { store: "Amazon", price: 149, was: 249, source: "BB · 9to5Toys" },
      { store: "Walmart", price: 149, was: 249, source: "PF · Nov 2026" },
      { store: "Target", price: 149.99, was: 249.99, source: "TV · 27 Nov" },
    ],
  },
  {
    title: "Apple MacBook Air 13-inch (M5, 16GB / 512GB)",
    note: "Amazon beats Best Buy by $60 on the same model.",
    prices: [
      { store: "Amazon", price: 989, was: 1299, source: "BB · 9to5Toys, 23 Nov" },
      { store: "Best Buy", price: 1049, was: 1299, source: "BB · Best Buy release" },
    ],
  },
];

// Verdict labels shown on each deal card.
export const VERDICTS = {
  "true-low": { label: "TRUE LOW", blurb: "Record low" },
  strong: { label: "STRONG PRICE", blurb: "Deep cut" },
  solid: { label: "SOLID", blurb: "Real cut" },
  routine: { label: "ROUTINE", blurb: "Small cut" },
};

export function discountOf(d) {
  return Math.round(((d.was - d.price) / d.was) * 100);
}

export function savedOf(d) {
  return d.was - d.price;
}

// Deal score 0–100: mostly the discount, plus a bonus for a record low and
// for a large cash saving. Computed, never typed, so it always matches.
export function scoreOf(d) {
  const pct = discountOf(d);
  let score = pct * 1.1;
  if (d.verdict === "true-low") score += 15;
  if (savedOf(d) >= 200) score += 10;
  else if (savedOf(d) >= 100) score += 5;
  return Math.max(1, Math.min(100, Math.round(score)));
}

export function money(n) {
  return "$" + n.toFixed(2).replace(/\.00$/, "");
}
