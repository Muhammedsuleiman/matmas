import React, { createContext, useContext, useState, useCallback } from 'react';
import type { Product, SelectionItem } from '../types';
import { useStoreSettingsCtx } from './StoreSettingsContext';

interface SelectionContextType {
  items: SelectionItem[];
  addToSelection: (product: Product, size?: string, color?: string) => void;
  removeFromSelection: (productId: string) => void;
  clearSelection: () => void;
  sendSelectionWhatsApp: () => void;
  isInSelection: (productId: string) => boolean;
}

const SelectionContext = createContext<SelectionContextType>({
  items: [],
  addToSelection: () => {},
  removeFromSelection: () => {},
  clearSelection: () => {},
  sendSelectionWhatsApp: () => {},
  isInSelection: () => false,
});

export function SelectionProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<SelectionItem[]>([]);
  const { whatsapp } = useStoreSettingsCtx();

  const addToSelection = useCallback((product: Product, size?: string, color?: string) => {
    setItems(prev => {
      if (prev.some(item => item.product.id === product.id)) return prev;
      return [...prev, { product, selectedSize: size, selectedColor: color }];
    });
  }, []);

  const removeFromSelection = useCallback((productId: string) => {
    setItems(prev => prev.filter(item => item.product.id !== productId));
  }, []);

  const clearSelection = useCallback(() => {
    setItems([]);
  }, []);

  const isInSelection = useCallback((productId: string) => {
    return items.some(item => item.product.id === productId);
  }, [items]);

  const sendSelectionWhatsApp = useCallback(() => {
    if (items.length === 0) return;

    let message = 'Hello, I am interested in the following products from Matmas Kiddies Store:\n\n';

    items.forEach((item, index) => {
      message += `${index + 1}. ${item.product.name}\n`;
      message += `   Price: \u20A6${item.product.price.toLocaleString()}\n`;
      if (item.selectedSize) message += `   Size: ${item.selectedSize}\n`;
      if (item.selectedColor) message += `   Color: ${item.selectedColor}\n`;
      message += '\n';
    });

    message += 'Please let me know about availability and delivery. Thank you!';

    const encoded = encodeURIComponent(message);
    window.open(`https://wa.me/${whatsapp.replace('+', '')}?text=${encoded}`, '_blank');
  }, [items]);

  return (
    <SelectionContext.Provider value={{
      items,
      addToSelection,
      removeFromSelection,
      clearSelection,
      sendSelectionWhatsApp,
      isInSelection,
    }}>
      {children}
    </SelectionContext.Provider>
  );
}

export function useSelection() {
  return useContext(SelectionContext);
}
