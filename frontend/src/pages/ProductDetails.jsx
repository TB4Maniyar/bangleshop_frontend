import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import API from "../api/axios";
import toast from "react-hot-toast";

const ProductDetails = () => {

  const { id } = useParams();

  const [product, setProduct] = useState(null);
  const [reviews, setReviews] = useState([]);
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState("");

  useEffect(() => {

    fetchProduct();
    fetchReviews();

  }, [id]);

  const fetchProduct = async () => {

    try {

      const response = await API.get(`/products/${id}`);

      setProduct(response.data);

    } catch (error) {

      console.log(error);
    }
  };

  const fetchReviews = async () => {

    try {

      const response = await API.get(`/reviews/${id}`);

      setReviews(response.data);

    } catch (error) {

      console.log(error);
    }
  };

  const submitReview = async () => {

    try {

      await API.post(
        `/reviews?productId=${id}&rating=${rating}&comment=${comment}`
      );

      toast.success("Review Added");

      fetchReviews();

      setComment("");
      setRating(5);

    } catch (error) {

      toast.error("Login Required");
    }
  };

  const addToWishlist = async () => {

    try {

      await API.post(
        `/wishlist/add?productId=${product.id}`
      );

      toast.success("Added To Wishlist");

    } catch (error) {

      toast.error("Please Login First");
    }
  };

  const addToCart = async () => {

    try {

      await API.post(
        `/cart/add?productId=${product.id}&quantity=1`
      );

      toast.success("Added To Cart");

    } catch (error) {

      toast.error("Please Login First");
    }
  };

  if (!product) {

    return (
      <div className="text-center py-20 text-3xl">
        Loading...
      </div>
    );
  }

  return (

    <div className="min-h-screen bg-white py-20 px-6">

      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12">

        <img
          src={product.imageUrl}
          alt={product.name}
          className="rounded-3xl shadow-2xl w-full"
        />

        <div>

          <h1 className="text-5xl font-bold">
            {product.name}
          </h1>

          <p className="text-gray-600 mt-6 text-lg">
            {product.description}
          </p>

          <p className="text-4xl text-gold mt-8">
            ₹ {product.price}
          </p>

          <div className="flex gap-4 mt-8">

            <button
              onClick={addToWishlist}
              className="border border-black px-10 py-4 rounded-full hover:bg-black hover:text-white transition"
            >
              Add To Wishlist
            </button>

            <button
              onClick={addToCart}
              className="bg-black text-white px-10 py-4 rounded-full hover:bg-gold transition"
            >
              Add To Cart
            </button>

          </div>

          <div className="mt-16">

            <h2 className="text-3xl font-bold mb-6">
              Customer Reviews
            </h2>

            <div className="space-y-6">

              {reviews.length > 0 ? (

                reviews.map((review) => (

                  <div
                    key={review.id}
                    className="bg-softpink p-5 rounded-2xl"
                  >

                    <div className="flex justify-between">

                      <h3 className="font-semibold">
                        {review.user?.fullName}
                      </h3>

                      <span className="text-gold">
                        ⭐ {review.rating}/5
                      </span>

                    </div>

                    <p className="mt-3 text-gray-700">
                      {review.comment}
                    </p>

                  </div>
                ))

              ) : (

                <p>No Reviews Yet</p>

              )}

            </div>

            <div className="mt-10 bg-white p-6 rounded-3xl shadow-xl">

              <h3 className="text-2xl font-semibold mb-5">
                Add Review
              </h3>

              <select
                className="border p-3 rounded-xl w-full mb-4"
                value={rating}
                onChange={(e) => setRating(Number(e.target.value))}
              >

                <option value="5">5 Star</option>
                <option value="4">4 Star</option>
                <option value="3">3 Star</option>
                <option value="2">2 Star</option>
                <option value="1">1 Star</option>

              </select>

              <textarea
                placeholder="Write your review..."
                className="border p-4 rounded-2xl w-full mb-4"
                onChange={(e) => setComment(e.target.value)}
                value={comment}
              />

              <button
                onClick={submitReview}
                className="bg-black text-white px-8 py-3 rounded-full hover:bg-gold transition"
              >
                Submit Review
              </button>

            </div>

          </div>

        </div>

      </div>

    </div>
  );
};

export default ProductDetails;