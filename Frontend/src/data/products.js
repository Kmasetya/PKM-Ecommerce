import img1 from '../assets/1.jpg';
import img2 from '../assets/2.jpg';
import img3 from '../assets/3.jpg';
import img4 from '../assets/4.jpg';

/**
 * @typedef {Object} Product
 * @property {number} id
 * @property {string} name
 * @property {number} price
 * @property {string} category
 * @property {string} image
 */

export const products = [
  {
    id: 1,
    name: 'Top Outer Putih',
    price: 85000,
    category: 'Top Outer',
    image: img1,
  },
  {
    id: 2,
    name: 'Top Outer Biru',
    price: 90000,
    category: 'Top Outer',
    image: img2,
  },
  {
    id: 3,
    name: 'Skirt Outer Coklat',
    price: 75000,
    category: 'Skirt Outer',
    image: img3,
  },
  {
    id: 4,
    name: 'Tie Outer Hitam',
    price: 95000,
    category: 'Tie Outer',
    image: img4,
  },
  {
    id: 5,
    name: 'Top Outer Abu',
    price: 88000,
    category: 'Top Outer',
    image: img1,
  },
  {
    id: 6,
    name: 'Skirt Outer Navy',
    price: 78000,
    category: 'Skirt Outer',
    image: img2,
  },
];

/**
 * Format angka ke format Rupiah
 * @param {number} amount
 * @returns {string}
 */
export function formatRupiah(amount) {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    minimumFractionDigits: 0,
  }).format(amount);
}
