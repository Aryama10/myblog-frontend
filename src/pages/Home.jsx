import { Link } from "react-router-dom";

function Home() {
  return (
    <div>

      <div
        className="text-white text-center d-flex align-items-center justify-content-center"
        style={{
          height: "90vh",
          backgroundImage:
            "url(https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=1600)",
          backgroundSize: "cover",
          backgroundPosition: "center"
        }}
      >
        <div>

          <h1 className="display-3 fw-bold">
            Welcome to Lucknow Food Reviews
          </h1>

          <p className="lead">
            Discover the Best Restaurants, Cafés and Street Food
          </p>

          <Link to="/reviews" className="btn btn-warning btn-lg mt-3">
            Explore Reviews
          </Link>

        </div>
      </div>

    </div>
  );
}

export default Home;