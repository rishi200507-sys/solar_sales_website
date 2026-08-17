import { useState } from "react";
import "./review.css";

function Review() {
  const [rating, setRating] = useState(0);

  const reviews = [
    {
      name: "Rahul Kumar",
      service: "Residential Solar Installation",
      rating: 5,
      review:
        "SolarSales ki service bahut achhi rahi. Installation team professional thi aur poora process simple aur clear tha.",
    },
    {
      name: "Priya Sharma",
      service: "Solar Panel Installation",
      rating: 5,
      review:
        "Team ne hume solar system select karne mein achhi guidance di. Installation bhi time par complete hua.",
    },
    {
      name: "Amit Verma",
      service: "Commercial Solar Solution",
      rating: 4,
      review:
        "Commercial solar solution ke liye SolarSales se achha support mila. Team responsive aur helpful hai.",
    },
    {
      name: "Neha Singh",
      service: "Solar Maintenance",
      rating: 5,
      review:
        "Maintenance service ka experience bahut achha raha. Team ne problem ko quickly understand karke solution diya.",
    },
  ];

  const handleSubmit = (e) => {
    e.preventDefault();

    if (rating === 0) {
      alert("Please select a rating.");
      return;
    }

    alert("Thank you for your valuable feedback!");

    e.target.reset();
    setRating(0);
  };

  return (
    <section className="review-section" id="reviews">
      {/* ================= HEADER ================= */}

      <div className="review-header">
        <span className="section-tag">CUSTOMER REVIEWS</span>

        <h2>What Our Customers Say</h2>

        <p>
          We value our customers' experience. Read their feedback and learn why
          customers choose SolarSales for their solar energy needs.
        </p>
      </div>

      {/* ================= RATING SUMMARY ================= */}

      <div className="rating-summary">
        <div className="rating-number">
          <strong>4.9</strong>

          <div className="rating-stars">★★★★★</div>

          <span>Based on customer reviews</span>
        </div>

        <div className="rating-info">
          <div>
            <span>5 Stars</span>
            <div className="rating-bar">
              <div className="rating-fill rating-5"></div>
            </div>
            <strong>90%</strong>
          </div>

          <div>
            <span>4 Stars</span>
            <div className="rating-bar">
              <div className="rating-fill rating-4"></div>
            </div>
            <strong>8%</strong>
          </div>

          <div>
            <span>3 Stars</span>
            <div className="rating-bar">
              <div className="rating-fill rating-3"></div>
            </div>
            <strong>2%</strong>
          </div>
        </div>
      </div>

      {/* ================= CUSTOMER REVIEWS ================= */}

      <div className="reviews-grid">
        {reviews.map((item, index) => (
          <div className="review-card" key={index}>
            <div className="review-top">
              <div className="customer-avatar">{item.name.charAt(0)}</div>

              <div>
                <h3>{item.name}</h3>
                <span>{item.service}</span>
              </div>
            </div>

            <div className="customer-rating">
              {"★".repeat(item.rating)}
              <span>{"☆".repeat(5 - item.rating)}</span>
            </div>

            <p>"{item.review}"</p>

            <div className="verified-review">✓ Happy Customer</div>
          </div>
        ))}
      </div>

      {/* ================= FEEDBACK FORM ================= */}

      <div className="feedback-section">
        <div className="feedback-content">
          <span className="section-tag">YOUR FEEDBACK</span>

          <h2>Share Your Experience</h2>

          <p>
            Your feedback helps us improve our services and provide a better
            experience to every customer.
          </p>
        </div>

        <form className="feedback-form" onSubmit={handleSubmit}>
          <div className="form-row">
            <div className="form-group">
              <label>Your Name</label>

              <input type="text" placeholder="Enter your name" required />
            </div>

            <div className="form-group">
              <label>Email Address</label>

              <input type="email" placeholder="Enter your email" required />
            </div>
          </div>

          <div className="form-group">
            <label>Service Used</label>

            <select required>
              <option value="">Select a service</option>
              <option value="solar-installation">Solar Installation</option>
              <option value="residential-solar">Residential Solar</option>
              <option value="commercial-solar">Commercial Solar</option>
              <option value="maintenance">Solar Maintenance</option>
              <option value="consultation">Solar Consultation</option>
            </select>
          </div>

          <div className="form-group">
            <label>Your Rating</label>

            <div className="rating-input">
              {[1, 2, 3, 4, 5].map((star) => (
                <button
                  type="button"
                  key={star}
                  className={star <= rating ? "selected" : ""}
                  onClick={() => setRating(star)}
                  aria-label={`${star} star rating`}
                >
                  ★
                </button>
              ))}
            </div>
          </div>

          <div className="form-group">
            <label>Your Feedback</label>

            <textarea
              rows="5"
              placeholder="Tell us about your experience..."
              required
            ></textarea>
          </div>

          <button type="submit" className="feedback-submit">
            Submit Feedback →
          </button>
        </form>
      </div>
    </section>
  );
}

export default Review;
