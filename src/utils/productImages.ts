/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

// Mapping of high quality clinical and wellness stock images for SMH Products
export const PRODUCT_IMAGES: Record<string, string> = {
  "immuking": "https://smh-wellness.com/wp-content/uploads/2026/05/Immuking.jpg", // ImmuKing
  "kape-natin": "https://smh-wellness.com/wp-content/uploads/2026/05/Kape-Natin.jpg", // Kape Natin
  "ketoklenz": "https://smh-wellness.com/wp-content/uploads/2026/05/ketoklenz.jpg", // Keto Klenz
  "mgvitmin": "https://smh-wellness.com/wp-content/uploads/2026/05/Vitmin.jpg", // RMg Vitmin
  "green-power": "https://smh-wellness.com/wp-content/uploads/2026/05/green-power.jpg", // Green Power
  "intimaxx": "https://smh-wellness.com/wp-content/uploads/2026/05/Intimaxx.jpg", // MIntimaxx
  "nitric-boost": "https://smh-wellness.com/wp-content/uploads/2026/05/Nitric-Boost.jpg", // Nitric Boost
  "carbo-x": "https://smh-wellness.com/wp-content/uploads/2026/05/Carbo-X.jpg", // Carbo X
  "saikou-white": "https://smh-wellness.com/wp-content/uploads/2026/05/Saiku.jpg", // Saiku White
  "midas-drops": "https://smh-wellness.com/wp-content/uploads/2026/05/Midas.jpg", // Midas Drops
  "vit-plus-vitamin-c-plus": "https://smh-wellness.com/wp-content/uploads/2026/05/VitPlus.jpg", // VitPlus
  "power-mg-plus": "https://smh-wellness.com/wp-content/uploads/2026/05/MG-Power.jpg", // MG Power
  "mira-kol-powder": "https://smh-wellness.com/wp-content/uploads/2026/05/Mirakol.jpg", // MiraKol
  "mg-iyashi-spray": "https://smh-wellness.com/wp-content/uploads/2026/05/Ayashi-Oil.jpg", // Ayashi Oil
  "mg-iyashi-oil": "https://smh-wellness.com/wp-content/uploads/2026/05/MG-Ayashi-Oil.jpg", // MG Ayashi Oil
  "mg-ginger-oil": "https://smh-wellness.com/wp-content/uploads/2026/05/MG-Ginger-Oil.jpg", // MG Ginger Oil
  "ginger-rub": "https://smh-wellness.com/wp-content/uploads/2026/05/ginger-rub.jpg", // Ginger Rub
  "mg-rub": "https://smh-wellness.com/wp-content/uploads/2026/05/Mgrub.jpg", // MG Rub
  "oxyrub": "https://smh-wellness.com/wp-content/uploads/2026/05/Oxyrub.jpg", // OxyRub
  "mag-ion-soap": "https://smh-wellness.com/wp-content/uploads/2026/05/Magion.jpg", // Magion
  "kojic-charcoal-soap": "https://smh-wellness.com/wp-content/uploads/2026/05/AnIon-Kojic.jpg" // Anion
};

export function getProductImage(productId: string): string {
  return PRODUCT_IMAGES[productId] || `https://picsum.photos/seed/${productId}/600/400`;
}
