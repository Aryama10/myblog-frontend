import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

export default function AddReview() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    location: "",
    image: "",
    rating: "",
    review: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await axios.post("http://localhost:5000/restaurants", formData);

      alert("Restaurant Added Successfully!");

      setFormData({
        name: "",
        location: "",
        image: "",
        rating: "",
        review: "",
      });

      navigate("/reviews");
    } catch (error) {
      console.log(error);
      alert("Something went wrong!");
    }
  };

  return (
    <div className="container mt-5">
      <div className="card shadow p-4">
        <h2 className="text-center mb-4">Add Restaurant Review</h2>

        <form onSubmit={handleSubmit}>
          <div className="mb-3">
            <label className="form-label">Restaurant Name</label>
            <input
              type="text"
              className="form-control"
              name="name"
              value={formData.name}
              onChange={handleChange}
              required
            />
          </div>

          <div className="mb-3">
            <label className="form-label">Location</label>
            <input
              type="text"
              className="form-control"
              name="location"
              value={formData.location}
              onChange={handleChange}
              required
            />
          </div>

          <div className="mb-3">
            <label className="form-label">Image URL</label>
            <input
              type="text"
              className="form-control"
              name="image"
              placeholder="Paste image URL here"
              value={formData.image}
              onChange={handleChange}
              required
            />
          </div>

          <div className="mb-3">
            <label className="form-label">Rating</label>

            <select
              className="form-select"
              name="rating"
              value={formData.rating}
              onChange={handleChange}
              required
            >
              <option value="">Select Rating</option>
              <option>⭐</option>
              <option>⭐⭐</option>
              <option>⭐⭐⭐</option>
              <option>⭐⭐⭐⭐</option>
              <option>⭐⭐⭐⭐⭐</option>
            </select>
          </div>

          <div className="mb-3">
            <label className="form-label">Review</label>

            <textarea
              className="form-control"
              rows="4"
              name="review"
              value={formData.review}
              onChange={handleChange}
              required
            ></textarea>
          </div>

          <button className="btn btn-success w-100">
            Add Review
          </button>
        </form>
      </div>
    </div>
  );
}