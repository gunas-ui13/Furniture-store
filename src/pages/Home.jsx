import { useState } from "react";
import products from "../data/products";
import ProductCard from "../components/ProductCard";

function Home() {
  const [selectedCategory, setSelectedCategory] = useState("Sofa");

  const categories = [
    "Sofa",
    "Chair",
    "Bed",
    "Lamp"
  ];

  const filteredProducts = products.filter(
    (product) => product.type === selectedCategory
  );

  return (
    <div style={{ padding: "20px" }}>
      <h2>Featured Products</h2>

      {/* Dropdown for Category Selection */}
      <div style={{ marginBottom: "20px" }}>
        <label htmlFor="category" style={{ marginRight: "10px" }}>
          Select Category:
        </label>
        <select
          id="category"
          value={selectedCategory}
          onChange={(e) => setSelectedCategory(e.target.value)}
          style={{ padding: "8px", fontSize: "16px" }}
        >
          {categories.map((category) => (
            <option key={category} value={category}>
              {category}
            </option>
          ))}
        </select>
      </div>

      {/* Product List */}
      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          gap: "20px",
          justifyContent: "center"
        }}
      >
        {filteredProducts.length > 0 ? (
          filteredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))
        ) : (
          <p>No products available for this category.</p>
        )}
      </div>
    </div>
  );
}

export default Home;
