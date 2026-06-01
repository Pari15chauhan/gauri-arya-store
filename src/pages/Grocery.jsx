import { Link } from "react-router-dom";

function Grocery() {
  return (
    <div className="page">
      <h1>Grocery Store</h1>

      <div className="card-container">

        <div className="food-card">
          <img
            src="https://images.unsplash.com/photo-1586201375761-83865001e31c?w=600"
            alt=""
          />
          <h3>Rice</h3>
        </div>

        <div className="food-card">
          <img
            src="https://images.unsplash.com/photo-1574323347407-f5e1ad6d020b?w=600"
            alt=""
          />
          <h3>Wheat Flour</h3>
        </div>

        <div className="food-card">
          <img
            src="https://images.unsplash.com/photo-1615485290382-441e4d049cb5?w=600"
            alt=""
          />
          <h3>Pulses</h3>
        </div>

      </div>

      <Link to="/" className="service-btn">
        Back Home
      </Link>
    </div>
  );
}

export default Grocery;