import { Link, useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";

function Home() {
    const navigate = useNavigate();
    const { addToCart, cartCount } = useCart();

const savedUser = localStorage.getItem("bitebasketUser");
const user = savedUser ? JSON.parse(savedUser) : null;

const handleLogout = () => {
  localStorage.removeItem("bitebasketUser");
  alert("Logged out successfully!");
  navigate("/login");
};
  return (
    <div className="min-h-screen bg-green-50">

      {/* Navbar */}
      <nav className="bg-white shadow-md sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">

          <div className="flex items-center gap-2">
            <span className="text-3xl">🍎</span>
            <h1 className="text-2xl font-bold text-green-700">
              BiteBasket
            </h1>
          </div>

          <div className="hidden md:flex items-center gap-8">
            <a href="#" className="text-green-700 font-semibold">Home</a>
            <a href="#products" className="text-gray-600 hover:text-green-700">Products</a>
            <a href="#about" className="text-gray-600 hover:text-green-700">About Us</a>
            <a href="#contact" className="text-gray-600 hover:text-green-700">Contact</a>
          </div>

<div className="flex items-center gap-4">

<button className="text-xl relative">
  🛒
  <span className="absolute -top-2 -right-3 bg-red-500 text-white text-xs w-5 h-5 rounded-full flex items-center justify-center">
    {cartCount}
  </span>
</button>

  {user ? (
    <>
      <span className="text-green-700 font-semibold">
        Hi, {user.name}
      </span>

      <button
        onClick={handleLogout}
        className="bg-red-500 text-white px-5 py-2 rounded-full font-semibold hover:bg-red-600"
      >
        Logout
      </button>
    </>
  ) : (
    <Link
      to="/login"
      className="bg-green-600 text-white px-5 py-2 rounded-full font-semibold hover:bg-green-700"
    >
      Login
    </Link>
  )}
</div>

        </div>
      </nav>

      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 items-center gap-12">

          <div>
            <span className="inline-block bg-green-100 text-green-700 px-4 py-2 rounded-full text-sm font-semibold mb-6">
              🌿 100% Fresh & Natural
            </span>

            <h1 className="text-5xl md:text-6xl font-bold text-green-900 leading-tight">
              Fresh Food,
              <br />
              <span className="text-green-600">Healthy Life.</span>
            </h1>

            <p className="text-gray-600 text-lg mt-6 leading-relaxed">
              Discover the freshness of nature with BiteBasket.
              Get fresh fruits and vegetables delivered to your
              doorstep with quality you can trust.
            </p>

            <div className="flex flex-wrap gap-4 mt-8">
              <button className="bg-green-600 text-white px-8 py-3 rounded-full font-semibold hover:bg-green-700">
                Shop Now →
              </button>

              <button className="border-2 border-green-600 text-green-700 px-8 py-3 rounded-full font-semibold hover:bg-green-100">
                Explore More
              </button>
            </div>

            <div className="flex flex-wrap gap-6 mt-10">
              <div>
                <h3 className="text-xl font-bold text-green-800">🌱 Fresh</h3>
                <p className="text-sm text-gray-500">Natural Products</p>
              </div>

              <div>
                <h3 className="text-xl font-bold text-green-800">🚚 Fast</h3>
                <p className="text-sm text-gray-500">Home Delivery</p>
              </div>

              <div>
                <h3 className="text-xl font-bold text-green-800">💚 Healthy</h3>
                <p className="text-sm text-gray-500">Better Living</p>
              </div>
            </div>
          </div>

          <div className="relative">
            <div className="absolute inset-0 bg-green-200 rounded-full blur-3xl opacity-40"></div>

            <img
              src="https://images.unsplash.com/photo-1610832958506-aa56368176cf?auto=format&fit=crop&w=900&q=80"
              alt="Fresh fruits"
              className="relative w-full h-[450px] object-cover rounded-3xl shadow-2xl"
            />

            <div className="absolute bottom-6 left-6 bg-white p-4 rounded-2xl shadow-lg">
              <p className="text-green-700 font-bold text-lg">
                🍎 Freshness Guaranteed
              </p>
              <p className="text-gray-500 text-sm">Nature's Best for You</p>
            </div>
          </div>

        </div>
      </section>

      {/* Featured Products */}
      <section id="products" className="max-w-7xl mx-auto px-6 py-16">

        <div className="text-center mb-12">
          <span className="text-green-600 font-semibold">
            OUR FRESH COLLECTION
          </span>

          <h2 className="text-4xl font-bold text-green-900 mt-3">
            Featured Products
          </h2>

          <p className="text-gray-500 mt-4">
            Handpicked fresh fruits and vegetables for your healthy lifestyle.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">

          {/* Apple */}
          <div className="bg-white rounded-2xl shadow-md overflow-hidden hover:shadow-xl transition">
            <img
              src="https://images.unsplash.com/photo-1560806887-1e4cd0b6cbd6?auto=format&fit=crop&w=500&q=80"
              alt="Apple"
              className="w-full h-52 object-cover"
            />

            <div className="p-5">
              <span className="text-sm text-green-600 font-semibold">Fresh Fruit</span>
              <h3 className="text-xl font-bold text-gray-800 mt-2">Fresh Apple</h3>
              <p className="text-green-700 font-bold text-lg mt-3">₹120 / kg</p>

              
<button
  onClick={() =>
    addToCart({
      id: 1,
      name: "Fresh Apple",
      price: 120,
      image: "🍎",
    })
  }
  className="w-full bg-green-600 text-white py-3 rounded-xl mt-4 hover:bg-green-700"
>
  Add to Cart +
</button>


            </div>
          </div>

          {/* Banana */}
          <div className="bg-white rounded-2xl shadow-md overflow-hidden hover:shadow-xl transition">
            <img
              src="https://images.unsplash.com/photo-1571771894821-ce9b6c11b08e?auto=format&fit=crop&w=500&q=80"
              alt="Banana"
              className="w-full h-52 object-cover"
            />

            <div className="p-5">
              <span className="text-sm text-green-600 font-semibold">Fresh Fruit</span>
              <h3 className="text-xl font-bold text-gray-800 mt-2">Fresh Banana</h3>
              <p className="text-green-700 font-bold text-lg mt-3">₹60 / dozen</p>

<button
  onClick={() =>
    addToCart({
      id: 2,
      name: "Fresh Banana",
      price: 60,
      image: "🍌",
    })
  }
  className="w-full bg-green-600 text-white py-3 rounded-xl mt-4 hover:bg-green-700"
>
  Add to Cart +
</button>

              
            </div>
          </div>

          {/* Mango */}
          <div className="bg-white rounded-2xl shadow-md overflow-hidden hover:shadow-xl transition">
            <img
              src="https://images.unsplash.com/photo-1553279768-865429fa0078?auto=format&fit=crop&w=500&q=80"
              alt="Mango"
              className="w-full h-52 object-cover"
            />

            <div className="p-5">
              <span className="text-sm text-green-600 font-semibold">Seasonal Fruit</span>
              <h3 className="text-xl font-bold text-gray-800 mt-2">Fresh Mango</h3>
              <p className="text-green-700 font-bold text-lg mt-3">₹100 / kg</p>

              <button
  onClick={() =>
    addToCart({
      id: 3,
      name: "Fresh Mango",
      price: 100,
      image: "🥭",
    })
  }
  className="w-full bg-green-600 text-white py-3 rounded-xl mt-4 hover:bg-green-700"
>
  Add to Cart +
</button>
            </div>
          </div>

          {/* Broccoli */}
          <div className="bg-white rounded-2xl shadow-md overflow-hidden hover:shadow-xl transition">
            <img
              src="https://images.unsplash.com/photo-1459411621453-7b03977f4bfc?auto=format&fit=crop&w=500&q=80"
              alt="Broccoli"
              className="w-full h-52 object-cover"
            />

            <div className="p-5">
              <span className="text-sm text-green-600 font-semibold">Fresh Vegetable</span>
              <h3 className="text-xl font-bold text-gray-800 mt-2">Fresh Broccoli</h3>
              <p className="text-green-700 font-bold text-lg mt-3">₹80 / kg</p>

             
<button
  onClick={() =>
    addToCart({
      id: 4,
      name: "Fresh Broccoli",
      price: 80,
      image: "🥦",
    })
  }
  className="w-full bg-green-600 text-white py-3 rounded-xl mt-4 hover:bg-green-700"
>
  Add to Cart +
</button>

            </div>
          </div>

        </div>
      </section>

      {/* About Us */}
      <section id="about" className="bg-white py-20">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 gap-12 items-center">

          <div>
            <img
              src="https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=900&q=80"
              alt="Fresh grocery"
              className="w-full h-[400px] object-cover rounded-3xl shadow-lg"
            />
          </div>

          <div>
            <span className="text-green-600 font-semibold">
              ABOUT BITEBASKET
            </span>

            <h2 className="text-4xl font-bold text-green-900 mt-4">
              Bringing Nature's Freshness to Your Home
            </h2>

            <p className="text-gray-600 mt-6 leading-relaxed">
              BiteBasket is dedicated to providing fresh fruits and vegetables
              to make healthy living easier. We believe that every bite should
              be fresh, nutritious, and full of goodness.
            </p>

            <p className="text-gray-600 mt-4 leading-relaxed">
              Our goal is to make quality food accessible with a simple,
              convenient, and enjoyable shopping experience.
            </p>

            <button className="bg-green-600 text-white px-8 py-3 rounded-full mt-8 font-semibold hover:bg-green-700">
              Learn More →
            </button>
          </div>

        </div>
      </section>

      {/* Why Choose Us */}
      <section className="max-w-7xl mx-auto px-6 py-20">

        <div className="text-center mb-12">
          <span className="text-green-600 font-semibold">OUR BENEFITS</span>

          <h2 className="text-4xl font-bold text-green-900 mt-3">
            Why Choose BiteBasket?
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">

          <div className="bg-white p-8 rounded-2xl shadow-md text-center hover:shadow-xl transition">
            <div className="text-5xl mb-4">🌿</div>
            <h3 className="text-xl font-bold text-green-800">Fresh & Natural</h3>
            <p className="text-gray-500 mt-3">
              Enjoy fresh fruits and vegetables selected for quality.
            </p>
          </div>

          <div className="bg-white p-8 rounded-2xl shadow-md text-center hover:shadow-xl transition">
            <div className="text-5xl mb-4">🚚</div>
            <h3 className="text-xl font-bold text-green-800">Fast Delivery</h3>
            <p className="text-gray-500 mt-3">
              Get your grocery delivered conveniently to your doorstep.
            </p>
          </div>

          <div className="bg-white p-8 rounded-2xl shadow-md text-center hover:shadow-xl transition">
            <div className="text-5xl mb-4">💚</div>
            <h3 className="text-xl font-bold text-green-800">Healthy Living</h3>
            <p className="text-gray-500 mt-3">
              Make healthier choices with nutritious food every day.
            </p>
          </div>

        </div>
      </section>

      {/* Footer */}
      <footer id="contact" className="bg-green-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-6">

          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">

            <div>
              <h2 className="text-2xl font-bold">🍎 BiteBasket</h2>
              <p className="text-green-100 mt-4">
                Fresh Food, Healthy Life.
              </p>
            </div>

            <div>
              <h3 className="text-lg font-bold mb-4">Quick Links</h3>
              <div className="flex flex-col gap-2 text-green-100">
                <a href="#">Home</a>
                <a href="#products">Products</a>
                <a href="#about">About Us</a>
              </div>
            </div>

            <div>
              <h3 className="text-lg font-bold mb-4">Contact Us</h3>
              <p className="text-green-100">📧 support@bitebasket.com</p>
              <p className="text-green-100 mt-2">📍 Bhopal, India</p>
            </div>

          </div>

          <div className="border-t border-green-700 mt-10 pt-6 text-center text-green-100">
            © 2026 BiteBasket. All rights reserved.
          </div>

        </div>
      </footer>

    </div>
  );
}

export default Home;
