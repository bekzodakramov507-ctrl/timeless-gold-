// ===== Mahsulotlar (keyin Supabase jadvaliga ko'chiriladi) =====
// Rasmlar: assets/products/p{id}-1.jpg va p{id}-2.jpg (zaxira manzillar js/tg-images.js ichida).
const CATS = [
  "Rings",
  "Necklaces",
  "Bracelets",
  "Bangles",
  "Chains",
  "Earrings",
  "Pendants",
  "Anklets",
  "Brooches",
];
const CAT_IMG = {
  Rings: 1,
  Necklaces: 2,
  Bracelets: 3,
  Bangles: 15,
  Chains: 20,
  Earrings: 203,
  Pendants: 204,
  Anklets: 205,
  Brooches: 206,
};
const PRODUCTS_RAW = [
  {
    id: 1,
    name: "Aurora Diamond Ring",
    cat: "Rings",
    price: 12900000,
    purity: "750",
    weight: 4.2,
    stock: 5,
    desc: "Solitaire diamond set in 18K yellow gold with a polished ring band.",
  },
  {
    id: 2,
    name: "Eternal Gem Necklace",
    cat: "Necklaces",
    price: 9800000,
    purity: "585",
    weight: 6.8,
    stock: 7,
    desc: "Fine gold chain with a brilliant-cut stone pendant.",
  },
  {
    id: 3,
    name: "Royal Cuff Bracelet",
    cat: "Bracelets",
    price: 15400000,
    purity: "750",
    weight: 14.5,
    stock: 3,
    desc: "Substantial hand-polished gold bracelet with a mirror finish.",
  },
  {
    id: 5,
    name: "925 Silver Brilliant Ring",
    cat: "Rings",
    price: 3200000,
    purity: "925",
    weight: 3.8,
    stock: 6,
    desc: "Sterling silver ring set with sparkling brilliant-cut stones.",
  },
  {
    id: 6,
    name: "Sovereign Gold Link Chain",
    cat: "Chains",
    price: 13300000,
    purity: "750",
    weight: 18.2,
    stock: 4,
    desc: "Bold gold link chain with a rich polished finish.",
  },
  {
    id: 8,
    name: "Union Wedding Rings",
    cat: "Rings",
    price: 11200000,
    purity: "585",
    weight: 8.0,
    stock: 8,
    desc: "Matching pair of polished gold rings for a wedding.",
  },
  {
    id: 9,
    name: "Brilliance Tennis Bracelet",
    cat: "Bracelets",
    price: 18600000,
    purity: "750",
    weight: 9.3,
    stock: 2,
    desc: "White gold bracelet lined with sparkling stones.",
  },
  {
    id: 10,
    name: "Heritage Silver Band Ring",
    cat: "Rings",
    price: 8400000,
    purity: "585",
    weight: 15.0,
    stock: 9,
    desc: "Classic silver-tone band ring with a polished, sculpted finish.",
  },
  {
    id: 11,
    name: "Amour Heart Pendant",
    cat: "Necklaces",
    price: 5300000,
    purity: "585",
    weight: 3.1,
    stock: 11,
    desc: "Delicate rose gold heart on a fine chain.",
  },
  {
    id: 12,
    name: "Signature Gold Wedding Ring",
    cat: "Rings",
    price: 7600000,
    purity: "750",
    weight: 6.0,
    stock: 10,
    desc: "Wide polished gold ring, a modern wedding classic.",
  },
  {
    id: 13,
    name: "Celeste Diamond Ring",
    cat: "Rings",
    price: 14800000,
    purity: "750",
    weight: 4.8,
    stock: 4,
    desc: "Fine diamond ring with a delicate pavé-set gold band.",
  },
  {
    id: 14,
    name: "Golden Drop Necklace",
    cat: "Necklaces",
    price: 8750000,
    purity: "585",
    weight: 5.9,
    stock: 8,
    desc: "Minimal yellow gold necklace with a polished drop pendant.",
  },
  {
    id: 15,
    name: "Imperial Gold Baldog",
    cat: "Bangles",
    price: 16900000,
    purity: "750",
    weight: 12.8,
    stock: 5,
    desc: "Statement gold baldog with a refined engraved surface.",
  },
  {
    id: 17,
    name: "Milan Gold Bracelet",
    cat: "Bracelets",
    price: 11900000,
    purity: "585",
    weight: 16.4,
    stock: 6,
    desc: "Bold structured gold bracelet crafted for a modern look.",
  },
  {
    id: 18,
    name: "Eternity Diamond Wedding Ring",
    cat: "Rings",
    price: 13800000,
    purity: "750",
    weight: 7.2,
    stock: 7,
    desc: "Diamond eternity ring designed to symbolize lasting commitment.",
  },
  {
    id: 19,
    name: "Solstice Gold Ring",
    cat: "Rings",
    price: 9200000,
    purity: "585",
    weight: 5.1,
    stock: 10,
    desc: "Sun-inspired gold ring with warm polished details.",
  },
  {
    id: 20,
    name: "Classic Rope Gold Chain",
    cat: "Chains",
    price: 10500000,
    purity: "750",
    weight: 17.6,
    stock: 5,
    desc: "Heavy rope-style gold chain with a rich mirror finish.",
  },
  {
    id: 21,
    name: "Moonlight Pendant",
    cat: "Necklaces",
    price: 6800000,
    purity: "585",
    weight: 4.2,
    stock: 12,
    desc: "Fine crescent pendant on a delicate gold chain.",
  },
  {
    id: 22,
    name: "Diamond Link Bracelet",
    cat: "Bracelets",
    price: 19200000,
    purity: "750",
    weight: 10.5,
    stock: 3,
    desc: "Luxurious diamond link bracelet in polished white gold.",
  },
  {
    id: 24,
    name: "Promise Gold Wedding Rings",
    cat: "Rings",
    price: 12400000,
    purity: "585",
    weight: 8.8,
    stock: 9,
    desc: "Pair of comfortable polished gold rings for everyday wear.",
  },
  {
    id: 28,
    name: "Slim Gold Bracelet",
    cat: "Bracelets",
    price: 7950000,
    purity: "585",
    weight: 7.5,
    stock: 9,
    desc: "Light and flexible gold bracelet for everyday elegance.",
  },
  {
    id: 29,
    name: "Diamond Braziletka",
    cat: "Bracelets",
    price: 17600000,
    purity: "750",
    weight: 9.1,
    stock: 4,
    desc: "Fine gold braziletka embellished with sparkling stones.",
  },
  {
    id: 30,
    name: "Classic Gold Baldog",
    cat: "Bangles",
    price: 15100000,
    purity: "750",
    weight: 13.8,
    stock: 5,
    desc: "Traditional polished gold baldog with timeless proportions.",
  },
  {
    id: 31,
    name: "Engraved Gold Baldog Pair",
    cat: "Bangles",
    price: 23800000,
    purity: "750",
    weight: 21.4,
    stock: 3,
    desc: "Pair of hand-engraved gold baldogs with detailed patterns.",
  },
  {
    id: 34,
    name: "Italian Gold Tros Chain",
    cat: "Chains",
    price: 14200000,
    purity: "750",
    weight: 19.7,
    stock: 5,
    desc: "Dense Italian-style gold chain with a premium polished finish.",
  },
  {
    id: 35,
    name: "Fine Daily Gold Tros",
    cat: "Chains",
    price: 7200000,
    purity: "585",
    weight: 8.9,
    stock: 12,
    desc: "Comfortable fine gold chain for pendant and everyday use.",
  },
  {
    id: 36,
    name: "Royal Rope Gold Tros",
    cat: "Chains",
    price: 18900000,
    purity: "750",
    weight: 24.2,
    stock: 3,
    desc: "Substantial twisted gold chain with a luxurious weight.",
  },
  {
    id: 37,
    name: "Brilliant Diamond Ring",
    cat: "Rings",
    price: 24500000,
    purity: "750",
    weight: 5.2,
    stock: 4,
    desc: "Bright diamond solitaire with a polished gold band and brilliant-cut detail.",
  },
  {
    id: 38,
    name: "Celestial Gold Baldog",
    cat: "Bangles",
    price: 17800000,
    purity: "750",
    weight: 13.4,
    stock: 5,
    desc: "Wide celestial gold baldog with sculpted, richly polished surfaces.",
  },
  {
    id: 39,
    name: "Royal Gold Bilakuzuk",
    cat: "Bracelets",
    price: 19600000,
    purity: "750",
    weight: 11.8,
    stock: 3,
    desc: "Luxury gold bilakuzuk with a radiant star-inspired pattern and diamond accents.",
  },
  {
    id: 40,
    name: "Modern Klon Gold Tros",
    cat: "Chains",
    price: 15200000,
    purity: "750",
    weight: 20.3,
    stock: 6,
    desc: "Modern klon-style gold tros chain with a bold, structured look.",
  },
  {
    id: 41,
    name: "Classic Gold Tros Chain",
    cat: "Chains",
    price: 12600000,
    purity: "585",
    weight: 16.9,
    stock: 8,
    desc: "Classic gold tros chain with interlocking links and a warm finish.",
  },
  {
    id: 49,
    name: "Antique Gold Bilakuzuk",
    cat: "Bracelets",
    price: 12800000,
    purity: "750",
    weight: 12.2,
    stock: 4,
    desc: "Antique-inspired gold bilakuzuk with fine ornamental detailing.",
  },
  {
    id: 50,
    name: "Las Vegas Gold Bilakuzuk",
    cat: "Bracelets",
    price: 8300000,
    purity: "585",
    weight: 9.1,
    stock: 7,
    desc: "Decorative gold bilakuzuk with a distinctive polished silhouette.",
  },
  {
    id: 51,
    name: "Silver Gold Bilakuzuk",
    cat: "Bracelets",
    price: 7600000,
    purity: "585",
    weight: 8.8,
    stock: 8,
    desc: "Silver and gold-toned bilakuzuk with elegant contrast.",
  },
  {
    id: 52,
    name: "Electrotype Gold Bilakuzuk",
    cat: "Bracelets",
    price: 10400000,
    purity: "750",
    weight: 10.5,
    stock: 5,
    desc: "Fine gold electrotype-style bilakuzuk with museum-inspired ornament.",
  },
  {
    id: 53,
    name: "Napoleon Diamond Marjon",
    cat: "Necklaces",
    price: 19800000,
    purity: "750",
    weight: 14.7,
    stock: 2,
    desc: "Majestic diamond marjon inspired by royal necklace craftsmanship.",
  },
  {
    id: 54,
    name: "Blue Diamond Marjon",
    cat: "Necklaces",
    price: 14200000,
    purity: "750",
    weight: 9.6,
    stock: 3,
    desc: "Blue diamond marjon with a refined brilliant-cut centerpiece.",
  },
  {
    id: 55,
    name: "Silver Lace Baldog",
    cat: "Bangles",
    price: 6800000,
    purity: "925",
    weight: 11.2,
    stock: 6,
    desc: "Sterling silver baldog with intricate lace-like patterns.",
  },
  {
    id: 56,
    name: "Silver Filigree Baldog",
    cat: "Bangles",
    price: 7200000,
    purity: "925",
    weight: 12.4,
    stock: 5,
    desc: "Hand-filigree silver baldog with detailed openwork.",
  },
  {
    id: 57,
    name: "Silver Flora Baldog",
    cat: "Bangles",
    price: 7900000,
    purity: "925",
    weight: 13.1,
    stock: 4,
    desc: "Floral silver baldog with polished and textured surfaces.",
  },
  {
    id: 58,
    name: "Silver Mosaic Baldog",
    cat: "Bangles",
    price: 8500000,
    purity: "925",
    weight: 14.3,
    stock: 4,
    desc: "Mosaic-pattern silver baldog with a refined mirror finish.",
  },
  {
    id: 43,
    name: "Princess Gold Diamond Ring",
    cat: "Rings",
    price: 24800000,
    purity: "750",
    weight: 5.4,
    stock: 4,
    desc: "Square-cut gold diamond ring with a brilliant princess setting.",
  },
  {
    id: 44,
    name: "Asscher Gold Solitaire Ring",
    cat: "Rings",
    price: 22600000,
    purity: "750",
    weight: 4.9,
    stock: 5,
    desc: "Asscher-cut solitaire ring set on a polished gold band.",
  },
  {
    id: 45,
    name: "Celeste Pavé Gold Ring",
    cat: "Rings",
    price: 18200000,
    purity: "585",
    weight: 4.6,
    stock: 6,
    desc: "Fine gold pavé ring with a delicate diamond-style band.",
  },
  {
    id: 46,
    name: "Eternity Gold Diamond Ring",
    cat: "Rings",
    price: 21400000,
    purity: "750",
    weight: 6.8,
    stock: 4,
    desc: "Gold eternity ring fully detailed with sparkling stones.",
  },
  {
    id: 47,
    name: "Solstice Gold Band Ring",
    cat: "Rings",
    price: 11200000,
    purity: "585",
    weight: 5.1,
    stock: 8,
    desc: "Warm gold band ring with polished sun-inspired details.",
  },
  {
    id: 48,
    name: "Promise Gold Wedding Ring",
    cat: "Rings",
    price: 12800000,
    purity: "585",
    weight: 6.2,
    stock: 7,
    desc: "Classic gold wedding ring with a smooth, enduring finish.",
  },
  {
    id: 59,
    name: "Emerald Gold Halo Ring",
    cat: "Rings",
    price: 21800000,
    purity: "750",
    weight: 5.8,
    stock: 4,
    desc: "Gold ring framed around a vivid emerald-green center stone.",
  },
  {
    id: 60,
    name: "Diamond Yellow Gold Ring",
    cat: "Rings",
    price: 19200000,
    purity: "750",
    weight: 5.1,
    stock: 5,
    desc: "Classic yellow gold ring with a brilliant diamond setting.",
  },
  {
    id: 61,
    name: "Izmurud Brilliant Ring",
    cat: "Rings",
    price: 23600000,
    purity: "750",
    weight: 6.2,
    stock: 3,
    desc: "Emerald brilliant ring with a polished gold prong setting.",
  },
  {
    id: 62,
    name: "Kunshi Gold Solitaire Ring",
    cat: "Rings",
    price: 17400000,
    purity: "585",
    weight: 4.7,
    stock: 6,
    desc: "Warm kunshi gold solitaire ring with a clean, elegant band.",
  },
  {
    id: 63,
    name: "Sapphire Gold Halo Ring",
    cat: "Rings",
    price: 20500000,
    purity: "750",
    weight: 5.5,
    stock: 4,
    desc: "Gold halo ring set with deep sapphire-blue stones.",
  },
  {
    id: 64,
    name: "Ruby Red Gold Ring",
    cat: "Rings",
    price: 19600000,
    purity: "750",
    weight: 5.3,
    stock: 5,
    desc: "Ruby red gold ring with a rich gemstone centerpiece.",
  },
  {
    id: 65,
    name: "Pearl Gold Crown Ring",
    cat: "Rings",
    price: 14800000,
    purity: "585",
    weight: 4.8,
    stock: 7,
    desc: "Gold crown ring with a luminous pearl center.",
  },
  {
    id: 66,
    name: "Rose Gold Blossom Ring",
    cat: "Rings",
    price: 13200000,
    purity: "585",
    weight: 4.2,
    stock: 8,
    desc: "Rose gold ring with a soft blossom-inspired silhouette.",
  },
  {
    id: 67,
    name: "Diamond Flower Gold Ring",
    cat: "Rings",
    price: 26200000,
    purity: "750",
    weight: 6.4,
    stock: 3,
    desc: "Gold flower ring with diamond petals and fine pavé detail.",
  },
  {
    id: 68,
    name: "Classic Gold Infinity Ring",
    cat: "Rings",
    price: 15800000,
    purity: "750",
    weight: 5.7,
    stock: 6,
    desc: "Infinity-inspired gold ring with polished rounded shoulders.",
  },
  {
    id: 69,
    name: "Diamond Split Shank Ring",
    cat: "Rings",
    price: 27800000,
    purity: "750",
    weight: 6.9,
    stock: 2,
    desc: "Diamond split-shank ring in polished 18K gold.",
  },
  {
    id: 70,
    name: "Emerald Pavé Gold Ring",
    cat: "Rings",
    price: 24400000,
    purity: "750",
    weight: 6.1,
    stock: 3,
    desc: "Emerald pavé ring with a precise gold setting.",
  },
  {
    id: 71,
    name: "Yellow Gold Dome Ring",
    cat: "Rings",
    price: 15400000,
    purity: "585",
    weight: 8.2,
    stock: 7,
    desc: "Wide yellow gold dome ring with a smooth sculpted finish.",
  },
  {
    id: 72,
    name: "White Gold Diamond Ring",
    cat: "Rings",
    price: 26800000,
    purity: "750",
    weight: 5.6,
    stock: 3,
    desc: "White gold diamond ring with a brilliant center stone.",
  },
  {
    id: 73,
    name: "Vintage Gold Lace Ring",
    cat: "Rings",
    price: 18900000,
    purity: "750",
    weight: 5.9,
    stock: 5,
    desc: "Vintage lace-pattern gold ring with delicate engraved detail.",
  },
  {
    id: 74,
    name: "Sapphire Pavé Gold Ring",
    cat: "Rings",
    price: 22200000,
    purity: "750",
    weight: 5.7,
    stock: 4,
    desc: "Sapphire pavé ring set in a polished gold band.",
  },
  {
    id: 75,
    name: "Diamond Marquise Gold Ring",
    cat: "Rings",
    price: 28600000,
    purity: "750",
    weight: 6.2,
    stock: 2,
    desc: "Marquise diamond ring with an elongated gold setting.",
  },
  {
    id: 76,
    name: "Rose Gold Pear Ring",
    cat: "Rings",
    price: 16700000,
    purity: "585",
    weight: 4.8,
    stock: 6,
    desc: "Rose gold ring with a pear-shaped brilliant center.",
  },
  {
    id: 77,
    name: "Izmurud Cushion Ring",
    cat: "Rings",
    price: 25200000,
    purity: "750",
    weight: 6.7,
    stock: 3,
    desc: "Cushion-cut emerald ring with a substantial gold frame.",
  },
  {
    id: 78,
    name: "Kunshi Diamond Band Ring",
    cat: "Rings",
    price: 18800000,
    purity: "585",
    weight: 7.1,
    stock: 5,
    desc: "Kunshi gold diamond band with a continuous pavé line.",
  },
  {
    id: 79,
    name: "Diamond Trio Gold Ring",
    cat: "Rings",
    price: 23400000,
    purity: "750",
    weight: 6.3,
    stock: 4,
    desc: "Three-stone diamond ring in rich yellow gold.",
  },
  {
    id: 80,
    name: "Gold Twist Diamond Ring",
    cat: "Rings",
    price: 17600000,
    purity: "585",
    weight: 5.4,
    stock: 6,
    desc: "Twisted gold band ring with two diamond accents.",
  },
  {
    id: 81,
    name: "Emerald Cut Gold Ring",
    cat: "Rings",
    price: 27400000,
    purity: "750",
    weight: 6.6,
    stock: 3,
    desc: "Emerald-cut diamond ring with an elegant gold profile.",
  },
  {
    id: 82,
    name: "Royal Gold Crown Ring",
    cat: "Rings",
    price: 25200000,
    purity: "750",
    weight: 7.8,
    stock: 3,
    desc: "Crown-shaped gold ring with a royal brilliant setting.",
  },
  {
    id: 83,
    name: "Pink Sapphire Gold Ring",
    cat: "Rings",
    price: 19800000,
    purity: "585",
    weight: 5.2,
    stock: 5,
    desc: "Pink sapphire ring set in warm rose gold.",
  },
  {
    id: 84,
    name: "Diamond Hidden Halo Ring",
    cat: "Rings",
    price: 25800000,
    purity: "750",
    weight: 6.1,
    stock: 3,
    desc: "Hidden-halo diamond ring with a polished gold band.",
  },
  {
    id: 85,
    name: "Gold Vintage Cluster Ring",
    cat: "Rings",
    price: 22100000,
    purity: "750",
    weight: 6.8,
    stock: 4,
    desc: "Vintage gold cluster ring with a detailed stone arrangement.",
  },
  {
    id: 86,
    name: "Izmurud Art Deco Ring",
    cat: "Rings",
    price: 23900000,
    purity: "750",
    weight: 5.9,
    stock: 3,
    desc: "Art Deco emerald ring with geometric gold details.",
  },
  {
    id: 87,
    name: "Diamond Cathedral Ring",
    cat: "Rings",
    price: 29200000,
    purity: "750",
    weight: 7.2,
    stock: 2,
    desc: "Cathedral-set diamond ring in polished 18K gold.",
  },
  {
    id: 88,
    name: "Yellow Gold Twist Ring",
    cat: "Rings",
    price: 14200000,
    purity: "585",
    weight: 5.8,
    stock: 7,
    desc: "Lightweight yellow gold ring with a sculpted twist.",
  },
  {
    id: 89,
    name: "Ruby Cluster Gold Ring",
    cat: "Rings",
    price: 21200000,
    purity: "750",
    weight: 6.4,
    stock: 4,
    desc: "Ruby cluster ring set with a gold halo.",
  },
  {
    id: 90,
    name: "Diamond Bezel Gold Ring",
    cat: "Rings",
    price: 24900000,
    purity: "750",
    weight: 5.7,
    stock: 3,
    desc: "Modern bezel-set diamond ring in 18K gold.",
  },
  {
    id: 91,
    name: "Pearl Halo Gold Ring",
    cat: "Rings",
    price: 18400000,
    purity: "585",
    weight: 5.1,
    stock: 6,
    desc: "Pearl halo ring with fine gold and brilliant details.",
  },
  {
    id: 92,
    name: "Green Garnet Gold Ring",
    cat: "Rings",
    price: 20300000,
    purity: "750",
    weight: 5.8,
    stock: 5,
    desc: "Green garnet ring set in a sculpted gold mount.",
  },
  {
    id: 93,
    name: "Diamond Vintage Crown Ring",
    cat: "Rings",
    price: 26400000,
    purity: "750",
    weight: 6.7,
    stock: 3,
    desc: "Vintage crown ring decorated with brilliant diamonds.",
  },
  {
    id: 94,
    name: "Gold Woven Band Ring",
    cat: "Rings",
    price: 13600000,
    purity: "585",
    weight: 6.9,
    stock: 8,
    desc: "Woven-pattern gold band ring with a soft polished edge.",
  },
  {
    id: 95,
    name: "Izmurud Modern Ring",
    cat: "Rings",
    price: 24600000,
    purity: "750",
    weight: 5.6,
    stock: 4,
    desc: "Modern emerald ring with a clean geometric gold setting.",
  },
  {
    id: 96,
    name: "Diamond Tapered Gold Ring",
    cat: "Rings",
    price: 28100000,
    purity: "750",
    weight: 6.5,
    stock: 2,
    desc: "Tapered diamond ring with a sleek gold band.",
  },
  {
    id: 97,
    name: "Rose Gold Solitaire Ring",
    cat: "Rings",
    price: 16900000,
    purity: "585",
    weight: 4.4,
    stock: 7,
    desc: "Rose gold solitaire ring with a warm modern profile.",
  },
  {
    id: 98,
    name: "Diamond Oval Gold Ring",
    cat: "Rings",
    price: 28900000,
    purity: "750",
    weight: 6.8,
    stock: 2,
    desc: "Oval diamond ring set in polished 18K gold.",
  },
  {
    id: 99,
    name: "Kunshi Vintage Ring",
    cat: "Rings",
    price: 15900000,
    purity: "585",
    weight: 5.9,
    stock: 6,
    desc: "Vintage kunshi gold ring with engraved shoulders.",
  },
  {
    id: 100,
    name: "Sapphire Oval Gold Ring",
    cat: "Rings",
    price: 22500000,
    purity: "750",
    weight: 6.1,
    stock: 4,
    desc: "Oval sapphire ring with a diamond-accent gold halo.",
  },
  {
    id: 101,
    name: "Diamond Filigree Gold Ring",
    cat: "Rings",
    price: 27600000,
    purity: "750",
    weight: 6.6,
    stock: 3,
    desc: "Filigree gold ring finished with brilliant diamonds.",
  },
  {
    id: 102,
    name: "Emerald Oval Gold Ring",
    cat: "Rings",
    price: 25400000,
    purity: "750",
    weight: 6.3,
    stock: 3,
    desc: "Oval emerald ring with a polished gold bezel.",
  },
  {
    id: 103,
    name: "Yellow Gold Wide Band Ring",
    cat: "Rings",
    price: 14800000,
    purity: "585",
    weight: 8.8,
    stock: 8,
    desc: "Wide yellow gold band ring with a mirror finish.",
  },
  {
    id: 104,
    name: "Diamond Petite Gold Ring",
    cat: "Rings",
    price: 23800000,
    purity: "750",
    weight: 4.2,
    stock: 5,
    desc: "Petite diamond ring with a fine gold band.",
  },
  {
    id: 105,
    name: "Izmurud Three Stone Ring",
    cat: "Rings",
    price: 26200000,
    purity: "750",
    weight: 6.9,
    stock: 3,
    desc: "Three-stone emerald ring in warm yellow gold.",
  },
  {
    id: 106,
    name: "Pink Gold Pavé Ring",
    cat: "Rings",
    price: 17200000,
    purity: "585",
    weight: 5.1,
    stock: 6,
    desc: "Pink gold pavé ring with a soft, brilliant finish.",
  },
  {
    id: 107,
    name: "Diamond Double Halo Ring",
    cat: "Rings",
    price: 29400000,
    purity: "750",
    weight: 7.4,
    stock: 2,
    desc: "Double-halo diamond ring in polished 18K gold.",
  },
  {
    id: 108,
    name: "Royal Emerald Gold Ring",
    cat: "Rings",
    price: 28500000,
    purity: "750",
    weight: 7.1,
    stock: 2,
    desc: "Royal emerald ring with a detailed gold diamond setting.",
  },
  {
    id: 109,
    name: "Imperial Gold Baldog",
    cat: "Bangles",
    price: 17800000,
    purity: "750",
    weight: 13.8,
    stock: 5,
    desc: "Imperial-style gold baldog with a deep polished surface.",
  },
  {
    id: 110,
    name: "Classic Silver Baldog",
    cat: "Bangles",
    price: 8200000,
    purity: "925",
    weight: 12.6,
    stock: 8,
    desc: "Classic silver baldog with a smooth rounded profile.",
  },
  {
    id: 111,
    name: "Diamond Gold Baldog",
    cat: "Bangles",
    price: 24800000,
    purity: "750",
    weight: 15.4,
    stock: 3,
    desc: "Gold baldog set with brilliant diamond details.",
  },
  {
    id: 112,
    name: "Emerald Gold Baldog",
    cat: "Bangles",
    price: 22400000,
    purity: "750",
    weight: 14.9,
    stock: 4,
    desc: "Gold baldog decorated with vivid emerald stones.",
  },
  {
    id: 113,
    name: "Filigree Silver Baldog",
    cat: "Bangles",
    price: 9100000,
    purity: "925",
    weight: 11.8,
    stock: 6,
    desc: "Silver filigree baldog with intricate openwork craftsmanship.",
  },
  {
    id: 114,
    name: "Luna Pearl Drop Earrings",
    cat: "Earrings",
    price: 8900000,
    purity: "585",
    weight: 4.1,
    stock: 8,
    desc: "Hand-polished 14K gold drop earrings with luminous pearl centers.",
  },
  {
    id: 115,
    name: "Nova Sapphire Pendant",
    cat: "Pendants",
    price: 11200000,
    purity: "750",
    weight: 5.2,
    stock: 5,
    desc: "Deep blue sapphire framed by a delicate diamond halo pendant.",
  },
  {
    id: 116,
    name: "Golden Breeze Anklet",
    cat: "Anklets",
    price: 6900000,
    purity: "585",
    weight: 7.3,
    stock: 10,
    desc: "Light curb-chain anklet with a polished sun charm.",
  },
  {
    id: 117,
    name: "Celeste Floral Brooch",
    cat: "Brooches",
    price: 9600000,
    purity: "750",
    weight: 8.6,
    stock: 4,
    desc: "Sculpted gold floral brooch set with tiny brilliant stones.",
  },
  {
    id: 118,
    name: "Aurora Hoops",
    cat: "Earrings",
    price: 7400000,
    purity: "585",
    weight: 5.8,
    stock: 9,
    desc: "Modern oval gold hoops with a softly brushed finish.",
  },
  {
    id: 119,
    name: "Ruby Heart Pendant",
    cat: "Pendants",
    price: 13400000,
    purity: "750",
    weight: 5.5,
    stock: 4,
    desc: "Ruby heart pendant suspended from an 18K gold cable chain.",
  },
  {
    id: 120,
    name: "Diamond Tennis Anklet",
    cat: "Anklets",
    price: 15800000,
    purity: "750",
    weight: 6.9,
    stock: 3,
    desc: "Fine diamond anklet in white gold for an elegant evening look.",
  },
  {
    id: 121,
    name: "Vintage Pearl Brooch",
    cat: "Brooches",
    price: 10800000,
    purity: "585",
    weight: 9.4,
    stock: 5,
    desc: "Art Deco-inspired brooch combining cultured pearls and gold.",
  },
  {
    id: 122,
    name: "Solstice Stud Earrings",
    cat: "Earrings",
    price: 6200000,
    purity: "585",
    weight: 3.4,
    stock: 12,
    desc: "Small sunburst gold studs with a satin center and diamond tips.",
  },
  {
    id: 123,
    name: "Moonstone Orbit Pendant",
    cat: "Pendants",
    price: 10100000,
    purity: "750",
    weight: 4.8,
    stock: 6,
    desc: "Oval moonstone pendant orbiting within a slim gold frame.",
  },
  {
    id: 124,
    name: "Heritage Silver Anklet",
    cat: "Anklets",
    price: 4800000,
    purity: "925",
    weight: 9.1,
    stock: 11,
    desc: "Sterling silver anklet with engraved discs and secure clasp.",
  },
  {
    id: 125,
    name: "Diamond Laurel Brooch",
    cat: "Brooches",
    price: 17600000,
    purity: "750",
    weight: 10.2,
    stock: 3,
    desc: "Laurel-leaf brooch in 18K gold with pavé-set diamonds.",
  },
  {
    id: 126,
    name: "Emerald Collar Necklace",
    cat: "Necklaces",
    price: 20500000,
    purity: "750",
    weight: 12.7,
    stock: 3,
    desc: "Structured emerald collar necklace with a polished gold base.",
  },
  {
    id: 127,
    name: "Sculpted Cuff Bracelet",
    cat: "Bracelets",
    price: 16400000,
    purity: "750",
    weight: 17.1,
    stock: 4,
    desc: "Wide sculpted gold cuff inspired by flowing organic lines.",
  },
  {
    id: 128,
    name: "Diamond Mesh Chain",
    cat: "Chains",
    price: 22100000,
    purity: "750",
    weight: 21.8,
    stock: 3,
    desc: "Flexible diamond mesh chain with a seamless gold finish.",
  },
  {
    id: 129,
    name: "Two-Tone Horizon Ring",
    cat: "Rings",
    price: 14300000,
    purity: "585",
    weight: 7.4,
    stock: 6,
    desc: "Two-tone gold ring with contrasting polished and matte bands.",
  },
  {
    id: 130,
    name: "Filigree Dome Baldog",
    cat: "Bangles",
    price: 18700000,
    purity: "750",
    weight: 14.6,
    stock: 4,
    desc: "Dome-shaped gold baldog decorated with fine openwork.",
  },
  {
    id: 131,
    name: "Enchanted Butterfly Earrings",
    cat: "Earrings",
    price: 11800000,
    purity: "750",
    weight: 4.9,
    stock: 5,
    desc: "Diamond butterfly earrings with a graceful three-dimensional form.",
  },
  {
    id: 132,
    name: "Rose Gold Bar Pendant",
    cat: "Pendants",
    price: 7800000,
    purity: "585",
    weight: 3.7,
    stock: 9,
    desc: "Minimal rose gold bar pendant engraved with a subtle horizon line.",
  },
  {
    id: 200,
    name: "Serpenti Gold Chain",
    cat: "Chains",
    price: 14600000,
    purity: "750",
    weight: 18.6,
    stock: 6,
    desc: "Fluid snake-link 18K gold chain with a polished, flexible finish.",
  },
  {
    id: 201,
    name: "Solitaire Emerald Ring",
    cat: "Rings",
    price: 23800000,
    purity: "750",
    weight: 5.8,
    stock: 4,
    desc: "Vivid emerald solitaire in an elegant 18K yellow gold setting.",
  },
  {
    id: 202,
    name: "Miroir Gold Bracelet",
    cat: "Bracelets",
    price: 16800000,
    purity: "750",
    weight: 12.4,
    stock: 5,
    desc: "Mirror-polished 18K gold bracelet with geometric links.",
  },
  {
    id: 203,
    name: "Celestial Pearl Earrings",
    cat: "Earrings",
    price: 9800000,
    purity: "585",
    weight: 4.6,
    stock: 8,
    desc: "Rose gold earrings with warm pearl drops and star details.",
  },
  {
    id: 204,
    name: "Sapphire Light Pendant",
    cat: "Pendants",
    price: 12800000,
    purity: "750",
    weight: 5.1,
    stock: 6,
    desc: "Blue sapphire pendant surrounded by fine 18K gold detailing.",
  },
  {
    id: 205,
    name: "Breeze Gold Anklet",
    cat: "Anklets",
    price: 7600000,
    purity: "585",
    weight: 7.2,
    stock: 9,
    desc: "Delicate 14K gold anklet with alternating polished beads.",
  },
  {
    id: 206,
    name: "Laurel Diamond Brooch",
    cat: "Brooches",
    price: 17600000,
    purity: "750",
    weight: 9.8,
    stock: 3,
    desc: "Diamond-laurel brooch sculpted in rich 18K gold.",
  },
  {
    id: 207,
    name: "Vintage Ruby Ring",
    cat: "Rings",
    price: 21900000,
    purity: "750",
    weight: 5.9,
    stock: 4,
    desc: "Vintage-inspired ruby ring in a detailed gold bezel.",
  },
  {
    id: 208,
    name: "Riviera Gold Necklace",
    cat: "Necklaces",
    price: 19200000,
    purity: "750",
    weight: 11.3,
    stock: 4,
    desc: "Statement Riviera necklace with polished 18K gold stations.",
  },
  {
    id: 209,
    name: "Twilight Diamond Bangles",
    cat: "Bangles",
    price: 26400000,
    purity: "750",
    weight: 18.8,
    stock: 3,
    desc: "Pair of slender gold bangles set with brilliant diamonds.",
  },
  {
    id: 210,
    name: "Clover Diamond Earrings",
    cat: "Earrings",
    price: 15400000,
    purity: "750",
    weight: 5.4,
    stock: 5,
    desc: "Diamond clover earrings in a polished white-gold setting.",
  },
  {
    id: 211,
    name: "Scalloped Gold Pendant",
    cat: "Pendants",
    price: 8400000,
    purity: "585",
    weight: 4.2,
    stock: 7,
    desc: "Rose gold scalloped pendant on a fine 14K chain.",
  },
  {
    id: 212,
    name: "Diamond Forever Bracelet",
    cat: "Bracelets",
    price: 28600000,
    purity: "750",
    weight: 10.7,
    stock: 2,
    desc: "Fine diamond bracelet with continuous 18K gold links.",
  },
  {
    id: 213,
    name: "Moonrise Gold Chain",
    cat: "Chains",
    price: 13200000,
    purity: "585",
    weight: 16.2,
    stock: 7,
    desc: "Rounded 14K gold chain with a soft satin finish.",
  },
  {
    id: 214,
    name: "Pearl Halo Ring",
    cat: "Rings",
    price: 12600000,
    purity: "585",
    weight: 4.8,
    stock: 6,
    desc: "Pearl halo ring with warm rose-gold shoulders.",
  },
  {
    id: 215,
    name: "Amethyst Evening Necklace",
    cat: "Necklaces",
    price: 17400000,
    purity: "750",
    weight: 10.5,
    stock: 4,
    desc: "Deep amethyst centerpiece on an 18K gold evening chain.",
  },
  {
    id: 216,
    name: "Sculpture Gold Bangle",
    cat: "Bangles",
    price: 19800000,
    purity: "750",
    weight: 14.1,
    stock: 4,
    desc: "Architectural gold bangle with a sculpted high-polish profile.",
  },
  {
    id: 217,
    name: "Sunburst Drop Earrings",
    cat: "Earrings",
    price: 11200000,
    purity: "585",
    weight: 5.1,
    stock: 7,
    desc: "Radiant 14K gold drop earrings with engraved sunburst texture.",
  },
  {
    id: 218,
    name: "Tanzanite Gold Pendant",
    cat: "Pendants",
    price: 16200000,
    purity: "750",
    weight: 5.7,
    stock: 4,
    desc: "Tanzanite pendant in a fine 18K gold frame.",
  },
  {
    id: 219,
    name: "Golden Silk Anklet",
    cat: "Anklets",
    price: 6800000,
    purity: "585",
    weight: 6.4,
    stock: 10,
    desc: "Flexible 14K gold silk anklet with a discreet clasp.",
  },
  {
    id: 220,
    name: "Vintage Cameo Brooch",
    cat: "Brooches",
    price: 13800000,
    purity: "585",
    weight: 8.9,
    stock: 5,
    desc: "Rose gold cameo brooch with engraved vintage borders.",
  },
  {
    id: 221,
    name: "Sapphire Signet Ring",
    cat: "Rings",
    price: 18200000,
    purity: "750",
    weight: 8.2,
    stock: 5,
    desc: "Bold sapphire signet ring handcrafted in 18K gold.",
  },
  {
    id: 222,
    name: "Diamond Petal Necklace",
    cat: "Necklaces",
    price: 22800000,
    purity: "750",
    weight: 12.8,
    stock: 3,
    desc: "Diamond petals linked into a graceful 18K gold necklace.",
  },
  {
    id: 223,
    name: "Infinity Gold Bracelet",
    cat: "Bracelets",
    price: 15700000,
    purity: "585",
    weight: 13.2,
    stock: 6,
    desc: "Interlocking infinity motifs in polished 14K gold.",
  },
].map((p) => {
  const directImages = {
    29: ["assets/products/p3-1.jpg", "assets/products/p3-2.jpg"],
    39: ["assets/products/p6-1.jpg", "assets/products/p6-2.jpg"],
    100: ["assets/products/p15-1.jpg", "assets/products/p15-2.jpg"],
    102: ["assets/products/p20-1.jpg", "assets/products/p20-2.jpg"],
    103: ["assets/products/p1-1.jpg", "assets/products/p1-2.jpg"],
    111: ["assets/products/p2-1.jpg", "assets/products/p2-2.jpg"],
    200: ["assets/products/p200-1.jpg", "assets/products/p200-2.jpg"],
    201: ["assets/products/p201-1.jpg", "assets/products/p201-2.jpg"],
    202: ["assets/products/p202-1.jpg", "assets/products/p202-2.jpg"],
    203: ["assets/products/p203-1.jpg", "assets/products/p203-2.jpg"],
    204: ["assets/products/p204-1.jpg", "assets/products/p204-2.jpg"],
    205: ["assets/products/p205-1.jpg", "assets/products/p205-2.jpg"],
    206: ["assets/products/p206-1.jpg", "assets/products/p206-2.jpg"],
    207: ["assets/products/p207-1.jpg", "assets/products/p207-2.jpg"],
    208: ["assets/products/p208-1.jpg", "assets/products/p208-2.jpg"],
    209: ["assets/products/p209-1.jpg", "assets/products/p209-2.jpg"],
    210: ["assets/products/p210-1.jpg", "assets/products/p210-2.jpg"],
    211: ["assets/products/p211-1.jpg", "assets/products/p211-2.jpg"],
    212: ["assets/products/p212-1.jpg", "assets/products/p212-2.jpg"],
    213: ["assets/products/p213-1.jpg", "assets/products/p213-2.jpg"],
    214: ["assets/products/p214-1.jpg", "assets/products/p214-2.jpg"],
    215: ["assets/products/p215-1.jpg", "assets/products/p215-2.jpg"],
    216: ["assets/products/p216-1.jpg", "assets/products/p216-2.jpg"],
    217: ["assets/products/p217-1.jpg", "assets/products/p217-2.jpg"],
    218: ["assets/products/p218-1.jpg", "assets/products/p218-2.jpg"],
    219: ["assets/products/p219-1.jpg", "assets/products/p219-2.jpg"],
    220: ["assets/products/p220-1.jpg", "assets/products/p220-2.jpg"],
    221: ["assets/products/p221-1.jpg", "assets/products/p221-2.jpg"],
    222: ["assets/products/p222-1.jpg", "assets/products/p222-2.jpg"],
    223: ["assets/products/p223-1.jpg", "assets/products/p223-2.jpg"],
  };
  return {
    ...p,
    images: directImages[p.id] || [
      `assets/products/p${p.id}-1.jpg`,
      `assets/products/p${p.id}-2.jpg`,
    ],
  };
});

