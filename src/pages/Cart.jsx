
import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";

function Cart() {
  const {
    cartItems,
    removeFromCart,
    increaseQuantity,
    decreaseQuantity,
    cartTotal,
  } = useCart();

  return (
    <div className="min-h-screen bg-green-50 p-6">
      <div className="max-w-5xl mx-auto">

        {/* Header */}
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-3xl font-bold text-green-800">
            🛒 My Shopping Cart
          </h1>

          <Link
            to="/"
            className="bg-green-600 text-white px-5 py-2 rounded-full hover:bg-green-700"
          >
            ← Continue Shopping
          </Link>
        </div>

        {/* Empty Cart */}
        {cartItems.length === 0 ? (
          <div className="bg-white rounded-2xl shadow-md p-10 text-center">
            <div className="text-6xl mb-4">🛒</div>

            <h2 className="text-2xl font-bold text-gray-700">
              Your Cart is Empty!
            </h2>

            <p className="text-gray-500 mt-3">
              Add some fresh products to your basket.
            </p>

            <Link
              to="/"
              className="inline-block bg-green-600 text-white px-6 py-3 rounded-xl mt-6 hover:bg-green-700"
            >
              Shop Now
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

            {/* Cart Products */}
            <div className="lg:col-span-2 space-y-4">
              {cartItems.map((item) => (
                <div
                  key={item.id}
                  className="bg-white rounded-2xl shadow-md p-5 flex flex-col sm:flex-row justify-between items-center gap-4"
                >
                  <div>
                    <h3 className="text-xl font-bold text-gray-800">
                      {item.name}
                    </h3>

                    <p className="text-green-700 font-semibold mt-2">
                      ₹{item.price} per unit
                    </p>

                    <p className="text-gray-500 mt-1">
                      Subtotal: ₹{item.price * item.quantity}
                    </p>
                  </div>

                  {/* Quantity Controls */}
                  <div className="flex items-center gap-3">
                    <button
                      onClick={() => decreaseQuantity(item.id)}
                      className="bg-gray-200 px-3 py-2 rounded-lg font-bold hover:bg-gray-300"
                    >
                      −
                    </button>

                    <span className="text-lg font-bold">
                      {item.quantity}
                    </span>

                    <button
                      onClick={() => increaseQuantity(item.id)}
                      className="bg-green-600 text-white px-3 py-2 rounded-lg font-bold hover:bg-green-700"
                    >
                      +
                    </button>
                  </div>

                  {/* Remove Button */}
                  <button
                    onClick={() => removeFromCart(item.id)}
                    className="bg-red-500 text-white px-4 py-2 rounded-lg hover:bg-red-600"
                  >
                    Remove
                  </button>
                </div>
              ))}
            </div>

            {/* Order Summary */}
            <div className="bg-white rounded-2xl shadow-md p-6 h-fit">
              <h2 className="text-2xl font-bold text-green-800 mb-6">
                Order Summary
              </h2>

              <div className="flex justify-between mb-4">
                <span className="text-gray-600">Total Items</span>
                <span className="font-bold">
                  {cartItems.reduce(
                    (total, item) => total + item.quantity,
                    0
                  )}
                </span>
              </div>

              <div className="flex justify-between mb-4">
                <span className="text-gray-600">Subtotal</span>
                <span className="font-bold">₹{cartTotal}</span>
              </div>

              <div className="flex justify-between mb-4">
                <span className="text-gray-600">Delivery</span>
                <span className="text-green-600 font-bold">FREE</span>
              </div>

              <hr className="my-4" />

              <div className="flex justify-between text-xl">
                <span className="font-bold">Grand Total</span>
                <span className="font-bold text-green-700">
                  ₹{cartTotal}
                </span>
              </div>

              <button
                onClick={() => alert("Checkout coming soon!")}
                className="w-full bg-green-600 text-white py-3 rounded-xl mt-6 font-semibold hover:bg-green-700"
              >
                Proceed to Checkout →
              </button>
            </div>

          </div>
        )}
      </div>
    </div>
  );
}

export default Cart;
