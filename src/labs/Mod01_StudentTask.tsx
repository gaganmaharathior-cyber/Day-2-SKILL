import React from 'react';

// ============================================================================
// DAY 2 • MODULE 01 HANDS-ON TASK (EDIT THIS FILE IN VS CODE & PRESS CTRL+S!)
//
// 🎯 YOUR TASK: Build a Reusable "College Canteen Menu" with 3 Food Cards!
// Just like <StudentCard> above, write <FoodCard> ONCE and reuse it 3 times!
// ============================================================================

export type FoodStatus = 'VEG' | 'SPICY' | 'SOLD OUT';

// ----------------------------------------------------------------------------
// TODO 1: Build a colored <FoodTag /> component
// - 'VEG'      -> green pill  (#dcfce7 bg, #15803d text)
// - 'SPICY'    -> orange pill (#ffedd5 bg, #c2410c text)
// - 'SOLD OUT' -> red pill    (#fee2e2 bg, #b91c1c text)
// ----------------------------------------------------------------------------
export const FoodTag: React.FC<{ tag: FoodStatus }> = ({ tag }) => {
  // TODO: Update the colors below so 'SPICY' is orange and 'SOLD OUT' is red!
  const bg = tag === 'VEG' ? '#dcfce7' : '#f1f5f9';
  const color = tag === 'VEG' ? '#15803d' : '#475569';

  return (
    <span
      style={{
        backgroundColor: bg,
        color,
        padding: '3px 10px',
        borderRadius: '999px',
        fontSize: '11px',
        fontWeight: 800
      }}
    >
      {tag}
    </span>
  );
};

// ----------------------------------------------------------------------------
// TODO 2: Build a reusable <FoodCard /> component
// - Show `name` + `₹{price}` + `<FoodTag tag={tag} />` at the top
// - Show `{children}` (the description) inside the card!
// ----------------------------------------------------------------------------
export const FoodCard: React.FC<{
  name: string;
  price: number;
  tag: FoodStatus;
  children: React.ReactNode;
}> = ({ name, price, tag, children }) => {
  return (
    <div
      style={{
        backgroundColor: '#ffffff',
        border: '1px solid #cbd5e1',
        borderRadius: '12px',
        padding: '14px 18px'
      }}
    >
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
        <strong style={{ fontSize: '15px', color: '#0f172a' }}>
          🍽️ {name} — ₹{price}
        </strong>
        <FoodTag tag={tag} />
      </div>
      <div style={{ fontSize: '13px', color: '#475569' }}>{children}</div>
    </div>
  );
};

// ----------------------------------------------------------------------------
// TODO 3: Add 2 more food items below so the menu shows all 3 cards!
// Required items:
// 1. 'Masala Dosa'  | price: 50 | tag: 'VEG'
// 2. 'Veg Biryani'  | price: 90 | tag: 'SPICY'
// 3. 'Cold Coffee'  | price: 45 | tag: 'SOLD OUT'
// ----------------------------------------------------------------------------
export const Mod01_StudentTask: React.FC = () => {
  const menuItems: Array<{
    id: string;
    name: string;
    price: number;
    tag: FoodStatus;
    details: string[];
  }> = [
    {
      id: 'food-1',
      name: 'Masala Dosa',
      price: 50,
      tag: 'VEG',
      details: ['Crispy dosa with coconut chutney', 'Ready in 5 mins']
    }
    // TODO: Add 'Veg Biryani' (price: 90, tag: 'SPICY') and 'Cold Coffee' (price: 45, tag: 'SOLD OUT')!
  ];

  return (
    <div
      style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
        gap: '14px'
      }}
    >
      {menuItems.map((item) => (
        <FoodCard key={item.id} name={item.name} price={item.price} tag={item.tag}>
          {item.details.map((line, idx) => (
            <div key={idx}>• {line}</div>
          ))}
        </FoodCard>
      ))}
    </div>
  );
};
