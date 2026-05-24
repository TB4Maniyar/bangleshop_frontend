import { useEffect, useState } from "react";
import API from "../api/axios";
import toast from "react-hot-toast";

const Wishlist = () => {

  const [items, setItems] = useState([]);

  useEffect(() => {

    fetchWishlist();

  }, []);

  const fetchWishlist = async () => {

    try {

      const response = await API.get("/wishlist");

      setItems(response.data);

    } catch (error) {

      console.log(error);
    }
  };

  const removeItem = async (id) => {

    try {

      await API.delete(`/wishlist/${id}`);

      toast.success("Removed");

      fetchWishlist();

    } catch (error) {

      console.log(error);
    }
  };

  return (
    <div className="min-h-screen bg-softpink py-10 px-6">

      <div className="max-w-6xl mx-auto">

        <h1 className="text-5xl font-bold mb-10">
          Wishlist
        </h1>

        <div className="grid md:grid-cols-3 gap-8">

          {items.map((item) => (

            <div
              key={item.id}
              className="bg-white p-5 rounded-3xl"
            >

              <img
                src={item.product.imageUrl}
                alt={item.product.name}
                className="h-64 w-full object-cover rounded-2xl"
              />

              <h2 className="text-2xl font-semibold mt-4">
                {item.product.name}
              </h2>

              <p className="text-gold text-xl mt-2">
                ₹ {item.product.price}
              </p>

              <button
                onClick={() => removeItem(item.id)}
                className="mt-4 bg-red-500 text-white px-4 py-2 rounded-xl"
              >
                Remove
              </button>

            </div>
          ))}

        </div>

      </div>

    </div>
  );
};

export default Wishlist;