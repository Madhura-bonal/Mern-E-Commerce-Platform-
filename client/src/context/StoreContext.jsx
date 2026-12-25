import { createContext, useContext, useState, useEffect } from "react";
import { products as initialProducts } from "../data/products";

const StoreContext = createContext();

export const StoreProvider = ({ children }) => {
  // Products state (initialized from data/products.js or localStorage)
  const [products, setProducts] = useState(() => {
    const saved = localStorage.getItem("shopEaseProducts_v3");
    return saved ? JSON.parse(saved) : initialProducts;
  });

  // Orders state
  const [orders, setOrders] = useState(() => {
    const saved = localStorage.getItem("shopEaseOrders");
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem("shopEaseProducts_v3", JSON.stringify(products));
  }, [products]);

  useEffect(() => {
    localStorage.setItem("shopEaseOrders", JSON.stringify(orders));
  }, [orders]);

  // Place a new order
  const placeOrder = (orderData) => {
    const newOrder = {
      _id: "ORD-" + Math.floor(100000 + Math.random() * 900000),
      date: new Date().toLocaleDateString("en-IN", {
        day: "numeric",
        month: "short",
        year: "numeric",
      }),
      status: "Processing",
      ...orderData,
    };
    setOrders((prev) => [newOrder, ...prev]);
    return newOrder;
  };

  // Admin: Update order status
  const updateOrderStatus = (orderId, newStatus) => {
    setOrders((prev) =>
      prev.map((order) =>
        order._id === orderId ? { ...order, status: newStatus } : order
      )
    );
  };

  // Admin: Add a single new product
  const addProduct = (productData) => {
    const newProduct = {
      _id: Date.now().toString(),
      rating: 4.5,
      ...productData,
    };
    setProducts((prev) => [newProduct, ...prev]);
  };

  // Admin: Add multiple products at once (from CSV/JSON upload)
  const bulkAddProducts = (newProductsList) => {
    const formatted = newProductsList.map((item, idx) => ({
      _id: (Date.now() + idx).toString(),
      rating: 4.5,
      countInStock: Number(item.countInStock) || 10,
      price: Number(item.price) || 999,
      sizes: Array.isArray(item.sizes) ? item.sizes : ["S", "M", "L", "XL"],
      colors: Array.isArray(item.colors)
        ? item.colors
        : [
            { name: "Matte Black", hex: "#1e293b" },
            { name: "White", hex: "#ffffff" },
          ],
      image:
        item.image ||
        "https://unsplash.com",
      ...item,
    }));
    setProducts((prev) => [...formatted, ...prev]);
  };

  // Admin: Delete a product
  const deleteProduct = (id) => {
    setProducts((prev) => prev.filter((item) => item._id !== id));
  };

  return (
    <StoreContext.Provider
      value={{
        products,
        orders,
        placeOrder,
        updateOrderStatus,
        addProduct,
        bulkAddProducts,
        deleteProduct,
      }}
    >
      {children}
    </StoreContext.Provider>
  );
};

export const useStore = () => useContext(StoreContext);
