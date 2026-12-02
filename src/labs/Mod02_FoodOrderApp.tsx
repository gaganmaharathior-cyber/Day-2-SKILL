import React, { useState } from 'react';

// ============================================================================
// DAY 2 • MODULE 02: PROPS CONTRACTS, DESTRUCTURING & COMPOSITION
// Full Working App: QuickBite Food Order Customizer (No Prop Drilling!)
//
// 📌 WHAT TO NOTICE IN THIS CODE:
// 1. `CustomButtonProps` has required props (`label`, `onPress`) and
//    optional props (`color?`, `disabled?`).
// 2. Destructuring with defaults: `{ label, color = 'blue', disabled = false, onPress }`.
// 3. Upward Callback: Clicking child <CustomButton /> updates the parent's bill!
// 4. Composition ({children}): <OrderBox> wraps <CustomButton /> directly —
//    no middleman components passing props down 4 levels!
// ============================================================================

interface CustomButtonProps {
  label: string;
  color?: 'blue' | 'green' | 'orange' | 'red';
  disabled?: boolean;
  onPress: () => void;
}

const BUTTON_COLORS: Record<NonNullable<CustomButtonProps['color']>, string> = {
  blue: '#2563eb',
  green: '#16a34a',
  orange: '#ea580c',
  red: '#dc2626'
};

// 1. Child Component using Props Destructuring + Default Values
const CustomButton: React.FC<CustomButtonProps> = ({
  label,
  color = 'blue',
  disabled = false,
  onPress
}) => {
  return (
    <button
      onClick={onPress}
      disabled={disabled}
      style={{
        padding: '9px 15px',
        borderRadius: '8px',
        border: 'none',
        backgroundColor: disabled ? '#cbd5e1' : BUTTON_COLORS[color],
        color: disabled ? '#64748b' : '#ffffff',
        fontWeight: 700,
        fontSize: '13px',
        cursor: disabled ? 'not-allowed' : 'pointer'
      }}
    >
      {label}
    </button>
  );
};

// 2. Composable Container Component (Avoids Prop Drilling using {children}!)
const OrderBox: React.FC<{
  title: string;
  totalBill: number;
  children: React.ReactNode;
}> = ({ title, totalBill, children }) => {
  return (
    <div
      style={{
        backgroundColor: '#ffffff',
        border: '1px solid #cbd5e1',
        borderRadius: '12px',
        padding: '18px 20px',
        display: 'flex',
        flexDirection: 'column',
        gap: '14px'
      }}
    >
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          borderBottom: '1px solid #f1f5f9',
          paddingBottom: '10px'
        }}
      >
        <strong style={{ fontSize: '16px', color: '#0f172a' }}>🍕 {title}</strong>
        <span style={{ fontSize: '18px', fontWeight: 800, color: '#16a34a' }}>
          Total: ₹{totalBill}
        </span>
      </div>
      {children}
    </div>
  );
};

// 3. Parent Component Holding State & Passing Upward Callbacks
export const Mod02_FoodOrderApp: React.FC = () => {
  const [addons, setAddons] = useState<string[]>(['Classic Margherita Pizza (₹199)']);
  const [total, setTotal] = useState<number>(199);
  const [couponApplied, setCouponApplied] = useState<boolean>(false);

  const addExtra = (itemName: string, price: number) => {
    setAddons((prev) => [...prev, `${itemName} (+₹${price})`]);
    setTotal((prev) => prev + price);
  };

  const applyCoupon = () => {
    if (couponApplied) return;
    setAddons((prev) => [...prev, '🎉 Student Coupon Applied (-₹30)']);
    setTotal((prev) => Math.max(0, prev - 30));
    setCouponApplied(true);
  };

  const resetOrder = () => {
    setAddons(['Classic Margherita Pizza (₹199)']);
    setTotal(199);
    setCouponApplied(false);
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
      <OrderBox title="QuickBite Order Customizer" totalBill={total}>
        {/* Order Items List */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
          {addons.map((item, idx) => (
            <div
              key={idx}
              style={{
                backgroundColor: '#f8fafc',
                border: '1px solid #e2e8f0',
                padding: '7px 12px',
                borderRadius: '8px',
                fontSize: '13.5px',
                fontWeight: 600
              }}
            >
              • {item}
            </div>
          ))}
        </div>

        {/* Child Buttons Composed Directly Inside OrderBox (Zero Prop Drilling!) */}
        <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
          <CustomButton
            label="+ Extra Cheese (₹40)"
            color="orange"
            onPress={() => addExtra('Extra Cheese', 40)}
          />
          <CustomButton
            label="+ Cold Drink (₹50)"
            onPress={() => addExtra('Cold Drink', 50)}
          />
          <CustomButton
            label={couponApplied ? '✓ Coupon Applied' : 'Apply ₹30 Coupon'}
            color="green"
            disabled={couponApplied}
            onPress={applyCoupon}
          />
          <CustomButton
            label="Reset Order"
            color="red"
            onPress={resetOrder}
          />
        </div>
      </OrderBox>
    </div>
  );
};
