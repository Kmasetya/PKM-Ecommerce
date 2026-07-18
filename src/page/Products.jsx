import { useState, useMemo } from 'react';
import { products, formatRupiah } from '../data/products';
import { useCart } from '../context/CartContext';
import { ShoppingBag, Plus, Minus } from 'lucide-react';

export default function Products() {
  const { addToCart } = useCart();

  // Filter state
  const [availabilityFilter, setAvailabilityFilter] = useState({
    outOfStock: false,
    inStock: false,
  });
  const [priceRange, setPriceRange] = useState({ min: 0, max: 749000 });
  const [availabilityOpen, setAvailabilityOpen] = useState(true);
  const [priceOpen, setPriceOpen] = useState(true);

  const maxPrice = Math.max(...products.map((p) => p.price));

  const filteredProducts = useMemo(() => {
    return products.filter((p) => {
      const inPriceRange = p.price >= priceRange.min && p.price <= priceRange.max;
      return inPriceRange;
    });
  }, [priceRange]);

  return (
    <div style={{ minHeight: '100vh', background: '#fff', fontFamily: 'Inter, sans-serif' }}>
      <div
        style={{
          maxWidth: 1200,
          margin: '0 auto',
          padding: '40px 24px',
          display: 'flex',
          gap: 40,
          alignItems: 'flex-start',
        }}
      >
        {/* Sidebar */}
        <aside style={{ width: 260, flexShrink: 0 }}>
          {/* Availability */}
          <div style={{ borderBottom: '1px solid #e5e7eb', paddingBottom: 24, marginBottom: 24 }}>
            <button
              onClick={() => setAvailabilityOpen((v) => !v)}
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                width: '100%',
                background: 'none',
                border: 'none',
                cursor: 'pointer',
                padding: 0,
                marginBottom: availabilityOpen ? 16 : 0,
              }}
            >
              <span style={{ fontSize: 15, fontWeight: 600, color: '#111' }}>Availability</span>
              {availabilityOpen ? (
                <Minus size={16} color="#111" />
              ) : (
                <Plus size={16} color="#111" />
              )}
            </button>

            {availabilityOpen && (
              <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                <label style={{ display: 'flex', alignItems: 'center', gap: 10, cursor: 'pointer', fontSize: 14, color: '#374151' }}>
                  <input
                    type="checkbox"
                    checked={availabilityFilter.outOfStock}
                    onChange={(e) =>
                      setAvailabilityFilter((v) => ({ ...v, outOfStock: e.target.checked }))
                    }
                    style={{ width: 16, height: 16, cursor: 'pointer', accentColor: '#111' }}
                  />
                  Out of stock ({products.length})
                </label>
                <label style={{ display: 'flex', alignItems: 'center', gap: 10, cursor: 'pointer', fontSize: 14, color: '#374151' }}>
                  <input
                    type="checkbox"
                    checked={availabilityFilter.inStock}
                    onChange={(e) =>
                      setAvailabilityFilter((v) => ({ ...v, inStock: e.target.checked }))
                    }
                    style={{ width: 16, height: 16, cursor: 'pointer', accentColor: '#111' }}
                  />
                  In stock (0)
                </label>
              </div>
            )}
          </div>

          {/* Price */}
          <div>
            <button
              onClick={() => setPriceOpen((v) => !v)}
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                width: '100%',
                background: 'none',
                border: 'none',
                cursor: 'pointer',
                padding: 0,
                marginBottom: priceOpen ? 16 : 0,
              }}
            >
              <span style={{ fontSize: 15, fontWeight: 600, color: '#111' }}>Price</span>
              {priceOpen ? (
                <Minus size={16} color="#111" />
              ) : (
                <Plus size={16} color="#111" />
              )}
            </button>

            {priceOpen && (
              <div>
                {/* Slider */}
                <div style={{ position: 'relative', height: 4, background: '#e5e7eb', borderRadius: 2, marginBottom: 20 }}>
                  <div
                    style={{
                      position: 'absolute',
                      left: `${Math.max(0, Math.min(100, (priceRange.min / maxPrice) * 100))}%`,
                      right: `${Math.max(0, Math.min(100, 100 - (priceRange.max / maxPrice) * 100))}%`,
                      height: '100%',
                      background: '#111',
                      borderRadius: 2,
                      overflow: 'hidden',
                    }}
                  />
                  <input
                    type="range"
                    min={0}
                    max={maxPrice}
                    value={priceRange.min}
                    onChange={(e) =>
                      setPriceRange((v) => ({
                        ...v,
                        min: Math.min(Number(e.target.value), v.max - 1000),
                      }))
                    }
                    style={{
                      position: 'absolute',
                      width: '100%',
                      height: '100%',
                      opacity: 0,
                      cursor: 'pointer',
                      top: 0,
                      left: 0,
                    }}
                  />
                  <input
                    type="range"
                    min={0}
                    max={maxPrice}
                    value={priceRange.max}
                    onChange={(e) =>
                      setPriceRange((v) => ({
                        ...v,
                        max: Math.max(Number(e.target.value), v.min + 1000),
                      }))
                    }
                    style={{
                      position: 'absolute',
                      width: '100%',
                      height: '100%',
                      opacity: 0,
                      cursor: 'pointer',
                      top: 0,
                      left: 0,
                    }}
                  />
                </div>

                {/* Price Inputs */}
                <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      border: '1px solid #d1d5db',
                      borderRadius: 6,
                      padding: '6px 10px',
                      flex: 1,
                      gap: 4,
                    }}
                  >
                    <span style={{ fontSize: 12, color: '#6b7280', fontWeight: 500 }}>Rp</span>
                    <input
                      type="number"
                      value={priceRange.min}
                      onChange={(e) =>
                        setPriceRange((v) => ({
                          ...v,
                          min: Math.min(Number(e.target.value), v.max - 1000),
                        }))
                      }
                      style={{
                        border: 'none',
                        outline: 'none',
                        width: '100%',
                        fontSize: 13,
                        color: '#111',
                      }}
                    />
                  </div>
                  <span style={{ color: '#9ca3af', fontSize: 13 }}>To</span>
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      border: '1px solid #d1d5db',
                      borderRadius: 6,
                      padding: '6px 10px',
                      flex: 1,
                      gap: 4,
                    }}
                  >
                    <span style={{ fontSize: 12, color: '#6b7280', fontWeight: 500 }}>Rp</span>
                    <input
                      type="number"
                      value={priceRange.max}
                      onChange={(e) =>
                        setPriceRange((v) => ({
                          ...v,
                          max: Math.max(Number(e.target.value), v.min + 1000),
                        }))
                      }
                      style={{
                        border: 'none',
                        outline: 'none',
                        width: '100%',
                        fontSize: 13,
                        color: '#111',
                      }}
                    />
                  </div>
                </div>
              </div>
            )}
          </div>
        </aside>

        {/* Main Content */}
        <main style={{ flex: 1 }}>
          {/* Product Count */}
          <p style={{ fontSize: 14, color: '#6b7280', marginBottom: 24 }}>
            {filteredProducts.length} products
          </p>

          {/* Product Grid */}
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(3, 1fr)',
              gap: 20,
            }}
          >
            {filteredProducts.map((product) => (
              <ProductCard key={product.id} product={product} addToCart={addToCart} />
            ))}
          </div>

          {filteredProducts.length === 0 && (
            <div
              style={{
                textAlign: 'center',
                padding: '80px 0',
                color: '#9ca3af',
                fontSize: 15,
              }}
            >
              Tidak ada produk yang sesuai filter.
            </div>
          )}
        </main>
      </div>
    </div>
  );
}