const DUPLICATE_IMAGE_IDS = new Set([
  101, 59, 73, 87, 105, 13, 45, 57, 63, 69, 77, 83, 91, 97, 108, 24, 48, 66, 72,
  80, 86, 94, 5, 60, 74, 88, 61, 75, 8, 89, 104, 12, 62, 76, 90, 106, 18, 46,
  64, 70, 78, 84, 92, 98, 107, 19, 47, 65, 71, 79, 85, 93, 99, 109, 113, 55, 58,
  110, 30, 44, 56, 68, 82, 96, 31, 112, 38, 54, 50, 53, 34, 35, 36, 40, 41, 51,
  52, 37, 43, 67, 81, 95, 49, 114, 115, 116, 117, 118, 119, 120, 121, 122, 123,
  124, 125, 126, 127, 128, 129, 130, 131, 132,
]);

const PRODUCTS = PRODUCTS_RAW.filter((product) => {
  const text = `${product.name} ${product.desc}`.toLowerCase();
  return (
    product.purity !== "925" &&
    !text.includes("silver") &&
    (product.purity === "585" || product.purity === "750") &&
    product.id >= 200
  );
}).filter((product, index, products) => {
  const key = `${product.cat.toLowerCase()}|${product.name
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, " ")
    .trim()}`;
  return (
    index ===
    products.findIndex((other) => {
      const otherKey = `${other.cat.toLowerCase()}|${other.name
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, " ")
        .trim()}`;
      return otherKey === key;
    })
  );
});

