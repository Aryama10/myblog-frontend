import { useParams, Link } from "react-router-dom";
import restaurants from "../data/restaurants";

function Restaurant() {
  const { id } = useParams();

  const restaurant = restaurants.find((item) => item.id === id);

  if (!restaurant) {
    return (
      <div className="container text-center mt-5">
        <h2>Restaurant Not Found</h2>
        <Link to="/reviews" className="btn btn-danger mt-3">
          Back
        </Link>
      </div>
    );
  }

  return (
    <div className="container py-5">
      <div className="card shadow-lg">

        <img
          src={restaurant.image}
          alt={restaurant.name}
          className="card-img-top"
          style={{ height: "400px", objectFit: "cover" }}
        />

        <div className="card-body">

          <h2>{restaurant.name}</h2>

          <h5>{restaurant.location}</h5>

          <h4 className="text-warning">{restaurant.rating}</h4>

          <p>{restaurant.review}</p>

          <Link to="/reviews" className="btn btn-danger">
            Back to Reviews
          </Link>

        </div>
      </div>
    </div>
  );
}

export default Restaurant;