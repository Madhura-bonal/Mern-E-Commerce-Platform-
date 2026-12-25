import { useState } from "react";
import { Star, ShoppingCart } from "lucide-react";
import { useCart } from "../context/CartContext";

const ProductCard = ({ product }) => {
  const { addToCart } = useCart();

    const defaultColors = [
    { name: "Matte Black", hex: "#1e293b" },
    { name: "White", hex: "#ffffff" },
    { name: "Midnight Blue", hex: "#1d4ed8" },
    { name: "Olive Green", hex: "#4d7c0f" },
  ];

  const rawColors = product.colors?.length > 1 ? product.colors : defaultColors;
  const normalizedColors = rawColors.map((c) =>
    typeof c === "string" ? { name: c, hex: "#334155" } : c
  );

  const availableSizes =
    product.sizes?.length > 1 ? product.sizes : ["S", "M", "L", "XL"];

  const [selectedSize, setSelectedSize] = useState(availableSizes[0]);
  const [selectedColor, setSelectedColor] = useState(normalizedColors[0]);

  return (
    <div className="product-card">
      <img src={product.image} alt={product.name} className="product-img" />
      
      <div className="product-body">
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <span className="badge">{product.category}</span>
          <span style={{ display: "flex", alignItems: "center", gap: "4px", fontSize: "0.85rem", color: "#eab308", fontWeight: "600" }}>
            <Star size={15} fill="#eab308" /> {product.rating}
          </span>
        </div>

        <h3 className="product-title">{product.name}</h3>
        <p className="product-desc">{product.description}</p>

        {/* Clickable Color Swatches */}
        <div style={{ marginBottom: "10px" }}>
          <span style={{ fontSize: "0.8rem", color: "#64748b", display: "block", marginBottom: "6px" }}>
            Color: <strong style={{ color: "#0f172a" }}>{selectedColor.name}</strong>
          </span>
          <div style={{ display: "flex", gap: "8px", alignItems: "center" }}>
            {normalizedColors.map((color) => {
              const isSelected = selectedColor.name === color.name;
              return (
                <button
                  key={color.name}
                  type="button"
                  title={color.name}
                  onClick={() => setSelectedColor(color)}
                  style={{
                    width: "24px",
                    height: "24px",
                    borderRadius: "50%",
                    backgroundColor: color.hex,
                    border: color.hex === "#ffffff" ? "1px solid #cbd5e1" : "none",
                    outline: isSelected ? "2px solid #2563eb" : "none",
                    outlineOffset: "2px",
                    cursor: "pointer",
                    transition: "transform 0.15s",
                    transform: isSelected ? "scale(1.1)" : "scale(1)",
                  }}
                />
              );
            })}
          </div>
        </div>

        {/* Size Pills */}
        <div style={{ display: "flex", gap: "6px", flexWrap: "wrap", marginBottom: "14px" }}>
          {availableSizes.map((size) => (
            <button
              key={size}
              type="button"
              onClick={() => setSelectedSize(size)}
              style={{
                padding: "4px 10px",
                fontSize: "0.8rem",
                borderRadius: "6px",
                border: selectedSize === size ? "1px solid #2563eb" : "1px solid #cbd5e1",
                backgroundColor: selectedSize === size ? "#eff6ff" : "white",
                color: selectedSize === size ? "#2563eb" : "#334155",
                fontWeight: selectedSize === size ? "600" : "400",
                cursor: "pointer",
              }}
            >
              {size}
            </button>
          ))}
        </div>

        <div className="product-footer">
          <span className="price">₹{product.price.toLocaleString("en-IN")}</span>
          
          <button
            className="add-btn"
            disabled={product.countInStock === 0}
            onClick={() => addToCart(product, selectedSize, selectedColor.name)}
          >
            {product.countInStock > 0 ? (
              <span style={{ display: "flex", alignItems: "center", gap: "6px" }}>
                <ShoppingCart size={16} /> Add
              </span>
            ) : (
              "Out of Stock"
            )}
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
