import { formatRupiah } from '../data/products';
import { useCart } from '../context/CartContext';
import { ShoppingBag } from 'lucide-react';

export default function ProductCard({ product }) {
  const { addToCart } = useCart();

  return (
    <div className="group cursor-pointer flex flex-col h-full">
      <div className="relative w-full aspect-[3/4] overflow-hidden mb-4">
        <img
          src={product.image}
          alt={product.name}
          className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        {/* Hover overlay with add to cart */}
        <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
          <button
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
              addToCart(product);
            }}
            className="bg-white text-black px-6 py-3 rounded-md font-semibold text-sm flex items-center gap-2 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300 hover:bg-gray-100"
          >
            <ShoppingBag className="w-4 h-4" />
            Add to Cart
          </button>
        </div>

        {/* Category Label Overlay */}
        
      </div>

      <div className="mt-auto px-1 flex flex-col items-left">
        <h3 className="font-medium text-black text-base mb-1 text-left">
          {product.name}
        </h3>
        <p className="text-gray-600 text-sm">{formatRupiah(product.price)}</p>
      </div>
    </div>
  );
}
