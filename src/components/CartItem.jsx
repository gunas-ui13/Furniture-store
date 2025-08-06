function CartItem({ item, updateQuantity, removeItem }) {
  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        backgroundColor: "white",
        padding: "10px",
        marginBottom: "10px",
        borderRadius: "8px",
        boxShadow: "0 2px 5px rgba(0,0,0,0.1)",
      }}
    >
      <img
        src={item.image}
        alt={item.name}
        style={{ width: "100px", height: "100px", objectFit: "contain" }}
      />

      <div style={{ flex: 1, marginLeft: "20px" }}>
        <h3>{item.name}</h3>
        <p>Price: ₹{item.price}</p>
      </div>

      <div>
        <button onClick={() => updateQuantity(item.id, item.quantity - 1)}>-</button>
        <span style={{ margin: "0 10px" }}>{item.quantity}</span>
        <button onClick={() => updateQuantity(item.id, item.quantity + 1)}>+</button>
      </div>

      <button
        onClick={() => removeItem(item.id)}
        style={{
          marginLeft: "20px",
          backgroundColor: "red",
          color: "white",
          border: "none",
          padding: "5px 10px",
          cursor: "pointer",
          borderRadius: "5px",
        }}
      >
        Remove
      </button>
    </div>
  );
}

export default CartItem;
