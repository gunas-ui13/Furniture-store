import "../styles/components.css";
import { useParams } from "react-router-dom";
import products from "../data/products";
import { useState } from "react";

function ProductDetail({ addToCart }) {
  const { id } = useParams();
  const product = products.find((p) => p.id === parseInt(id));
  const [buttonClicked, setButtonClicked] = useState(false);

  if (!product) return <h2>Product not found</h2>;

  const handleAddToCart = () => {
    addToCart(product);
    setButtonClicked(true);
    setTimeout(() => setButtonClicked(false), 200); // Button feedback
  };

  return (
    <div
      style={{
        display: "flex",
        justifyContent: "center",
        alignItems: "flex-start",
        gap: "40px",
        padding: "40px",
        backgroundColor: "white",
        borderRadius: "8px",
        maxWidth: "1200px",
        margin: "20px auto",
      }}
    >
      {/* Image */}
      <div>
        <img
          src={product.image}
          alt={product.name}
          style={{
            width: "400px",
            height: "400px",
            objectFit: "contain",
            backgroundColor: "#f8f8f8",
            borderRadius: "6px",
          }}
        />
      </div>

      {/* Details */}
      <div style={{ maxWidth: "500px" }}>
        <h2>{product.name}</h2>
        <p>{product.description}</p>
        <p><strong>Price:</strong> ₹{product.price}</p>
        <p><strong>Color:</strong> {product.color}</p>
        <p><strong>Type:</strong> {product.type}</p>
        <p><strong>Availability:</strong> In Stock</p>

        <button
          onClick={handleAddToCart}
          style={{
            padding: "10px 20px",
            marginTop: "10px",
            cursor: "pointer",
            backgroundColor: buttonClicked ? "#28a745" : "#007bff",
            color: "white",
            border: "none",
            borderRadius: "5px",
            transition: "0.2s",
          }}
        >
          {buttonClicked ? "Added!" : "Add to Cart"}
        </button>
      </div>
    </div>
  );
}

export default ProductDetail;
