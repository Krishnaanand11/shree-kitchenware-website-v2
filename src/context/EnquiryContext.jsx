import React, { createContext, useContext, useEffect, useState, useCallback } from 'react';

const STORAGE_KEY = 'shree_kitchenware_enquiry_list_v1';

const EnquiryContext = createContext(null);

export function EnquiryProvider({ children }) {
  const [items, setItems] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [waModalPayload, setWaModalPayload] = useState(null);
  const [toastMessage, setToastMessage] = useState('');

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    } catch {
      // Ignore storage quota issues
    }
  }, [items]);

  const showToast = useCallback((msg) => {
    setToastMessage(msg);
  }, []);

  useEffect(() => {
    if (!toastMessage) return undefined;
    const t = setTimeout(() => setToastMessage(''), 2800);
    return () => clearTimeout(t);
  }, [toastMessage]);

  const addItem = useCallback(
    (product, quantity = 1) => {
      setItems((prev) => {
        const existing = prev.find((item) => item.id === product.id);
        if (existing) {
          return prev.map((item) =>
            item.id === product.id
              ? { ...item, quantity: Math.min(50, item.quantity + quantity) }
              : item
          );
        }
        return [
          ...prev,
          {
            id: product.id,
            sku: product.sku,
            name: product.name,
            categoryLabel: product.categoryLabel,
            samplePrice: product.samplePrice,
            image: product.image,
            quantity,
          },
        ];
      });
      showToast(`Added "${product.name}" to your enquiry list.`);
    },
    [showToast]
  );

  const updateQuantity = useCallback((id, quantity) => {
    if (quantity <= 0) {
      setItems((prev) => prev.filter((item) => item.id !== id));
      return;
    }
    setItems((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, quantity: Math.min(50, quantity) } : item
      )
    );
  }, []);

  const removeItem = useCallback((id) => {
    setItems((prev) => prev.filter((item) => item.id !== id));
  }, []);

  const clearItems = useCallback(() => {
    setItems([]);
  }, []);

  const openProductDetail = useCallback((product) => {
    setSelectedProduct(product);
  }, []);

  const closeProductDetail = useCallback(() => {
    setSelectedProduct(null);
  }, []);

  const openWhatsAppEnquiry = useCallback((payload) => {
    setWaModalPayload(payload);
  }, []);

  const closeWhatsAppEnquiry = useCallback(() => {
    setWaModalPayload(null);
  }, []);

  const totalCount = items.reduce((sum, item) => sum + item.quantity, 0);
  const sampleSubtotal = items.reduce((sum, item) => sum + item.samplePrice * item.quantity, 0);

  return (
    <EnquiryContext.Provider
      value={{
        items,
        totalCount,
        sampleSubtotal,
        isDrawerOpen,
        setIsDrawerOpen,
        addItem,
        updateQuantity,
        removeItem,
        clearItems,
        selectedProduct,
        openProductDetail,
        closeProductDetail,
        waModalPayload,
        openWhatsAppEnquiry,
        closeWhatsAppEnquiry,
        toastMessage,
        showToast,
      }}
    >
      {children}
    </EnquiryContext.Provider>
  );
}

export function useEnquiry() {
  const ctx = useContext(EnquiryContext);
  if (!ctx) throw new Error('useEnquiry must be used inside EnquiryProvider');
  return ctx;
}
