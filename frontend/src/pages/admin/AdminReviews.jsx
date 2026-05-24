import { useEffect, useState } from "react";
import API from "../../api/axios";
import AdminSidebar from "../../components/admin/AdminSidebar";
import toast from "react-hot-toast";

const AdminReviews = () => {

  const [reviews, setReviews] =
    useState([]);

  useEffect(() => {

    fetchReviews();

  }, []);

  const fetchReviews = async () => {

    try {

      const response =
        await API.get("/admin/reviews");

      setReviews(response.data);

    } catch (error) {

      console.log(error);
    }
  };

  const deleteReview = async (id) => {

    try {

      await API.delete(
        `/admin/reviews/${id}`
      );

      toast.success("Review Deleted");

      fetchReviews();

    } catch (error) {

      toast.error("Delete Failed");
    }
  };

  return (
    <div className="flex">

      <AdminSidebar />

      <div className="flex-1 p-10 bg-softpink min-h-screen">

        <h1 className="text-5xl font-bold mb-10">
          Manage Reviews
        </h1>

        <div className="space-y-6">

          {reviews.map((review) => (

            <div
              key={review.id}
              className="bg-white p-6 rounded-3xl"
            >

              <div className="flex justify-between">

                <div>

                  <h2 className="text-2xl font-semibold">
                    {review.user.fullName}
                  </h2>

                  <p className="text-gold mt-2">
                    ⭐ {review.rating}/5
                  </p>

                  <p className="mt-4">
                    {review.comment}
                  </p>

                </div>

                <button
                  onClick={() =>
                    deleteReview(review.id)
                  }
                  className="bg-red-500 text-white px-5 py-2 rounded-xl h-fit"
                >
                  Delete
                </button>

              </div>

            </div>
          ))}

        </div>

      </div>

    </div>
  );
};

export default AdminReviews;
