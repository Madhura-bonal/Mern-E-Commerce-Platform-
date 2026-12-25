import { useState } from "react";
import { useStore } from "../context/StoreContext";
import { PlusCircle, Trash2, Package, IndianRupee, ShoppingBag, Upload, Download } from "lucide-react";

const AdminDashboard = () => {
  const { products, orders, addProduct, bulkAddProducts, deleteProduct, updateOrderStatus } = useStore();
  const [activeTab, setActiveTab] = useState("products");

  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [category, setCategory] = useState("Electronics");
  const [stock, setStock] = useState("10");
  const [imageUrl, setImageUrl] = useState("");
  const [description, setDescription] = useState("");
  const [sizesInput, setSizesInput] = useState("S, M, L, XL");
  const [colorsInput, setColorsInput] = useState("Matte Black:#1e293b, White:#ffffff, Blue:#1d4ed8");

  const totalRevenue = orders.reduce((sum, order) => sum + order.totalAmount, 0);

  const parseColors = (str) => {
    return str
      .split(",")
      .map((pair) => {
        const parts = pair.split(":");
        const cName = parts[0]?.trim();
        const cHex = parts[1]?.trim();
        if (!cName) return null;
        return { name: cName, hex: cHex || "#334155" };
      })
      .filter(Boolean);
  };

  const handleAddProduct = (e) => {
    e.preventDefault();
    if (!name || !price) return;

    addProduct({
      name,
      price: Number(price),
      category,
      countInStock: Number(stock),
      image: imageUrl || "https://unsplash.com",
      description: description || "Quality product added from Seller/Admin Dashboard.",
      sizes: sizesInput.split(",").map((s) => s.trim()).filter(Boolean),
      colors: parseColors(colorsInput),
    });

    setName("");
    setPrice("");
    setImageUrl("");
    setDescription("");
    alert("Product added to storefront!");
  };

  const handleDownloadSampleCSV = () => {
    const csvContent = [
      "name,price,category,countInStock,sizes,image,description",
      "Wireless Earbuds Pro,1999,Electronics,20,Standard|Pro,https://unsplash.com cancelling earbuds with 24h case",
      "Linen Casual Shirt,1299,Clothing,15,S|M|L|XL,https://unsplash.com linen button-down shirt",
      "Sport Gym Duffel Bag,1599,Accessories,12,25L|40L,https://unsplash.com travel and gym bag",
    ].join("\n");

    const blob = new Blob([csvContent], { type: "text/csv" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "shopease_bulk_template.csv";
    a.click();
  };

  const handleBulkUpload = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      const text = event.target.result;
      try {
        if (file.name.endsWith(".json")) {
          const parsed = JSON.parse(text);
          const list = Array.isArray(parsed) ? parsed : [parsed];
          bulkAddProducts(list);
          alert(`Successfully imported ${list.length} products!`);
        } else {
          const lines = text.trim().split("\n");
          const headers = lines[0].split(",").map((h) => h.trim());
          const imported = lines.slice(1).map((line) => {
            const values = line.split(",");
            const obj = {};
            headers.forEach((h, i) => {
              obj[h] = values[i]?.trim();
            });
            return {
              name: obj.name,
              price: Number(obj.price) || 999,
              category: obj.category || "Electronics",
              countInStock: Number(obj.countInStock) || 10,
              sizes: obj.sizes ? obj.sizes.split("|") : ["S", "M", "L", "XL"],
              image: obj.image || "https://unsplash.com",
              description: obj.description || "Bulk uploaded product.",
            };
          });
          bulkAddProducts(imported);
          alert(`Successfully imported ${imported.length} products from CSV!`);
        }
      } catch {
        alert("Invalid file format. Please use the Sample CSV template or valid JSON.");
      }
      e.target.value = "";
    };
    reader.readAsText(file);
  };

  return (
    <div className="container">
      <h2 style={{ marginBottom: "20px" }}>Seller & Admin Dashboard</h2>

      {/* KPI Summary Cards */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: "18px", marginBottom: "28px" }}>
        <div style={kpiCard}>
          <IndianRupee size={28} color="#16a34a" />
          <div>
            <p style={{ color: "#64748b", fontSize: "0.85rem" }}>Total Revenue</p>
            <h3>₹{totalRevenue.toLocaleString("en-IN")}</h3>
          </div>
        </div>

        <div style={kpiCard}>
          <ShoppingBag size={28} color="#2563eb" />
          <div>
            <p style={{ color: "#64748b", fontSize: "0.85rem" }}>Total Orders</p>
            <h3>{orders.length}</h3>
          </div>
        </div>

        <div style={kpiCard}>
          <Package size={28} color="#9333ea" />
          <div>
            <p style={{ color: "#64748b", fontSize: "0.85rem" }}>Active Catalog</p>
            <h3>{products.length} Products</h3>
          </div>
        </div>
      </div>

      {/* Navigation Tabs */}
      <div style={{ display: "flex", gap: "12px", marginBottom: "24px" }}>
        <button
          onClick={() => setActiveTab("products")}
          className={`cat-btn ${activeTab === "products" ? "active" : ""}`}
        >
          Manage Products ({products.length})
        </button>
        <button
          onClick={() => setActiveTab("orders")}
          className={`cat-btn ${activeTab === "orders" ? "active" : ""}`}
        >
          Manage Orders ({orders.length})
        </button>
      </div>

      {/* TAB 1: PRODUCTS MANAGEMENT */}
      {activeTab === "products" && (
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(330px, 1fr))", gap: "24px", alignItems: "start" }}>
          <div style={{ display: "grid", gap: "20px" }}>
            {/* Bulk Catalog Upload Card */}
            <div style={{ background: "white", padding: "22px", borderRadius: "14px", boxShadow: "0 2px 8px rgba(0,0,0,0.05)", border: "1px dashed #93c5fd" }}>
              <h3 style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "8px" }}>
                <Upload size={20} color="#2563eb" /> Bulk Product Upload (CSV / JSON)
              </h3>
              <p style={{ fontSize: "0.85rem", color: "#64748b", marginBottom: "14px" }}>
                Upload dozens of products at once using a spreadsheet—just like Amazon Seller Central.
              </p>

              <div style={{ display: "flex", gap: "10px", flexWrap: "wrap", alignItems: "center" }}>
                <label
                  style={{
                    background: "#2563eb",
                    color: "white",
                    padding: "9px 14px",
                    borderRadius: "8px",
                    cursor: "pointer",
                    fontSize: "0.88rem",
                    fontWeight: "600",
                    display: "inline-flex",
                    alignItems: "center",
                    gap: "6px",
                  }}
                >
                  <Upload size={16} /> Choose CSV / JSON File
                  <input type="file" accept=".csv,.json" onChange={handleBulkUpload} style={{ display: "none" }} />
                </label>

                <button
                  type="button"
                  onClick={handleDownloadSampleCSV}
                  style={{
                    background: "#f1f5f9",
                    color: "#334155",
                    border: "1px solid #cbd5e1",
                    padding: "9px 12px",
                    borderRadius: "8px",
                    cursor: "pointer",
                    fontSize: "0.85rem",
                    display: "inline-flex",
                    alignItems: "center",
                    gap: "6px",
                  }}
                >
                  <Download size={15} /> Sample CSV
                </button>
              </div>
            </div>

            {/* Single Product Form */}
            <form onSubmit={handleAddProduct} style={{ background: "white", padding: "22px", borderRadius: "14px", boxShadow: "0 2px 8px rgba(0,0,0,0.05)" }}>
              <h3 style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "16px" }}>
                <PlusCircle size={20} color="#2563eb" /> Add Single Product
              </h3>

              <div style={{ display: "grid", gap: "12px" }}>
                <input type="text" placeholder="Product Name *" value={name} onChange={(e) => setName(e.target.value)} style={inputStyle} required />
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "10px" }}>
                  <input type="number" placeholder="Price (₹) *" value={price} onChange={(e) => setPrice(e.target.value)} style={inputStyle} required />
                  <input type="number" placeholder="Stock Qty" value={stock} onChange={(e) => setStock(e.target.value)} style={inputStyle} />
                </div>

                <select value={category} onChange={(e) => setCategory(e.target.value)} style={inputStyle}>
                  <option value="Electronics">Electronics</option>
                  <option value="Clothing">Clothing</option>
                  <option value="Footwear">Footwear</option>
                  <option value="Accessories">Accessories</option>
                </select>

                <input type="text" placeholder="Image URL (optional)" value={imageUrl} onChange={(e) => setImageUrl(e.target.value)} style={inputStyle} />
                <input
                  type="text"
                  placeholder="Sizes (e.g. S, M, L, XL)"
                  value={sizesInput}
                  onChange={(e) => setSizesInput(e.target.value)}
                  style={inputStyle}
                />
                <input
                  type="text"
                  placeholder="Colors (Name:#Hex, e.g. Black:#000000, Red:#dc2626)"
                  value={colorsInput}
                  onChange={(e) => setColorsInput(e.target.value)}
                  style={inputStyle}
                />

                <textarea
                  placeholder="Short Description"
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  rows="2"
                  style={inputStyle}
                />

                <button type="submit" className="add-btn" style={{ padding: "12px" }}>
                  + Add Product to Store
                </button>
              </div>
            </form>
          </div>

          {/* Product Inventory List */}
          <div style={{ background: "white", padding: "22px", borderRadius: "14px", boxShadow: "0 2px 8px rgba(0,0,0,0.05)" }}>
            <h3 style={{ marginBottom: "16px" }}>Current Inventory ({products.length})</h3>
            <div style={{ display: "grid", gap: "12px", maxHeight: "650px", overflowY: "auto" }}>
              {products.map((item) => (
                <div
                  key={item._id}
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    padding: "10px",
                    border: "1px solid #e2e8f0",
                    borderRadius: "10px",
                  }}
                >
                  <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                    <img
                      src={item.image}
                      alt={item.name}
                      style={{ width: "50px", height: "50px", objectFit: "cover", borderRadius: "8px" }}
                    />
                    <div>
                      <p style={{ fontWeight: "600", fontSize: "0.95rem" }}>{item.name}</p>
                      <p style={{ fontSize: "0.8rem", color: "#64748b" }}>
                        ₹{item.price.toLocaleString("en-IN")} • {item.category} • Stock: {item.countInStock}
                      </p>
                    </div>
                  </div>
                  <button
                    onClick={() => deleteProduct(item._id)}
                    style={{ color: "#ef4444", background: "none", border: "none", cursor: "pointer", padding: "6px" }}
                    title="Delete Product"
                  >
                    <Trash2 size={18} />
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* TAB 2: ORDERS MANAGEMENT */}
      {activeTab === "orders" && (
        <div style={{ background: "white", padding: "22px", borderRadius: "14px", boxShadow: "0 2px 8px rgba(0,0,0,0.05)" }}>
          <h3 style={{ marginBottom: "16px" }}>Customer Orders</h3>
          {orders.length === 0 ? (
            <p style={{ color: "#64748b" }}>No orders placed yet.</p>
          ) : (
            <div style={{ display: "grid", gap: "14px" }}>
              {orders.map((order) => (
                <div
                  key={order._id}
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    padding: "14px",
                    border: "1px solid #e2e8f0",
                    borderRadius: "10px",
                    flexWrap: "wrap",
                    gap: "12px",
                  }}
                >
                  <div>
                    <p style={{ fontWeight: "700" }}>
                      {order._id} — {order.customerName}
                    </p>
                    <p style={{ fontSize: "0.85rem", color: "#64748b" }}>
                      {order.items.length} item(s) • ₹{order.totalAmount.toLocaleString("en-IN")} • {order.shippingAddress}
                    </p>
                  </div>

                  <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                    <label style={{ fontSize: "0.85rem", fontWeight: "600" }}>Status:</label>
                    <select
                      value={order.status}
                      onChange={(e) => updateOrderStatus(order._id, e.target.value)}
                      style={{
                        padding: "6px 10px",
                        borderRadius: "6px",
                        border: "1px solid #cbd5e1",
                        fontWeight: "600",
                      }}
                    >
                      <option value="Processing">Processing</option>
                      <option value="Shipped">Shipped</option>
                      <option value="Delivered">Delivered</option>
                    </select>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
};

const kpiCard = {
  background: "white",
  padding: "20px",
  borderRadius: "14px",
  boxShadow: "0 2px 8px rgba(0,0,0,0.05)",
  display: "flex",
  alignItems: "center",
  gap: "16px",
};

const inputStyle = {
  width: "100%",
  padding: "10px 12px",
  border: "1px solid #cbd5e1",
  borderRadius: "8px",
  fontSize: "0.9rem",
};

export default AdminDashboard;