function ProductCard({ product, addToCart }) {
  const [hovered, setHovered] = useState(false);

  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        borderRadius: 16,
        overflow: 'hidden',
        position: 'relative',
        cursor: 'pointer',
        boxShadow: hovered
          ? '0 8px 30px rgba(0,0,0,0.12)'
          : '0 2px 8px rgba(0,0,0,0.06)',
        transition: 'box-shadow 0.3s ease',
        background: '#f3f4f6',
        aspectRatio: '3/4',
      }}
    >
      {/* Product Image */}
      <img
        src={product.image}
        alt={product.name}
        style={{
          width: '100%',
          height: '100%',
          objectFit: 'cover',
          transform: hovered ? 'scale(1.05)' : 'scale(1)',
          transition: 'transform 0.5s ease',
          display: 'block',
        }}
      />

      {/* Bottom Overlay — always visible */}
      <div
        style={{
          position: 'absolute',
          bottom: 0,
          left: 0,
          right: 0,
          background: 'linear-gradient(to top, rgba(0,0,0,0.65) 0%, rgba(0,0,0,0.1) 70%, transparent 100%)',
          padding: '40px 16px 16px',
        }}
      >
        <p style={{ color: '#fff', fontWeight: 600, fontSize: 14, margin: 0, marginBottom: 4 }}>
          {product.name}
        </p>
        <p style={{ color: '#e5e7eb', fontSize: 13, margin: 0 }}>
          {formatRupiah(product.price)}
        </p>
      </div>

      {/* Hover Add to Cart Button */}
      <div
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          background: 'rgba(0,0,0,0.25)',
          opacity: hovered ? 1 : 0,
          transition: 'opacity 0.3s ease',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        <button
          onClick={(e) => {
            e.stopPropagation();
            addToCart(product);
          }}
          style={{
            background: '#fff',
            color: '#111',
            border: 'none',
            padding: '10px 20px',
            borderRadius: 8,
            fontWeight: 600,
            fontSize: 13,
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            gap: 8,
            transform: hovered ? 'translateY(0)' : 'translateY(16px)',
            transition: 'transform 0.3s ease',
            boxShadow: '0 4px 12px rgba(0,0,0,0.15)',
          }}
        >
          <ShoppingBag size={15} />
          Add to Cart
        </button>
      </div>
    </div>
  );
}
