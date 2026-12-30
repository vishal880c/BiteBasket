
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";

function Checkout() {
    const { cartItems, cartTotal, clearCart } = useCart();
  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");
  const [city, setCity] = useState("");
  const [payment, setPayment] = useState("Cash on Delivery");

  const handleOrder = (e) => {
    e.preventDefault();

    if (cartItems.length === 0) {
      alert("Your cart is empty!");
      navigate("/");
      return;
    }

    const order = {
      customer: { name, phone, address, city },
      items: cartItems,
      total: cartTotal,
      payment,
      date: new Date().toLocaleString(),
    };

    localStorage.setItem("bitebasketOrder", JSON.stringify(order));
    clearCart();

    alert("🎉 Order placed successfully!");
    navigate("/");
  };

  return (
    <div className="min-h-screen bg-green-50 p-6">
      <div className="max-w-3xl mx-auto bg-white p-8 rounded-2xl shadow-lg">
        <h1 className="text-3xl font-bold text-green-800 mb-6">
          🛍️ Checkout
        </h1>

        <form onSubmit={handleOrder} className="space-y-5">
          <div>
            <label className="block font-semibold mb-2">Full Name</label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
              className="w-full border border-gray-300 p-3 rounded-lg"
              placeholder="Enter your full name"
            />
          </div>

          <div>
            <label className="block font-semibold mb-2">Mobile Number</label>
            <input
              type="tel"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              required
              pattern="[0-9]{10}"
              className="w-full border border-gray-300 p-3 rounded-lg"
              placeholder="10 digit mobile number"
            />
          </div>

          <div>
            <label className="block font-semibold mb-2">Address</label>
            <textarea
              value={address}
              onChange={(e) => setAddress(e.target.value)}
              required
              rows="3"
              className="w-full border border-gray-300 p-3 rounded-lg"
              placeholder="House no, street, area"
            />
          </div>

          <div>
            <label className="block font-semibold mb-2">City</label>
            <input
              type="text"
              value={city}
              onChange={(e) => setCity(e.target.value)}
              required
              className="w-full border border-gray-300 p-3 rounded-lg"
              placeholder="Enter your city"
            />
          </div>

          <div>
            <label className="block font-semibold mb-2">Payment Method</label>
            <select
              value={payment}
              onChange={(e) => setPayment(e.target.value)}
              className="w-full border border-gray-300 p-3 rounded-lg"
            >
              <option>Cash on Delivery</option>
              <option>UPI (Demo)</option>
            </select>
          </div>

          <div className="bg-green-50 p-4 rounded-lg">
            <h2 className="font-bold text-xl text-green-800">
              Order Total: ₹{cartTotal}
            </h2>
          </div>

          <button
            type="submit"
            className="w-full bg-green-600 text-white py-3 rounded-xl font-semibold hover:bg-green-700"
          >
            Place Order →
          </button>

          <Link
            to="/cart"
            className="block text-center text-green-700 font-semibold"
          >
            ← Back to Cart
          </Link>
        </form>
      </div>
    </div>
  );
}

export default Checkout;
