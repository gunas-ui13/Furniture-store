import "../styles/components.css";
import { Link } from "react-router-dom";

function Header() {
  return (
    <header
      style={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        padding: "20px",
        backgroundColor: "#2c3e50",
        color: "#fff",
        position: "sticky",
        top: 0,
        zIndex: 1000
      }}
    >
      {/* Store Title */}
      <h1
        style={{
          flex: 1,
          textAlign: "center",
          margin: 0,
          fontSize: "32px",
          fontWeight: "bold",
          letterSpacing: "2px"
        }}
      >
        Furniture Store
      </h1>

      {/* Navigation */}
      <nav
        style={{
          position: "absolute",
          right: "20px"
        }}
      >
        <Link
          to="/"
          style={{
            margin: "0 15px",
            color: "#fff",
            textDecoration: "none",
            fontSize: "18px"
          }}
        >
          Home
        </Link>
        <Link
          to="/products"
          style={{
            margin: "0 15px",
            color: "#fff",
            textDecoration: "none",
            fontSize: "18px"
          }}
        >
          Products
        </Link>
        <Link
          to="/cart"
          style={{
            margin: "0 15px",
            color: "#fff",
            textDecoration: "none",
            fontSize: "18px"
          }}
        >
          Cart
        </Link>
      </nav>
    </header>
  );
}

export default Header;
