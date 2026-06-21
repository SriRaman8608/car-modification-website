import { Link } from "react-router-dom";

function ReviewsPreview() {

  const reviews = [

    {
      id: 1,
      name: "Rick",
      rating: 5,
      image: "/images/user1.jpg",
      comment:
        "Absolutely loved the wrap quality and overall finish. The car looks stunning now.",
    },

    {
      id: 2,
      name: "Morty",
      rating: 5,
      image: "/images/user2.png",
      comment:
        "Interior customization was premium and clean. Very professional service.",
    },

    {
      id: 3,
      name: "Jane",
      rating: 4,
      image: "/images/user3.jpg",
      comment:
        "The tuning and alloy setup completely changed the driving experience.",
    },

  ];

  return (

    <section className="reviews-preview">

      <div className="container">

        {/* heading */}
        <div className="section-heading text-center">

          <h2>
            Client Reviews
          </h2>

          <p>
            Trusted by automotive enthusiasts and car lovers
          </p>

        </div>

        {/* reviews */}
        <div className="row">

          {reviews.map((review) => (

            <div
              key={review.id}
              className="col-lg-4 col-md-6 mb-4"
            >

              <div className="review-preview-card">

                {/* image */}
                <img
                  src={review.image}
                  alt={review.name}
                  className="review-user"
                />

                {/* stars */}
                <div className="review-stars">

                  {"⭐".repeat(review.rating)}

                </div>

                {/* comment */}
                <p>
                  {review.comment}
                </p>

                {/* name */}
                <h5>
                  {review.name}
                </h5>

              </div>

            </div>

          ))}

        </div>

        {/* button */}
        <div className="text-center mt-4">

          <Link
            to="/reviews"
            className="btn btn-warning px-5 py-2"
          >

            View All Reviews

          </Link>

        </div>

      </div>

    </section>
  );
}

export default ReviewsPreview;