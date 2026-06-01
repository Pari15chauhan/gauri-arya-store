import { Link } from "react-router-dom";

function CloudKitchen() {
  return (
    <div className="page">
      <h1>Cloud Kitchen Menu</h1>

      <div className="card-container">

        <div className="food-card">
          <img
            src="https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=600"
            alt=""
          />
          <h3>Veg Thali</h3>
          <p>Dal, Sabzi, Rice, Roti</p>
        </div>

        <div className="food-card">
          <img
            src="https://images.unsplash.com/photo-1565557623262-b51c2513a641?w=600"
            alt=""
          />
          <h3>Paneer Curry</h3>
          <p>Fresh Homemade Paneer</p>
        </div>

        <div className="food-card">
          <img
            src="https://images.unsplash.com/photo-1631452180519-c014fe946bc7?w=600"
            alt=""
          />
          <h3>Shahi Paneer</h3>
          <p>Fresh And Healthy</p>
        </div>

      </div>

      <Link to="/" className="service-btn">
        Back Home
      </Link>
    </div>
  );
}

export default CloudKitchen;