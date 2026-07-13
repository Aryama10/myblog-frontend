import { Link } from "react-router-dom";

function RestaurantCard({ restaurant }) {
  return (
    <div className="col-md-6 col-lg-4 mb-4">
      <div className="card h-100 shadow">

        <img
          src={restaurant.image}
          className="card-img-top"
          alt={restaurant.name}
          style={{ height: "220px", objectFit: "cover" }}
        />

        <div className="card-body">

          <h4>{restaurant.name}</h4>

          <p>{restaurant.location}</p>

          <h5 className="text-warning">
            {restaurant.rating}
          </h5>

          <Link
            to={`/restaurant/${restaurant.id}`}
            className="btn btn-danger w-100"
          >
            View Details
          </Link>

        </div>
      </div>
    </div>
  );
}

export default RestaurantCard;