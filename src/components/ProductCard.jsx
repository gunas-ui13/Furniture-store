import "../styles/components.css";
import { Link } from "react-router-dom";

function ProductCard({ product }) {
  return (
    <div 
      style={{ 
        border: "1px solid #ccc", 
        padding: "10px", 
        width: "200px", 
        textAlign: "center" 
      }}
    >
      <img 
        src={product.image} 
        alt={product.name} 
        style={{ 
          width: "180px", 
          height: "180px", 
          objectFit: "cover", 
          marginBottom: "10px" 
        }} 
      />
      <h3>{product.name}</h3>
      <p>₹{product.price}</p>
      <p>{product.color}</p>
      <Link to={`/product/${product.id}`}>View Details</Link>
    </div>
  );
}

export default ProductCard;
