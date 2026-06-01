import { Link } from "react-router-dom";

function App() {
  return (
    <>
      <nav className="navbar">
        <div className="logo">
          🌶️ Gauri Arya
          <span>Departmental Store</span>
        </div>

        <a
          href="https://wa.me/918218902771"
          className="order-btn"
          target="_blank"
        >
          Order Now
        </a>
      </nav>

      <section className="hero">
        <div className="hero-content">
          <h1>Premium Homemade Spicy Garlic Chutney</h1>

          <p>
            Authentic taste made with fresh garlic, spices and traditional
            recipes.
          </p>

          <a
            href="https://wa.me/918218902771"
            target="_blank"
            className="hero-btn"
          >
            Order on WhatsApp
          </a>
        </div>
      </section>

      <section className="products">
        <h2>Our Signature Product</h2>

        <div className="card-container">
          <div className="card">
            <h3>🫙 Garlic Chutney</h3>
            <p>100g Jar</p>
            <h4>₹99</h4>
          </div>

          <div className="card">
            <h3>🫙 Garlic Chutney</h3>
            <p>250g Family Pack</p>
            <h4>₹199</h4>
          </div>
        </div>
      </section>

      <section className="services">
        <div className="service-card">
          <h2>🍽 Cloud Kitchen</h2>

          <p>
            Fresh breakfast, lunch and dinner prepared with premium ingredients.
          </p>

          <Link to="/cloud-kitchen" className="service-btn">
            Explore Menu
          </Link>
        </div>

        <div className="service-card">
          <h2>🛒 Grocery Store</h2>

          <p>
            Daily essentials, groceries, spices and household products.
          </p>

          <Link to="/grocery" className="service-btn">
            Browse Grocery
          </Link>
        </div>
      </section>

      <section className="contact">
        <h2>Contact Us</h2>

        <p>📞 8218902771</p>

        <p>
          📍 Street No.1, Preetam Nagar, Behind Mandi Samiti, Majhola Linepar,
          Moradabad
        </p>
      </section>
    </>
  );
}

export default App;