function Checkout() {
  return (
    <div style={{ padding: "20px" }}>
      <h2>Checkout</h2>
      <form>
        <input type="text" placeholder="Full Name" required /><br />
        <input type="text" placeholder="Address" required /><br />
        <input type="text" placeholder="Phone Number" required /><br />
        <button type="submit">Place Order</button>
      </form>
    </div>
  );
}

export default Checkout;
