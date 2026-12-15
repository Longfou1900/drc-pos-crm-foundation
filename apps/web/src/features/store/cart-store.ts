import { create } from 'zustand';
import { persist } from 'zustand/middleware';

interface CartState {
  lines: Record<string, number>; // productId -> qty
  compare: string[];             // up to 3 product ids
  add: (id: string) => void;
  setQty: (id: string, qty: number) => void;
  clear: () => void;
  toggleCompare: (id: string) => void;
}

// Cart display state only. Prices are always recalculated by the server at checkout.
export const useCart = create<CartState>()(persist((set, get) => ({
  lines: {}, compare: [],
  add: id => set(s => ({ lines: { ...s.lines, [id]: (s.lines[id] ?? 0) + 1 } })),
  setQty: (id, qty) => set(s => {
    const lines = { ...s.lines };
    if (qty <= 0) delete lines[id]; else lines[id] = Math.min(qty, 99);
    return { lines };
  }),
  clear: () => set({ lines: {} }),
  toggleCompare: id => {
    const c = get().compare;
    set({ compare: c.includes(id) ? c.filter(x => x !== id) : c.length >= 3 ? c : [...c, id] });
  },
}), { name: 'drc.cart' }));
