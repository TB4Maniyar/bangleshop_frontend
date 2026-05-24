import { Link } from "react-router-dom";

const ProductCard = ({ product }) => {

  return (
    <div className="bg-white dark:bg-gray-800 rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl transition">

      <img
        loading="lazy"
        src={product.imageUrl || product.image}
        alt={product.name}
        className="h-72 w-full object-cover"
      />

      <div className="p-5">

        <h3 className="text-2xl font-semibold">
          {product.name}
        </h3>

        <p className="text-gray-500 mt-2">
          {product.category}
        </p>

        <p className="text-gold text-xl mt-2">
          ₹ {product.price}
        </p>

        <Link to={`/product/${product.id}`}>

          <button className="mt-4 w-full bg-black text-white py-3 rounded-full hover:bg-gold transition">

            View Details

          </button>

        </Link>

      </div>

    </div>
  );
};

export default ProductCard;