// ===== Yordamchilar =====
const $ = (s) => document.querySelector(s);
const money = (n) =>
  new Intl.NumberFormat("en-US").format(n).replace(/,/g, " ") + " so'm";
const load = (k, d) => {
  try {
    return JSON.parse(localStorage.getItem(k)) ?? d;
  } catch (e) {
    return d;
  }
};
const save = (k, v) => {
  try {
    localStorage.setItem(k, JSON.stringify(v));
  } catch (e) {}
};
const esc = (s) =>
  String(s).replace(
    /[&<>"']/g,
    (c) =>
      ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[
        c
      ],
  );
const img = (src, cls = "", alt = "Timeless Gold jewelry") =>
  `<img src="${src}" class="${cls}" loading="eager" alt="${esc(alt)}" onerror="tgErr(this)">`;

const customProducts = load("tg_custom_products", []);
for (const product of customProducts) {
  if (!PRODUCTS.some((item) => item.id === product.id)) PRODUCTS.push(product);
}

const hiddenProductIds = load("tg_hidden_products", []);
for (let i = PRODUCTS.length - 1; i >= 0; i--) {
  if (hiddenProductIds.includes(PRODUCTS[i].id)) PRODUCTS.splice(i, 1);
}

const productOverrides = load("tg_product_overrides", {});
for (const product of PRODUCTS) {
  if (productOverrides[product.id])
    Object.assign(product, productOverrides[product.id]);
}

let cart = load("tg_cart", {}),
  favs = load("tg_favs", []),
  filter = "All",
  query = "";

function toast(t) {
  const e = $("#toast");
  e.textContent = t;
  e.classList.remove("hidden");
  clearTimeout(toast.t);
  toast.t = setTimeout(() => e.classList.add("hidden"), 1800);
}

function applySeasonalDecor() {
  const month = new Date().getMonth();
  const season =
    month >= 2 && month <= 4
      ? "spring"
      : month >= 5 && month <= 7
        ? "summer"
        : month >= 8 && month <= 10
          ? "autumn"
          : "winter";
  const decorations = {
    spring: {
      label: "BAHOR",
      symbol: "✿",
      accent: "#a8b879",
      glow: "rgba(168,184,121,.16)",
      particles: ["✿", "❀", "❁"],
    },
    summer: {
      label: "YOZ",
      symbol: "☼",
      accent: "#e4b64d",
      glow: "rgba(228,182,77,.18)",
      particles: [],
    },
    autumn: {
      label: "KUZ",
      symbol: "🍂",
      accent: "#c98245",
      glow: "rgba(201,130,69,.17)",
      particles: ["🍂", "🍁", "🍂"],
    },
    winter: {
      label: "",
      symbol: "",
      accent: "#d4a437",
      glow: "rgba(212,164,55,.12)",
      particles: [],
    },
  };
  const decor = decorations[season];
  document.body.dataset.season = season;
  document.body.style.setProperty("--season-accent", decor.accent);
  document.body.style.setProperty("--season-glow", decor.glow);
  $("#seasonDecor").textContent = `${decor.symbol}  ${decor.label}`;
  const particleLayer = $("#seasonalParticles");
  particleLayer.replaceChildren();
  decor.particles.forEach((symbol, index) => {
    const count = season === "spring" ? 14 : season === "autumn" ? 18 : 24;
    for (let i = index; i < count; i += decor.particles.length) {
      const particle = document.createElement("span");
      particle.className = "season-particle";
      particle.textContent = symbol;
      particle.style.setProperty(
        "--particle-left",
        `${(i * 37 + index * 19) % 100}%`,
      );
      particle.style.setProperty(
        "--particle-delay",
        `${-((i * 13 + index * 7) % 24)}s`,
      );
      particle.style.setProperty(
        "--particle-duration",
        `${14 + ((i * 7) % 14)}s`,
      );
      particle.style.setProperty(
        "--particle-drift",
        `${((i * 29) % 150) - 75}px`,
      );
      particle.style.setProperty(
        "--particle-size",
        `${0.75 + ((i * 17) % 8) / 10}rem`,
      );
      particleLayer.append(particle);
    }
  });
}

// ===== Katalog =====
function card(p) {
  const fav = favs.includes(p.id);
  return `<article class="card group bg-neutral-900/60 border border-neutral-800 hover:border-gold-500/50 rounded-2xl overflow-hidden transition">
    <div class="relative aspect-square overflow-hidden cursor-pointer" data-open="${p.id}">
      ${img(p.images[0], "w-full h-full object-cover", p.name)}
      <span class="absolute top-3 left-3 text-[10px] tracking-widest bg-black/70 text-gold-400 px-2 py-1 rounded-full">${esc(p.cat.toUpperCase())}</span>
      <button data-fav="${p.id}" aria-label="Favorite" class="absolute top-3 right-3 w-9 h-9 rounded-full bg-black/70 grid place-items-center ${fav ? "text-gold-400" : "text-white"}">${fav ? "♥" : "♡"}</button>
    </div>
    <div class="p-4">
      <h3 class="font-serif text-xl leading-tight cursor-pointer" data-open="${p.id}">${esc(p.name)}</h3>
      <p class="text-xs text-neutral-500 mt-1 line-clamp-2">${esc(p.desc)}</p>
      <p class="text-gold-400 font-semibold mt-2">${money(p.price)}</p>
      <p class="text-xs mt-1 ${p.stock < 4 ? "text-red-400" : "text-neutral-500"}">${p.stock > 0 ? `In stock: ${p.stock}` : "Out of stock"}</p>
      <button data-add="${p.id}" ${p.stock < 1 ? "disabled" : ""} class="mt-3 w-full bg-gold-500 hover:bg-gold-400 disabled:opacity-40 text-black text-sm font-semibold rounded-full py-2 transition">Add to cart</button>
    </div></article>`;
}
function renderCats() {
  $("#cats").innerHTML = CATS.map(
    (c) =>
      `<button data-cat="${esc(c)}" class="group relative aspect-square rounded-2xl overflow-hidden border border-neutral-800 hover:border-gold-500">${img(`assets/products/p${CAT_IMG[c]}-1.jpg`, "w-full h-full object-cover opacity-70 group-hover:opacity-100 transition", `${c} jewelry`)}<span class="absolute inset-x-0 bottom-0 p-3 bg-gradient-to-t from-black to-transparent font-serif text-lg">${esc(c)}</span></button>`,
  ).join("");
  $("#filters").innerHTML = ["All", ...CATS]
    .map(
      (c) =>
        `<button data-cat="${esc(c)}" class="px-4 py-1.5 rounded-full border ${c === filter ? "bg-gold-500 text-black border-gold-500" : "border-neutral-700 hover:border-gold-500"}">${esc(c)}</button>`,
    )
    .join("");
}
function renderGrid() {
  const q = query.trim().toLowerCase();
  const list = PRODUCTS.filter(
    (p) =>
      (filter === "All" || p.cat === filter) &&
      (!q || (p.name + p.cat + p.desc).toLowerCase().includes(q)),
  );
  $("#grid").innerHTML = list.map(card).join("");
  $("#empty").classList.toggle("hidden", list.length > 0);
  const seenCategories = new Set();
  const newCollection = [...PRODUCTS]
    .reverse()
    .filter((p) => {
      if (seenCategories.has(p.cat)) return false;
      seenCategories.add(p.cat);
      return true;
    })
    .slice(0, 4);
  $("#newGrid").innerHTML = newCollection.map(card).join("");
  renderCats();
}

// ===== Savat / sevimlilar =====
const cartItems = () =>
  Object.entries(cart)
    .map(([id, q]) => ({ p: PRODUCTS.find((x) => x.id == id), q }))
    .filter((i) => i.p);
const cartTotal = () => cartItems().reduce((s, i) => s + i.p.price * i.q, 0);
function badges() {
  const n = cartItems().reduce((s, i) => s + i.q, 0);
  $("#cartCount").textContent = n;
  $("#cartCount").classList.toggle("hidden", !n);
  $("#favCount").textContent = favs.length;
  $("#favCount").classList.toggle("hidden", !favs.length);
  save("tg_cart", cart);
  save("tg_favs", favs);
}
function addToCart(id, qty = 1) {
  const p = PRODUCTS.find((x) => x.id == id);
  const cur = cart[id] || 0;
  if (cur + qty > p.stock) {
    toast(`Only ${p.stock} in stock`);
    return false;
  }
  cart[id] = cur + qty;
  badges();
  toast("Added to cart");
  if (drawerMode === "cart") openCart();
  return true;
}
function toggleFav(id) {
  favs = favs.includes(id) ? favs.filter((x) => x !== id) : [...favs, id];
  badges();
  renderGrid();
  if (drawerMode === "fav") openFavs();
}

let drawerMode = null;
function openDrawer() {
  drawerMode = drawerMode || "x";
  $("#drawer").classList.remove("translate-x-full");
  $("#overlay").classList.remove("hidden");
}
function closeAll() {
  drawerMode = null;
  $("#drawer").classList.add("translate-x-full");
  $("#overlay").classList.add("hidden");
  closeModal();
}
function openCart() {
  drawerMode = "cart";
  $("#drawerTitle").textContent = "Your Cart";
  const items = cartItems();
  $("#drawerBody").innerHTML = items.length
    ? items
        .map(
          ({
            p,
            q,
          }) => `<div class="flex gap-3">${img(p.images[0], "w-20 h-20 rounded-xl object-cover", p.name)}<div class="flex-1 min-w-0"><p class="font-serif text-lg leading-tight">${esc(p.name)}</p><p class="text-gold-400 text-sm">${money(p.price)}</p>
    <div class="flex items-center gap-2 mt-2 text-sm"><button data-dec="${p.id}" class="w-7 h-7 rounded-full border border-neutral-700">−</button><span>${q}</span><button data-inc="${p.id}" class="w-7 h-7 rounded-full border border-neutral-700">+</button><button data-del="${p.id}" class="ml-auto text-neutral-500 hover:text-red-400 text-xs">Remove</button></div></div></div>`,
        )
        .join("")
    : '<p class="text-neutral-500 text-center py-16">Your cart is empty.</p>';
  $("#drawerFoot").innerHTML = items.length
    ? `<div class="flex justify-between text-sm text-neutral-400"><span>Subtotal</span><span>${money(cartTotal())}</span></div><div class="flex justify-between text-lg mt-1"><span>Total</span><span class="text-gold-400 font-semibold">${money(cartTotal())}</span></div><button id="checkoutBtn" class="mt-4 w-full bg-gold-500 text-black font-semibold rounded-full py-3">Checkout</button>`
    : "";
  openDrawer();
}
function openFavs() {
  drawerMode = "fav";
  $("#drawerTitle").textContent = "Favorites";
  const list = PRODUCTS.filter((p) => favs.includes(p.id));
  $("#drawerBody").innerHTML = list.length
    ? list
        .map(
          (p) =>
            `<div class="flex gap-3 items-center">${img(p.images[0], "w-20 h-20 rounded-xl object-cover", p.name)}<div class="flex-1"><p class="font-serif text-lg leading-tight">${esc(p.name)}</p><p class="text-gold-400 text-sm">${money(p.price)}</p></div><button data-add="${p.id}" class="text-xs bg-gold-500 text-black rounded-full px-3 py-1.5">Add</button><button data-fav="${p.id}" class="text-gold-400">♥</button></div>`,
        )
        .join("")
    : '<p class="text-neutral-500 text-center py-16">No favorites yet.</p>';
  $("#drawerFoot").innerHTML = "";
  openDrawer();
}

// ===== Modal (mahsulot, checkout, login) =====
function showModal(html) {
  $("#modalBox").innerHTML =
    `<button id="modalClose" class="absolute top-3 right-4 text-3xl z-10" aria-label="Close">×</button>` +
    html;
  $("#modal").classList.remove("hidden");
  $("#modal").classList.add("flex");
  $("#overlay").classList.remove("hidden");
}
function closeModal() {
  $("#modal").classList.add("hidden");
  $("#modal").classList.remove("flex");
  if (!drawerMode) $("#overlay").classList.add("hidden");
}
function openProduct(id) {
  const p = PRODUCTS.find((x) => x.id == id);
  let qty = 1;
  const similar = PRODUCTS.filter((x) => x.cat === p.cat && x.id !== p.id)
    .concat(PRODUCTS.filter((x) => x.cat !== p.cat))
    .slice(0, 3);
  showModal(`<div class="grid md:grid-cols-2 gap-6 p-5 md:p-8">
    <div><div class="aspect-square rounded-2xl overflow-hidden border border-neutral-800">${img(p.images[0], "w-full h-full object-cover", p.name).replace("<img", '<img id="mainImg"')}</div>
      <div class="flex gap-2 mt-3">${p.images.map((s, i) => `<button data-gal="${s}" class="w-20 h-20 rounded-xl overflow-hidden border border-neutral-700 hover:border-gold-500">${img(s, "w-full h-full object-cover", `${p.name} view ${i + 1}`)}</button>`).join("")}</div></div>
    <div><p class="text-gold-400 text-xs tracking-widest">${esc(p.cat.toUpperCase())}</p><h2 class="font-serif text-4xl mt-1">${esc(p.name)}</h2>
      <p class="text-gold-400 text-2xl font-semibold mt-3">${money(p.price)}</p><p class="text-neutral-400 mt-4">${esc(p.desc)}</p>
      <dl class="grid grid-cols-3 gap-3 mt-5 text-sm"><div class="bg-neutral-900 rounded-xl p-3"><dt class="text-neutral-500 text-xs">Purity</dt><dd>${p.purity}</dd></div><div class="bg-neutral-900 rounded-xl p-3"><dt class="text-neutral-500 text-xs">Weight</dt><dd>${p.weight} g</dd></div><div class="bg-neutral-900 rounded-xl p-3"><dt class="text-neutral-500 text-xs">In stock</dt><dd>${p.stock}</dd></div></dl>
      <div class="flex items-center gap-3 mt-6"><button id="qMinus" class="w-9 h-9 rounded-full border border-neutral-700">−</button><span id="qVal" class="w-6 text-center">1</span><button id="qPlus" class="w-9 h-9 rounded-full border border-neutral-700">+</button></div>
      <div class="flex gap-3 mt-5"><button id="mAdd" class="flex-1 border border-gold-500 text-gold-400 rounded-full py-3 hover:bg-gold-500 hover:text-black transition">Add to cart</button><button id="mBuy" class="flex-1 bg-gold-500 text-black font-semibold rounded-full py-3">Buy now</button></div>
      <button data-fav="${p.id}" class="mt-3 text-sm text-neutral-400 hover:text-gold-400">${favs.includes(p.id) ? "♥ In favorites" : "♡ Add to favorites"}</button></div></div>
    <div class="px-5 md:px-8 pb-8"><h3 class="font-serif text-2xl mb-3">Similar products</h3><div class="grid grid-cols-3 gap-3">${similar.map((s) => `<button data-open="${s.id}" class="text-left">${img(s.images[0], "rounded-xl aspect-square object-cover w-full", s.name)}<p class="text-sm mt-1">${esc(s.name)}</p></button>`).join("")}</div></div>`);
  $("#qMinus").onclick = () => {
    qty = Math.max(1, qty - 1);
    $("#qVal").textContent = qty;
  };
  $("#qPlus").onclick = () => {
    qty = Math.min(p.stock, qty + 1);
    $("#qVal").textContent = qty;
  };
  $("#mAdd").onclick = () => addToCart(p.id, qty);
  $("#mBuy").onclick = () => {
    if (addToCart(p.id, qty)) {
      closeModal();
      openCheckout();
    }
  };
}
function openCheckout() {
  if (!cartItems().length) return toast("Cart is empty");
  $("#drawer").classList.add("translate-x-full");
  drawerMode = null;
  showModal(`<form id="coForm" class="p-6 md:p-8 space-y-3"><h2 class="font-serif text-3xl mb-2">Checkout</h2>
    <input name="name" required placeholder="Full name" class="w-full bg-black border border-neutral-800 rounded-xl px-4 py-3">
    <input name="phone" required placeholder="Phone (+998…)" pattern="[+0-9 ()-]{7,}" class="w-full bg-black border border-neutral-800 rounded-xl px-4 py-3">
    <input name="address" required placeholder="Delivery address" class="w-full bg-black border border-neutral-800 rounded-xl px-4 py-3">
    <select name="pay" class="w-full bg-black border border-neutral-800 rounded-xl px-4 py-3"><option>Cash on delivery</option><option>Card on delivery</option></select>
    <div class="border-t border-neutral-800 pt-3 text-sm">${cartItems()
      .map(
        ({ p, q }) =>
          `<div class="flex justify-between py-0.5"><span>${esc(p.name)} × ${q}</span><span>${money(p.price * q)}</span></div>`,
      )
      .join(
        "",
      )}<div class="flex justify-between text-lg mt-2"><span>Total</span><span class="text-gold-400 font-semibold">${money(cartTotal())}</span></div></div>
    <button class="w-full bg-gold-500 text-black font-semibold rounded-full py-3">Place order</button></form>`);
  $("#coForm").onsubmit = (e) => {
    e.preventDefault();
    const f = Object.fromEntries(new FormData(e.target));
    const order = {
      id: "TG-" + Date.now().toString().slice(-7),
      date: new Date().toISOString(),
      ...f,
      items: cartItems().map(({ p, q }) => ({
        id: p.id,
        name: p.name,
        qty: q,
        price: p.price,
      })),
      total: cartTotal(),
      status: "new",
    };
    const orders = load("tg_orders", []);
    orders.push(order);
    save("tg_orders", orders);
    cart = {};
    badges();
    $("#modalBox").innerHTML =
      `<div class="p-10 text-center"><p class="text-5xl">✦</p><h2 class="font-serif text-3xl mt-3">Thank you!</h2><p class="text-neutral-400 mt-2">Order <b class="text-gold-400">${order.id}</b> received. We will contact you shortly.</p><button id="modalClose" class="mt-6 bg-gold-500 text-black rounded-full px-8 py-2.5 font-semibold">Continue shopping</button></div>`;
  };
}

// ===== Admin panel =====
const ADMIN_STORAGE_KEY = "tg_admin_account";
const getAdminAccount = () => {
  const account = load(ADMIN_STORAGE_KEY, null);
  if (account) return account;
  const defaultAccount = { username: "admin", password: "admin123" };
  save(ADMIN_STORAGE_KEY, defaultAccount);
  return defaultAccount;
};

function openAdminLogin() {
  showModal(
    `<form id="adminLoginForm" class="p-6 md:p-8 max-w-md mx-auto space-y-4"><p class="text-gold-400 text-xs tracking-widest">ADMINISTRATION</p><h2 class="font-serif text-3xl">Admin Login</h2><input id="adminUser" required placeholder="Username" class="w-full bg-black border border-neutral-800 rounded-xl px-4 py-3"><input id="adminPass" type="password" required placeholder="Password" class="w-full bg-black border border-neutral-800 rounded-xl px-4 py-3"><p id="adminLoginError" class="text-sm text-red-400 h-5"></p><button class="w-full bg-gold-500 text-black font-semibold rounded-full py-3">Login to Admin</button></form>`,
  );
  $("#adminLoginForm").onsubmit = (e) => {
    e.preventDefault();
    const account = getAdminAccount();
    if (
      $("#adminUser").value.trim() === account.username &&
      $("#adminPass").value === account.password
    ) {
      sessionStorage.setItem("tg_admin_session", "true");
      openAdminPanel();
    } else
      $("#adminLoginError").textContent = "Incorrect username or password.";
  };
}

function openAdminPanel() {
  const orders = load("tg_orders", []);
  const total = orders.reduce(
    (sum, order) => sum + Number(order.total || 0),
    0,
  );
  showModal(
    `<div class="p-5 md:p-7"><div class="flex items-start justify-between gap-4"><div><p class="text-gold-400 text-xs tracking-widest">TIMELESS GOLD</p><h2 class="font-serif text-3xl mt-1">Admin Panel</h2></div><button id="adminLogout" class="border border-neutral-700 rounded-full px-4 py-2 text-sm hover:border-gold-500">Logout</button></div><div class="grid grid-cols-2 md:grid-cols-4 gap-3 my-6"><div class="bg-neutral-900 rounded-xl p-4"><p class="text-neutral-500 text-xs">Products</p><p class="text-2xl font-serif mt-1">${PRODUCTS.length}</p></div><div class="bg-neutral-900 rounded-xl p-4"><p class="text-neutral-500 text-xs">Orders</p><p class="text-2xl font-serif mt-1">${orders.length}</p></div><div class="bg-neutral-900 rounded-xl p-4 col-span-2"><p class="text-neutral-500 text-xs">Revenue</p><p class="text-xl text-gold-400 font-semibold mt-2">${money(total)}</p></div></div><div class="flex gap-2 mb-4"><button data-admin-tab="orders" class="admin-tab px-4 py-2 rounded-full border border-gold-500 bg-gold-500 text-black">Orders</button><button data-admin-tab="products" class="admin-tab px-4 py-2 rounded-full border border-neutral-700">Products</button></div><div id="adminContent" class="max-h-[55vh] overflow-y-auto"></div></div>`,
  );
  renderAdminOrders();
  $("#adminLogout").onclick = () => {
    sessionStorage.removeItem("tg_admin_session");
    closeModal();
    toast("Admin logged out");
  };
}

function renderAdminOrders() {
  const orders = load("tg_orders", []);
  $("#adminContent").innerHTML = orders.length
    ? [...orders]
        .reverse()
        .map(
          (order) =>
            `<article class="border border-neutral-800 rounded-xl p-4 mb-3"><div class="flex justify-between gap-3"><div><p class="font-semibold">${esc(order.id)}</p><p class="text-neutral-500 text-xs mt-1">${esc(order.name || "Guest")} · ${esc(order.phone || "")}</p></div><select data-order-status="${esc(order.id)}" class="bg-black border border-neutral-800 rounded-lg px-2 py-1 text-xs"><option${order.status === "new" ? " selected" : ""}>new</option><option${order.status === "processing" ? " selected" : ""}>processing</option><option${order.status === "delivered" ? " selected" : ""}>delivered</option><option${order.status === "cancelled" ? " selected" : ""}>cancelled</option></select></div><p class="text-gold-400 mt-3">${money(order.total || 0)}</p><p class="text-neutral-400 text-xs mt-2">${esc(order.address || "")}</p></article>`,
        )
        .join("")
    : '<p class="text-neutral-500 text-center py-12">No orders yet.</p>';
}

function renderAdminProducts() {
  $("#adminContent").innerHTML =
    `<div class="grid md:grid-cols-2 gap-5"><form id="adminProductForm" class="border border-neutral-800 rounded-xl p-4 space-y-3"><h3 class="font-serif text-xl">New Gold Product</h3><input name="name" required placeholder="Product name" class="w-full bg-black border border-neutral-800 rounded-lg px-3 py-2"><select name="cat" class="w-full bg-black border border-neutral-800 rounded-lg px-3 py-2">${CATS.map((cat) => `<option>${esc(cat)}</option>`).join("")}</select><div class="grid grid-cols-2 gap-2"><input name="price" type="number" min="1" required placeholder="Price (UZS)" class="w-full bg-black border border-neutral-800 rounded-lg px-3 py-2"><select name="purity" class="w-full bg-black border border-neutral-800 rounded-lg px-3 py-2"><option value="750">750 / 18K</option><option value="585">585 / 14K</option></select></div><div class="grid grid-cols-2 gap-2"><input name="weight" type="number" min="0.1" step="0.1" required placeholder="Weight (g)" class="w-full bg-black border border-neutral-800 rounded-lg px-3 py-2"><input name="stock" type="number" min="1" required placeholder="Stock" class="w-full bg-black border border-neutral-800 rounded-lg px-3 py-2"></div><textarea name="desc" required placeholder="Product description" class="w-full min-h-20 bg-black border border-neutral-800 rounded-lg px-3 py-2"></textarea><input name="image" type="file" accept="image/*" required class="w-full text-sm text-neutral-400 file:mr-3 file:border-0 file:rounded-full file:px-4 file:py-2 file:bg-gold-500 file:text-black"><button class="w-full bg-gold-500 text-black font-semibold rounded-full py-2.5">Add Product</button></form><div class="space-y-2 max-h-[65vh] overflow-y-auto">${PRODUCTS.map((p) => `<div class="flex items-center gap-3 border border-neutral-800 rounded-xl p-3"><img src="${p.images[0]}" class="w-14 h-14 rounded-lg object-cover" alt="${esc(p.name)}"><div class="flex-1 min-w-0"><p class="font-serif leading-tight">${esc(p.name)}</p><p class="text-xs text-neutral-500">${esc(p.cat)} · ${p.purity}</p></div><p class="text-gold-400 text-sm">${money(p.price)}</p></div>`).join("")}</div></div>`;

  $("#adminProductForm").onsubmit = (e) => {
    e.preventDefault();
    const form = new FormData(e.target);
    const file = form.get("image");
    const reader = new FileReader();
    reader.onload = () => {
      const maxId = PRODUCTS.reduce(
        (max, product) => Math.max(max, Number(product.id) || 0),
        223,
      );
      const product = {
        id: maxId + 1,
        name: String(form.get("name")).trim(),
        cat: String(form.get("cat")),
        price: Number(form.get("price")),
        purity: String(form.get("purity")),
        weight: Number(form.get("weight")),
        stock: Number(form.get("stock")),
        desc: String(form.get("desc")).trim(),
        images: [String(reader.result), String(reader.result)],
      };
      const custom = load("tg_custom_products", []);
      custom.push(product);
      save("tg_custom_products", custom);
      PRODUCTS.push(product);
      renderGrid();
      badges();
      renderAdminProducts();
      openAdminPanel();
      toast("Product added");
    };
    reader.readAsDataURL(file);
  };

  const cards = [...$("#adminContent").querySelectorAll("img.w-14")].map(
    (image) => image.closest(".flex.items-center"),
  );
  cards.forEach((card, index) => {
    const product = PRODUCTS[index];
    if (!product) return;
    const actions = document.createElement("div");
    actions.className = "flex gap-2 mt-2";
    actions.innerHTML = `<button data-admin-edit="${product.id}" class="flex-1 border border-gold-500/50 text-gold-400 rounded-full py-1.5 text-xs">Edit</button><button data-admin-delete="${product.id}" class="flex-1 border border-red-400/40 text-red-400 rounded-full py-1.5 text-xs">Delete</button>`;
    card.append(actions);
  });
}

function openAdminEditProduct(id) {
  const product = PRODUCTS.find((item) => item.id === id);
  if (!product) return;
  showModal(
    `<form id="editProductForm" class="p-6 space-y-3"><h2 class="font-serif text-3xl mb-2">Edit Product</h2><input name="name" required value="${esc(product.name)}" class="w-full bg-black border border-neutral-800 rounded-lg px-3 py-2"><select name="cat" class="w-full bg-black border border-neutral-800 rounded-lg px-3 py-2">${CATS.map((cat) => `<option${cat === product.cat ? " selected" : ""}>${esc(cat)}</option>`).join("")}</select><div class="grid grid-cols-2 gap-2"><input name="price" type="number" min="1" required value="${product.price}" class="w-full bg-black border border-neutral-800 rounded-lg px-3 py-2"><select name="purity" class="w-full bg-black border border-neutral-800 rounded-lg px-3 py-2"><option value="750"${product.purity === "750" ? " selected" : ""}>750 / 18K</option><option value="585"${product.purity === "585" ? " selected" : ""}>585 / 14K</option></select></div><div class="grid grid-cols-2 gap-2"><input name="weight" type="number" min="0.1" step="0.1" required value="${product.weight}" class="w-full bg-black border border-neutral-800 rounded-lg px-3 py-2"><input name="stock" type="number" min="0" required value="${product.stock}" class="w-full bg-black border border-neutral-800 rounded-lg px-3 py-2"></div><textarea name="desc" required class="w-full min-h-20 bg-black border border-neutral-800 rounded-lg px-3 py-2">${esc(product.desc)}</textarea><input name="image" type="file" accept="image/*" class="w-full text-sm text-neutral-400 file:mr-3 file:border-0 file:rounded-full file:px-4 file:py-2 file:bg-gold-500 file:text-black"><button class="w-full bg-gold-500 text-black font-semibold rounded-full py-3">Save Changes</button></form>`,
  );
  $("#editProductForm").onsubmit = (e) => {
    e.preventDefault();
    const form = new FormData(e.target);
    const updated = {
      name: String(form.get("name")).trim(),
      cat: String(form.get("cat")),
      price: Number(form.get("price")),
      purity: String(form.get("purity")),
      weight: Number(form.get("weight")),
      stock: Number(form.get("stock")),
      desc: String(form.get("desc")).trim(),
    };

    const image = form.get("image");
    const applyUpdate = () => {
      if (image && image.size) {
        updated.images = [product.imagePreview, product.imagePreview];
      }
      Object.assign(product, updated);
      if (updated.images) product.images = updated.images;
      const custom = load("tg_custom_products", []);
      const customIndex = custom.findIndex((item) => item.id === id);
      if (customIndex >= 0) {
        custom[customIndex] = product;
        save("tg_custom_products", custom);
      } else {
        const overrides = load("tg_product_overrides", {});
        overrides[id] = updated;
        save("tg_product_overrides", overrides);
      }
      renderGrid();
      badges();
      closeModal();
      openAdminPanel();
      renderAdminProducts();
      toast("Product updated");
    };

    if (image && image.size) {
      const reader = new FileReader();
      reader.onload = () => {
        product.imagePreview = String(reader.result);
        applyUpdate();
      };
      reader.readAsDataURL(image);
      return;
    }
    applyUpdate();
  };
}

function deleteAdminProduct(id) {
  if (!confirm("Delete this product?")) return;
  const hidden = load("tg_hidden_products", []);
  if (!hidden.includes(id)) hidden.push(id);
  save("tg_hidden_products", hidden);
  const custom = load("tg_custom_products", []).filter(
    (item) => item.id !== id,
  );
  save("tg_custom_products", custom);
  const index = PRODUCTS.findIndex((item) => item.id === id);
  if (index >= 0) PRODUCTS.splice(index, 1);
  renderGrid();
  badges();
  openAdminPanel();
  renderAdminProducts();
  toast("Product deleted");
}

// ===== Hodisalar =====
document.addEventListener("click", (e) => {
  const t = e.target.closest(
    "[data-open],[data-fav],[data-add],[data-cat],[data-inc],[data-dec],[data-del],[data-gal],[data-admin-edit],[data-admin-delete],#cartBtn,#favBtn,#drawerClose,#overlay,#modalClose,#checkoutBtn,#loginBtn,#menuBtn,#mobileNav a",
  );
  if (!t) return;
  const d = t.dataset;
  if (d.adminEdit) return openAdminEditProduct(+d.adminEdit);
  if (d.adminDelete) return deleteAdminProduct(+d.adminDelete);
  if (d.open) return openProduct(+d.open);
  if (d.fav)
    return (
      toggleFav(+d.fav),
      $("#mAdd") &&
        $("#modal").classList.contains("flex") &&
        openProduct(+d.fav)
    );
  if (d.add) return addToCart(+d.add);
  if (d.cat) {
    filter = d.cat;
    renderGrid();
    return document
      .getElementById("shop")
      .scrollIntoView({ behavior: "smooth" });
  }
  if (d.inc) {
    addToCart(+d.inc);
    return openCart();
  }
  if (d.dec) {
    const id = +d.dec;
    cart[id] > 1 ? cart[id]-- : delete cart[id];
    badges();
    return openCart();
  }
  if (d.del) {
    delete cart[+d.del];
    badges();
    return openCart();
  }
  if (d.gal) {
    const m = $("#mainImg");
    m.dataset.step = 0;
    return (m.src = d.gal);
  }
  switch (t.id) {
    case "cartBtn":
      return openCart();
    case "favBtn":
      return openFavs();
    case "checkoutBtn":
      return openCheckout();
    case "drawerClose":
    case "overlay":
    case "modalClose":
      return t.id === "modalClose" ? closeModal() : closeAll();
    case "menuBtn":
      return $("#mobileNav").classList.toggle("hidden");
    case "loginBtn":
      return sessionStorage.getItem("tg_admin_session") === "true"
        ? openAdminPanel()
        : openAdminLogin();
  }
  if (t.matches("#mobileNav a")) $("#mobileNav").classList.add("hidden");
});
document.addEventListener("change", (e) => {
  const select = e.target.closest("[data-order-status]");
  if (!select) return;
  const orders = load("tg_orders", []);
  const order = orders.find((item) => item.id === select.dataset.orderStatus);
  if (order) {
    order.status = select.value;
    save("tg_orders", orders);
  }
});

document.addEventListener("click", (e) => {
  const tab = e.target.closest("[data-admin-tab]");
  if (!tab) return;
  document.querySelectorAll("[data-admin-tab]").forEach((button) => {
    button.className =
      "admin-tab px-4 py-2 rounded-full border border-neutral-700";
  });
  tab.className =
    "admin-tab px-4 py-2 rounded-full border border-gold-500 bg-gold-500 text-black";
  tab.dataset.adminTab === "orders"
    ? renderAdminOrders()
    : renderAdminProducts();
});

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") closeAll();
});
["#search", "#searchM"].forEach((s) =>
  $(s).addEventListener("input", (e) => {
    query = e.target.value;
    renderGrid();
    if (query)
      document.getElementById("shop").scrollIntoView({ behavior: "smooth" });
  }),
);
$("#newsForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const list = load("tg_news", []);
  list.push($("#newsEmail").value.trim());
  save("tg_news", list);
  $("#newsMsg").textContent = "Thank you for subscribing!";
  $("#newsMsg").className = "mt-3 text-sm h-5 text-gold-400";
  e.target.reset();
});

badges();
renderGrid();
applySeasonalDecor();
