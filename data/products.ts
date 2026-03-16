export type ProductCategory = "Handbags" | "Shoulder Bags" | "Wallets";

export type Product = {
  id: string;
  name: string;
  description: string;
  price: number;
  // High-level grouping for legacy sections if needed
  type: "Bag" | "Wallet";
  category: ProductCategory;
  image: string;
};

export const products: Product[] = [
  {
    id: "bag-aurum-tote",
    name: "Aurum Signature Tote",
    description: "Hand-finished calfskin tote with muted gold hardware.",
    price: 2850,
    type: "Bag",
    category: "Handbags",
    image:
      "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=900&q=80"
  },
  {
    id: "bag-noir-satchel",
    name: "Noir Atelier Satchel",
    description: "Structured satchel with sculpted silhouette and deep sheen.",
    price: 3150,
    type: "Bag",
    category: "Shoulder Bags",
    image:
      "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?auto=format&fit=crop&w=900&q=80"
  },
  {
    id: "bag-lumiere-mini",
    name: "Lumière Mini Trunk",
    description: "Compact trunk bag with velvet-soft interior.",
    price: 2680,
    type: "Bag",
    category: "Handbags",
    image:
      "https://images.unsplash.com/photo-1612815154858-60aa4c59eaa6?auto=format&fit=crop&w=900&q=80"
  },
  {
    id: "wallet-seren-wallet",
    name: "Seren Bifold Wallet",
    description: "Featherweight wallet with hand-painted edges.",
    price: 780,
    type: "Wallet",
    category: "Wallets",
    image:
      "https://images.unsplash.com/photo-1627123424574-724758594e93?auto=format&fit=crop&w=900&q=80"
  },
  {
    id: "wallet-atelier-card",
    name: "Atelier Card Sleeve",
    description: "Ultra-slim card sleeve for essentials only.",
    price: 520,
    type: "Wallet",
    category: "Wallets",
    image:
      "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=900&q=80"
  },
  {
    id: "wallet-nocturne-zip",
    name: "Nocturne Zip Wallet",
    description: "Full-zip wallet with sculpted pull tab.",
    price: 980,
    type: "Wallet",
    category: "Wallets",
    image:
      "https://images.unsplash.com/photo-1548036328-9dc9c8f2c71b?auto=format&fit=crop&w=900&q=80"
  }
];

