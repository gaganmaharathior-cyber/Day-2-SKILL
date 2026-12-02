import React, { useState } from 'react';

// ============================================================================
// DAY 2 • MODULE 01: REAL-WORLD COMPONENT & ADD/UPDATE EXAMPLE
// Full Working App: SJBIT Campus Tech Store (Add & Update Cart Live!)
//
// 📌 STEP 1: RUN & TEST THIS WORKING APP FIRST
//   • Click "Add to Cart" on any product below.
//   • Watch the Cart Count, Quantity (+ / -), and Total Price (₹) update!
//   • Read the code below to see how <ProductCard /> is written ONCE and reused.
//
// 🔁 STEP 2: NOW MODIFY THIS CODE FOR A NEW SCENARIO!
//   Try converting this Store into a "Movie Ticket Booking" or "Canteen Order":
//   1. Change the `PRODUCTS` array items, names, prices, and emojis.
//   2. Add a 4th item to `PRODUCTS`.
//   3. Add a "Remove" button or a 10% Student Discount to `totalPrice`!
//   4. Save (Ctrl + S) and test your new app live in the browser!
// ============================================================================

interface Product {
  id: number;
  name: string;
  price: number;
  emoji: string;
  inStock: boolean;
}

interface CartItem extends Product {
  quantity: number;
}

// Initial catalog of products (Try changing these for Step 2!)
const PRODUCTS: Product[] = [
  { id: 1, name: 'Wireless Mouse', price: 499, emoji: '🖱️', inStock: true },
  { id: 2, name: 'Mechanical Keyboard', price: 1499, emoji: '⌨️', inStock: true },
  { id: 3, name: 'USB-C Fast Charger', price: 799, emoji: '🔌', inStock: false }
];

// ----------------------------------------------------------------------------
// Reusable Component: <ProductCard />
// Written ONCE, reused for every product in the store!
// Demonstrates: JSX, Typed Props, Pure Rendering, and {children} Composition!
// ----------------------------------------------------------------------------
const ProductCard: React.FC<{
  product: Product;
  onAdd: (product: Product) => void;
  children?: React.ReactNode;
}> = ({ product, onAdd, children }) => {
  return (
    <div
      style={{
        backgroundColor: '#ffffff',
        border: '1px solid #cbd5e1',
        borderRadius: '12px',
        padding: '16px',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        gap: '12px'
      }}
    >
      <div>
        <div style={{ fontSize: '28px', marginBottom: '6px' }}>{product.emoji}</div>
        <strong style={{ fontSize: '16px', color: '#0f172a', display: 'block' }}>
          {product.name}
        </strong>
        <div style={{ fontSize: '18px', fontWeight: 800, color: '#2563eb', marginTop: '4px' }}>
          ₹{product.price}
        </div>
        {children && (
          <div style={{ fontSize: '12px', color: '#475569', marginTop: '6px' }}>
            {children}
          </div>
        )}
      </div>

      <button
        onClick={() => onAdd(product)}
        disabled={!product.inStock}
        style={{
          padding: '9px 14px',
          borderRadius: '8px',
          border: 'none',
          backgroundColor: product.inStock ? '#16a34a' : '#cbd5e1',
          color: product.inStock ? '#ffffff' : '#64748b',
          fontWeight: 700,
          fontSize: '13px',
          cursor: product.inStock ? 'pointer' : 'not-allowed'
        }}
      >
        {product.inStock ? '+ Add to Cart' : 'Out of Stock'}
      </button>
    </div>
  );
};

// ----------------------------------------------------------------------------
// Main Store Application
// ----------------------------------------------------------------------------
export const Mod01_StoreApp: React.FC = () => {
  const [cart, setCart] = useState<CartItem[]>([]);

  // Real-world ADD / UPDATE handler:
  // If product is already in cart -> increase quantity by 1
  // If product is new -> add it with quantity: 1
  const handleAddToCart = (product: Product) => {
    setCart((prevCart) => {
      const existing = prevCart.find((item) => item.id === product.id);
      if (existing) {
        return prevCart.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [...prevCart, { ...product, quantity: 1 }];
    });
  };

  // Real-world QUANTITY UPDATE (+1 / -1) handler:
  const handleUpdateQty = (id: number, change: number) => {
    setCart((prevCart) =>
      prevCart
        .map((item) =>
          item.id === id ? { ...item, quantity: item.quantity + change } : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
  const totalPrice = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
      {/* Challenge Banner */}
      <div
        style={{
          backgroundColor: '#eff6ff',
          border: '1px solid #bfdbfe',
          borderRadius: '10px',
          padding: '12px 16px',
          fontSize: '13.5px',
          color: '#1e3a8a'
        }}
      >
        <strong>1️⃣ Run &amp; Test:</strong> Click <em>+ Add to Cart</em> and adjust quantities below.{' '}
        <strong>2️⃣ Modify in VS Code:</strong> Open <code>src/labs/Mod01_StoreApp.tsx</code> and change this store into a <strong>Movie Ticket</strong> or <strong>Canteen Menu</strong> app (add a 4th item + 10% student discount)!
      </div>

      {/* Product Grid */}
      <div>
        <h3 style={{ margin: '0 0 12px 0', fontSize: '16px', fontWeight: 800 }}>
          🛒 Store Products ({PRODUCTS.length} Items)
        </h3>
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
            gap: '14px'
          }}
        >
          {PRODUCTS.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onAdd={handleAddToCart}
            >
              {product.inStock ? '✅ Free Campus Pickup Today' : '⏳ Restocking Tomorrow'}
            </ProductCard>
          ))}
        </div>
      </div>

      {/* Live Shopping Cart */}
      <div
        style={{
          backgroundColor: '#ffffff',
          border: '2px solid #0f172a',
          borderRadius: '12px',
          padding: '18px 20px'
        }}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px', flexWrap: 'wrap', gap: '10px' }}>
          <h3 style={{ margin: 0, fontSize: '16px', fontWeight: 800 }}>
            🛍️ Your Cart ({totalItems} items)
          </h3>
          <div style={{ fontSize: '20px', fontWeight: 800, color: '#16a34a' }}>
            Total: ₹{totalPrice}
          </div>
        </div>

        {cart.length === 0 ? (
          <div style={{ color: '#64748b', fontSize: '13.5px' }}>
            Cart is empty. Click <strong>+ Add to Cart</strong> on any product above!
          </div>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            {cart.map((item) => (
              <div
                key={item.id}
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  backgroundColor: '#f8fafc',
                  border: '1px solid #e2e8f0',
                  borderRadius: '8px',
                  padding: '10px 14px'
                }}
              >
                <span style={{ fontWeight: 700, fontSize: '14px' }}>
                  {item.emoji} {item.name} — ₹{item.price * item.quantity}
                </span>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <button
                    onClick={() => handleUpdateQty(item.id, -1)}
                    style={{ width: '28px', height: '28px', borderRadius: '6px', border: '1px solid #cbd5e1', backgroundColor: '#fff', fontWeight: 800, cursor: 'pointer' }}
                  >
                    -
                  </button>
                  <strong style={{ minWidth: '20px', textAlign: 'center' }}>{item.quantity}</strong>
                  <button
                    onClick={() => handleUpdateQty(item.id, 1)}
                    style={{ width: '28px', height: '28px', borderRadius: '6px', border: '1px solid #cbd5e1', backgroundColor: '#fff', fontWeight: 800, cursor: 'pointer' }}
                  >
                    +
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
