import CartItem from "../components/CartItem";
import { Link } from "react-router-dom"; // import Link

function Cart({ cartItems, updateQuantity, removeItem }) {
  const total = cartItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  return (
    <div style={{ padding: "20px" }}>
      <h2>Your Cart</h2>

      {cartItems.length === 0 ? (
        <h3>Your cart is empty</h3>
      ) : (
        <>
          {cartItems.map((item) => (
            <CartItem
              key={item.id}
              item={item}
              updateQuantity={updateQuantity}
              removeItem={removeItem}
            />
          ))}
          <h3>Total: ₹{total}</h3>

          {/* ✅ Proceed to Checkout button */}
          <Link to="/checkout">
            <button style={{ marginTop: "20px" }}>Proceed to Checkout</button>
          </Link>
        </>
      )}
    </div>
  );
}

export default Cart;
