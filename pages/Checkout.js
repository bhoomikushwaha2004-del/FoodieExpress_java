import React, { useContext, useState } from "react";
import { CartContext } from "../context/CartContext";
import { useNavigate } from "react-router-dom";

function Checkout() {
  const { cart, clearCart } = useContext(CartContext);
  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [address, setAddress] = useState("");
  const [mobile, setMobile] = useState("");
  const [paymentMode, setPaymentMode] = useState(""); // ✅ FIX

  const total = cart.reduce(
    (sum, item) => sum + item.price * item.qty,
    0
  );

  // ✅ PLACE ORDER (COD / AFTER ONLINE PAYMENT)
  function placeOrder(mode, paymentId = null) {
  fetch("http://localhost:8080/api/order/place", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "Authorization": "Bearer " + localStorage.getItem("token")
    },
    body: JSON.stringify({
      name,
      address,
      mobile,
      totalAmount: total,
      paymentMode: mode,
      paymentId: paymentId,
      items: cart.map(item => ({
        menuItemId: item.id,
        quantity: item.qty,
        price: item.price
      }))
    })
  })
    .then(res => {
      if (!res.ok) throw new Error("ORDER_SAVE_FAILED");
      return res.json();
    })
    .then(() => {
      alert("Order Confirmed ✅");
      clearCart();
      navigate("/success");
    })
    .catch(() => {
      // ⚠️ VERY IMPORTANT
      alert(
        "Payment successful but order save failed.\nPlease contact support."
      );
    });
}


  // ✅ RAZORPAY PAYMENT
  function payOnline() {
  fetch(`http://localhost:8080/api/payment/create-order?amount=${total}`, {
    method: "POST"
  })
    .then(res => {
      if (!res.ok) throw new Error("Payment order failed");
      return res.json();
    })
    .then(order => {

      const options = {
        key: "rzp_test_RpbabY52aJO1cD", // ONLY KEY ID
        amount: order.amount,
        currency: "INR",
        name: "FoodieExpress",
        description: "Food Order Payment",
        order_id: order.id,

        handler: function (response) {

  // ✅ PAYMENT SUCCESS CONFIRMED
  console.log("Payment ID:", response.razorpay_payment_id);

  // ❌ YAHAN "PAYMENT FAILED" MAT DIKHANA
  // Sirf order save try karo
  placeOrder("ONLINE", response.razorpay_payment_id);
}
,

        theme: { color: "#198754" }
      };

      new window.Razorpay(options).open();
    })
    .catch(err => {
      console.error(err);
      alert("Online payment failed");
    });
}


  return (
    <div className="container mt-5" style={{ maxWidth: "600px" }}>
      <h3 className="mb-4">Checkout</h3>

      <div className="card p-4 shadow">

        {cart.map(item => (
          <p key={item.id}>
            {item.name} × {item.qty} = ₹{item.price * item.qty}
          </p>
        ))}

        <h4 className="text-success">Total: ₹{total}</h4>

        <select
          className="form-select my-3"
          value={paymentMode}
          onChange={e => setPaymentMode(e.target.value)}
        >
          <option value="">Select Payment Mode</option>
          <option value="COD">Cash on Delivery</option>
          <option value="ONLINE">Online Payment</option>
        </select>

        <input
          className="form-control mb-2"
          placeholder="Name"
          value={name}
          onChange={e => setName(e.target.value)}
        />

        <input
          className="form-control mb-2"
          placeholder="Mobile"
          value={mobile}
          onChange={e => setMobile(e.target.value)}
        />

        <textarea
          className="form-control mb-3"
          placeholder="Address"
          value={address}
          onChange={e => setAddress(e.target.value)}
        />

        {paymentMode === "COD" && (
          <button className="btn btn-primary w-100"
            onClick={() => placeOrder("COD")}
          >
            Place Order (COD)
          </button>
        )}

        {paymentMode === "ONLINE" && (
          <button className="btn btn-success w-100"
            onClick={payOnline}
          >
            Pay Online
          </button>
        )}
      </div>
    </div>
  );
}

export default Checkout;
