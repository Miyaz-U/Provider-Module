import "./ReviewsList.css";

function ReviewsList({ reviews }) {
  if (!reviews || reviews.length === 0) {
    return <p className="reviews-empty">No reviews yet.</p>;
  }

  return (
    <div className="reviews-list">
      {reviews.map((review) => {
        const initial = review.customerName.charAt(0).toUpperCase();

        return (
          <div key={review.id} className="review-card">
            <div className="review-avatar">{initial}</div>

            <div className="review-body">
              <div className="review-header">
                <span className="review-customer">{review.customerName}</span>
                <span className="review-date">{review.date}</span>
              </div>

              <div className="review-stars">
                {[1, 2, 3, 4, 5].map((n) => (
                  <span key={n} className={n <= review.rating ? "star-filled" : "star-empty"}>
                    {n <= review.rating ? "⭐" : "☆"}
                  </span>
                ))}
              </div>

              <p className="review-comment">{review.comment}</p>
            </div>
          </div>
        );
      })}
    </div>
  );
}

export default ReviewsList;