import React, { useState } from 'react';

// Emojis written as escape codes so the file stays plain text
const E = {
  dosa: '\u{1F95E}',
  coffee: '\u{2615}',
  biryani: '\u{1F35B}',
  cold: '\u{1F964}',
  plate: '\u{1F374}',
  receipt: '\u{1F9FE}',
  star: '\u{2B50}',
  check: '\u{2705}',
  wait: '\u{23F3}',
  party: '\u{1F389}',
};

interface MenuItem {
  id: number;
  name: string;
  price: number;
  tag: string;
  emoji: string;
  info: string;
  inStock: boolean;
}

interface CartLine {
  id: number;
  qty: number;
}

const MENU: MenuItem[] = [
  { id: 1, name: 'Masala Dosa', price: 60, tag: 'MEAL', emoji: E.dosa, info: 'Crispy dosa with chutney', inStock: true },
  { id: 2, name: 'Filter Coffee', price: 25, tag: 'DRINK', emoji: E.coffee, info: 'Hot South Indian coffee', inStock: true },
  { id: 3, name: 'Veg Biryani', price: 80, tag: 'MEAL', emoji: E.biryani, info: 'Spiced rice with raita', inStock: true },
  { id: 4, name: 'Cold Coffee', price: 40, tag: 'DRINK', emoji: E.cold, info: 'Chilled with ice cream', inStock: false },
];

// ONE reusable card for every menu item. children holds the pickup note.
const MenuCard: React.FC<{
  item: MenuItem;
  onAdd: (id: number) => void;
  children?: React.ReactNode;
}> = ({ item, onAdd, children }) => {
  const isMeal = item.tag === 'MEAL';
  const gradient = !item.inStock
    ? 'linear-gradient(135deg, #e2e8f0, #cbd5e1)'
    : isMeal
    ? 'linear-gradient(135deg, #dcfce7, #bbf7d0)'
    : 'linear-gradient(135deg, #ffedd5, #fed7aa)';

  return (
    <div
      style={{
        flex: '1 1 210px',
        border: '1px solid #cbd5e1',
        borderRadius: 16,
        padding: 16,
        background: gradient,
        opacity: item.inStock ? 1 : 0.7,
        boxShadow: '0 4px 14px rgba(22, 163, 74, 0.15)',
      }}
    >
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <span style={{ fontSize: 44 }}>{item.emoji}</span>
        <span
          style={{
            fontSize: 11,
            fontWeight: 800,
            padding: '3px 10px',
            borderRadius: 99,
            background: isMeal ? '#16a34a' : '#ea580c',
            color: '#ffffff',
          }}
        >
          {item.tag}
        </span>
      </div>
      <h3 style={{ margin: '8px 0 4px' }}>{item.name}</h3>
      <div style={{ color: '#1d4ed8', fontWeight: 800, fontSize: 22 }}>₹{item.price}</div>
      <div style={{ fontSize: 13, margin: '8px 0 12px', color: '#334155', minHeight: 36 }}>{children}</div>
      <button
        disabled={!item.inStock}
        onClick={() => onAdd(item.id)}
        style={{
          width: '100%',
          padding: 10,
          border: 0,
          borderRadius: 10,
          fontWeight: 700,
          cursor: item.inStock ? 'pointer' : 'not-allowed',
          background: item.inStock ? '#16a34a' : '#94a3b8',
          color: '#ffffff',
        }}
      >
        {item.inStock ? '+ Add to Order' : 'Out of Stock'}
      </button>
    </div>
  );
};

