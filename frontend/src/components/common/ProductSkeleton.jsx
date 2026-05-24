import Skeleton from "react-loading-skeleton";
import "react-loading-skeleton/dist/skeleton.css";

const ProductSkeleton = () => {

  return (
    <div className="bg-white dark:bg-gray-800 p-5 rounded-3xl">

      <Skeleton height={250} borderRadius={20} />

      <div className="mt-4">
        <Skeleton height={30} width={200} />
      </div>

      <div className="mt-3">
        <Skeleton height={20} width={100} />
      </div>

      <div className="mt-3">
        <Skeleton height={20} width={80} />
      </div>

      <div className="mt-5">
        <Skeleton height={45} borderRadius={50} />
      </div>

    </div>
  );
};

export default ProductSkeleton;