import { useState } from 'react';
import { useCart } from '../context/CartContext';
import { formatRupiah } from '../data/products';
import { Minus, Plus, Trash2, ShoppingBag } from 'lucide-react';
import { useLocation } from 'wouter';

export default function Cart() {
  const { cartItems, removeFromCart, updateQuantity, totalPrice, clearCart } = useCart();
  const [, navigate] = useLocation();

  const subtotal = totalPrice;
  const shipping = cartItems.length > 0 ? 15000 : 0;
  const total = subtotal + shipping;

  return (
    <div
      style={{
        minHeight: '100vh',
        background: '#fff',
        fontFamily: 'Inter, sans-serif',
      }}
    >
      <div
        style={{
          maxWidth: 1100,
          margin: '0 auto',
          padding: '40px 24px 80px',
        }}
      >
        {/* Page Title */}
        <h1
          style={{
            fontSize: 28,
            fontWeight: 700,
            color: '#111',
            margin: '0 0 32px 0',
            letterSpacing: '-0.5px',
          }}
        >
          Keranjang
        </h1>

        {cartItems.length === 0 ? (
          /* ── Empty State ── */
          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              padding: '100px 0',
              gap: 16,
              color: '#9ca3af',
            }}
          >
            <ShoppingBag size={48} strokeWidth={1.2} />
            <p style={{ fontSize: 16, margin: 0 }}>Keranjang kamu masih kosong.</p>
            <button
              onClick={() => navigate('/products')}
              style={{
                marginTop: 8,
                background: '#111',
                color: '#fff',
                border: 'none',
                padding: '12px 28px',
                borderRadius: 8,
                fontSize: 14,
                fontWeight: 600,
                cursor: 'pointer',
              }}
            >
              Mulai Belanja
            </button>
          </div>
        ) : (
          /* ── Two-Column Layout ── */
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: '1fr 340px',
              gap: 24,
              alignItems: 'flex-start',
            }}
          >
            {/* ── LEFT: Cart Items ── */}
            <div
              style={{
                background: '#f3f4f6',
                borderRadius: 16,
                padding: '24px',
                minHeight: 480,
              }}
            >
              {/* Header */}
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  marginBottom: 24,
                  paddingBottom: 16,
                  borderBottom: '1px solid #e5e7eb',
                }}
              >
                <span style={{ fontSize: 14, color: '#6b7280' }}>
                  {cartItems.reduce((s, i) => s + i.quantity, 0)} item
                </span>
                <button
                  onClick={clearCart}
                  style={{
                    background: 'none',
                    border: 'none',
                    color: '#ef4444',
                    fontSize: 13,
                    cursor: 'pointer',
                    fontWeight: 500,
                    display: 'flex',
                    alignItems: 'center',
                    gap: 4,
                  }}
                >
                  <Trash2 size={13} />
                  Hapus semua
                </button>
              </div>

              {/* Item List */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
                {cartItems.map((item) => (
                  <CartItem
                    key={item.id}
                    item={item}
                    onRemove={removeFromCart}
                    onUpdateQty={updateQuantity}
                  />
                ))}
              </div>
            </div>

            {/* ── RIGHT: Order Summary ── */}
            <div
              style={{
                background: '#f3f4f6',
                borderRadius: 16,
                padding: '24px',
                minHeight: 480,
                display: 'flex',
                flexDirection: 'column',
                gap: 0,
              }}
            >
              <h2
                style={{
                  fontSize: 16,
                  fontWeight: 700,
                  color: '#111',
                  margin: '0 0 24px 0',
                  paddingBottom: 16,
                  borderBottom: '1px solid #e5e7eb',
                }}
              >
                Ringkasan Pesanan
              </h2>

              <div style={{ display: 'flex', flexDirection: 'column', gap: 14, flex: 1 }}>
                <SummaryRow label="Subtotal" value={formatRupiah(subtotal)} />
                <SummaryRow label="Ongkos Kirim" value={formatRupiah(shipping)} />
                <div
                  style={{
                    borderTop: '1px solid #e5e7eb',
                    paddingTop: 14,
                    marginTop: 4,
                  }}
                >
                  <SummaryRow
                    label="Total"
                    value={formatRupiah(total)}
                    bold
                  />
                </div>
              </div>

              {/* Promo Code */}
              <div style={{ marginTop: 28 }}>
                <p style={{ fontSize: 13, fontWeight: 500, color: '#374151', marginBottom: 8 }}>
                  Kode Promo
                </p>
                <div style={{ display: 'flex', gap: 8 }}>
                  <input
                    type="text"
                    placeholder="Masukkan kode..."
                    style={{
                      flex: 1,
                      border: '1px solid #d1d5db',
                      borderRadius: 8,
                      padding: '10px 12px',
                      fontSize: 13,
                      outline: 'none',
                      background: '#fff',
                    }}
                  />
                  <button
                    style={{
                      background: '#111',
                      color: '#fff',
                      border: 'none',
                      borderRadius: 8,
                      padding: '10px 14px',
                      fontSize: 13,
                      fontWeight: 600,
                      cursor: 'pointer',
                      whiteSpace: 'nowrap',
                    }}
                  >
                    Pakai
                  </button>
                </div>
              </div>

              {/* Checkout Button */}
              <button
                style={{
                  marginTop: 20,
                  width: '100%',
                  background: '#111',
                  color: '#fff',
                  border: 'none',
                  borderRadius: 10,
                  padding: '14px 0',
                  fontSize: 15,
                  fontWeight: 700,
                  cursor: 'pointer',
                  letterSpacing: 0.3,
                  transition: 'background 0.2s',
                }}
                onMouseEnter={(e) => (e.currentTarget.style.background = '#333')}
                onMouseLeave={(e) => (e.currentTarget.style.background = '#111')}
              >
                Checkout
              </button>

              <button
                onClick={() => navigate('/products')}
                style={{
                  marginTop: 10,
                  width: '100%',
                  background: 'none',
                  color: '#6b7280',
                  border: '1px solid #d1d5db',
                  borderRadius: 10,
                  padding: '12px 0',
                  fontSize: 14,
                  fontWeight: 500,
                  cursor: 'pointer',
                  transition: 'border-color 0.2s',
                }}
                onMouseEnter={(e) => (e.currentTarget.style.borderColor = '#111')}
                onMouseLeave={(e) => (e.currentTarget.style.borderColor = '#d1d5db')}
              >
                Lanjut Belanja
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

/* ── Cart Item Component ── */
function CartItem({ item, onRemove, onUpdateQty }) {
  const [hovered, setHovered] = useState(false);

  return (
    <div
      style={{
        display: 'flex',
        gap: 16,
        background: '#fff',
        borderRadius: 12,
        padding: '14px',
        alignItems: 'flex-start',
        transition: 'box-shadow 0.2s',
        boxShadow: hovered ? '0 4px 16px rgba(0,0,0,0.08)' : 'none',
      }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {/* Product Image */}
      <div
        style={{
          width: 80,
          height: 80,
          borderRadius: 8,
          overflow: 'hidden',
          flexShrink: 0,
          background: '#e5e7eb',
        }}
      >
        <img
          src={item.image}
          alt={item.name}
          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
        />
      </div>

      {/* Item Details */}
      <div style={{ flex: 1, minWidth: 0 }}>
        <p
          style={{
            margin: '0 0 4px 0',
            fontSize: 14,
            fontWeight: 600,
            color: '#111',
            whiteSpace: 'nowrap',
            overflow: 'hidden',
            textOverflow: 'ellipsis',
          }}
        >
          {item.name}
        </p>
        <p style={{ margin: '0 0 12px 0', fontSize: 12, color: '#9ca3af' }}>
          {item.category}
        </p>
        <p style={{ margin: 0, fontSize: 14, fontWeight: 600, color: '#111' }}>
          {formatRupiah(item.price * item.quantity)}
        </p>
      </div>

      {/* Quantity & Remove */}
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'flex-end',
          gap: 12,
          flexShrink: 0,
        }}
      >
        {/* Remove */}
        <button
          onClick={() => onRemove(item.id)}
          style={{
            background: 'none',
            border: 'none',
            cursor: 'pointer',
            color: '#d1d5db',
            padding: 0,
            display: 'flex',
            transition: 'color 0.2s',
          }}
          onMouseEnter={(e) => (e.currentTarget.style.color = '#ef4444')}
          onMouseLeave={(e) => (e.currentTarget.style.color = '#d1d5db')}
        >
          <Trash2 size={15} />
        </button>

        {/* Quantity Control */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 8,
            background: '#f3f4f6',
            borderRadius: 8,
            padding: '4px 8px',
          }}
        >
          <button
            onClick={() => onUpdateQty(item.id, item.quantity - 1)}
            style={{
              background: 'none',
              border: 'none',
              cursor: 'pointer',
              color: '#6b7280',
              padding: 0,
              display: 'flex',
              alignItems: 'center',
            }}
          >
            <Minus size={13} />
          </button>
          <span style={{ fontSize: 13, fontWeight: 600, color: '#111', minWidth: 20, textAlign: 'center' }}>
            {item.quantity}
          </span>
          <button
            onClick={() => onUpdateQty(item.id, item.quantity + 1)}
            style={{
              background: 'none',
              border: 'none',
              cursor: 'pointer',
              color: '#6b7280',
              padding: 0,
              display: 'flex',
              alignItems: 'center',
            }}
          >
            <Plus size={13} />
          </button>
        </div>
      </div>
    </div>
  );
}

/* ── Summary Row Component ── */
function SummaryRow({ label, value, bold }) {
  return (
    <div
      style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
      }}
    >
      <span
        style={{
          fontSize: bold ? 15 : 14,
          color: bold ? '#111' : '#6b7280',
          fontWeight: bold ? 700 : 400,
        }}
      >
        {label}
      </span>
      <span
        style={{
          fontSize: bold ? 15 : 14,
          color: '#111',
          fontWeight: bold ? 700 : 500,
        }}
      >
        {value}
      </span>
    </div>
  );
}