export const Mod01_StudentWorkspace: React.FC = () => {
  const [cart, setCart] = useState<CartLine[]>([]);
  const [isStudent, setIsStudent] = useState<boolean>(true);
  const [token, setToken] = useState<string>('');

  // Immutable add: new array every time, never push()
  const addItem = (id: number) => {
    setToken('');
    const exists = cart.some(l => l.id === id);
    if (exists) {
      setCart(cart.map(l => (l.id === id ? { ...l, qty: l.qty + 1 } : l)));
    } else {
      setCart([...cart, { id: id, qty: 1 }]);
    }
  };

  // Immutable +/-: map changes quantity, filter removes lines that reach 0
  const changeQty = (id: number, delta: number) => {
    setToken('');
    setCart(
      cart
        .map(l => (l.id === id ? { ...l, qty: l.qty + delta } : l))
        .filter(l => l.qty > 0)
    );
  };

  const confirmOrder = () => {
    setToken('CAN-' + (Math.floor(Math.random() * 9000) + 1000));
  };

  const newOrder = () => {
    setCart([]);
    setToken('');
  };

  const findItem = (id: number): MenuItem => MENU.find(m => m.id === id) as MenuItem;
  const totalItems = cart.reduce((sum, l) => sum + l.qty, 0);
  const subtotal = cart.reduce((sum, l) => sum + findItem(l.id).price * l.qty, 0);
  const discount = isStudent ? subtotal * 0.1 : 0;
  const finalTotal = subtotal - discount;

  const qtyBtn: React.CSSProperties = {
    width: 30,
    height: 30,
    border: '1px solid #94a3b8',
    borderRadius: 8,
    background: '#ffffff',
    cursor: 'pointer',
    fontWeight: 700,
  };

  return (
    <div style={{ fontFamily: 'system-ui, sans-serif' }}>
      <div
        style={{
          background: 'linear-gradient(90deg, #15803d, #16a34a, #f59e0b)',
          color: '#ffffff',
          borderRadius: 16,
          padding: '16px 20px',
          marginBottom: 16,
        }}
      >
        <h2 style={{ margin: 0 }}>
          {E.plate} SJBIT Canteen Menu ({MENU.length} Items)
        </h2>
        <div style={{ fontSize: 14, opacity: 0.9, marginTop: 4 }}>
          {E.star} Students get 10% off every order
        </div>
      </div>

      <div style={{ display: 'flex', gap: 14, flexWrap: 'wrap' }}>
        {MENU.map(item => (
          <MenuCard key={item.id} item={item} onAdd={addItem}>
            {item.inStock ? E.check + ' ' + item.info + ' | Ready in 5 minutes' : E.wait + ' Back tomorrow | ' + item.info}
          </MenuCard>
        ))}
      </div>

      <div style={{ marginTop: 20, border: '2px dashed #0f172a', borderRadius: 16, padding: 16, background: '#ffffff' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <h3 style={{ margin: 0 }}>{E.receipt} Your Order ({totalItems} items)</h3>
          <label style={{ fontSize: 14 }}>
            <input
              type="checkbox"
              checked={isStudent}
              onChange={e => setIsStudent(e.target.checked)}
            />
            {' '}Student (10% off)
          </label>
        </div>

        {cart.length === 0 ? (
          <p style={{ color: '#64748b' }}>Order is empty. Click + Add to Order on any item above.</p>
        ) : (
          cart.map(line => {
            const item = findItem(line.id);
            return (
              <div
                key={line.id}
                style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '8px 0', borderBottom: '1px solid #e2e8f0' }}
              >
                <span style={{ flex: 1 }}>{item.emoji} {item.name} x {line.qty}</span>
                <button style={qtyBtn} onClick={() => changeQty(line.id, -1)}>-</button>
                <button style={qtyBtn} onClick={() => changeQty(line.id, 1)}>+</button>
                <strong style={{ width: 70, textAlign: 'right' }}>₹{item.price * line.qty}</strong>
              </div>
            );
          })
        )}

        <div style={{ textAlign: 'right', marginTop: 12, lineHeight: 1.7 }}>
          <div>Subtotal: ₹{subtotal.toFixed(2)}</div>
          {isStudent && (
            <div style={{ color: '#dc2626' }}>Student discount (10%): -₹{discount.toFixed(2)}</div>
          )}
          <div style={{ fontSize: 22, fontWeight: 800, color: '#16a34a' }}>
            Total: ₹{finalTotal.toFixed(2)}
          </div>
        </div>

        <div style={{ display: 'flex', gap: 10, justifyContent: 'flex-end', marginTop: 12 }}>
          <button
            onClick={newOrder}
            style={{ padding: '10px 16px', borderRadius: 10, border: '1px solid #94a3b8', background: '#ffffff', cursor: 'pointer', fontWeight: 700 }}
          >
            New Order
          </button>
          <button
            disabled={cart.length === 0}
            onClick={confirmOrder}
            style={{
              padding: '10px 18px',
              borderRadius: 10,
              border: 0,
              fontWeight: 700,
              color: '#ffffff',
              cursor: cart.length === 0 ? 'not-allowed' : 'pointer',
              background: cart.length === 0 ? '#94a3b8' : '#16a34a',
            }}
          >
            Confirm Order
          </button>
        </div>

        {token !== '' && (
          <div
            style={{
              marginTop: 14,
              padding: 14,
              borderRadius: 12,
              background: '#dcfce7',
              border: '1px solid #16a34a',
              color: '#14532d',
              fontWeight: 700,
              textAlign: 'center',
            }}
          >
            {E.party} Order confirmed! Your token is {token} | Pay ₹{finalTotal.toFixed(2)} at the counter
          </div>
        )}
      </div>
    </div>
  );
};