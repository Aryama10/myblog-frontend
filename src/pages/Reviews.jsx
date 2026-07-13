import { useEffect, useState } from "react";
import axios from "axios";

export default function Reviews() {
  const [restaurants, setRestaurants] = useState([]);

  useEffect(() => {
    axios
      .get("http://localhost:5000/restaurants")
      .then((res) => setRestaurants(res.data))
      .catch((err) => console.log(err));
  }, []);

  return (
    <div className="container mt-5">
      <h1 className="text-center mb-4">Food Reviews</h1>

      <div className="row">
        {restaurants.map((item) => (
          <div className="col-md-6 mb-4" key={item.id}>
            <div className="card shadow">
              <img
                src={item.image}
                className="card-img-top"
                alt={item.name}
                style={{ height: "250px", objectFit: "cover" }}
              />

              <div className="card-body">
                <h3>{item.name}</h3>

                <p>{item.location}</p>

                <h5>{item.rating}</h5>

                <p>{item.review}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}