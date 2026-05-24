import { useEffect, useState } from "react";
import API from "../api/axios";

import ProductCard from "../components/products/ProductCard";
import ProductSkeleton from "../components/common/ProductSkeleton";

import useDebounce from "../hooks/useDebounce";

const Shop = () => {

  // =========================
  // States
  // =========================

  const [products, setProducts] =
    useState([]);

  const [category, setCategory] =
    useState("");

  const [search, setSearch] =
    useState("");

  const [loading, setLoading] =
    useState(true);

  const [currentPage, setCurrentPage] =
    useState(1);

  const [visibleProducts, setVisibleProducts] =
    useState(6);

  // =========================
  // Debounce Search
  // =========================

  const debouncedSearch =
    useDebounce(search, 500);

  // =========================
  // Pagination
  // =========================

  const productsPerPage = 6;

  // =========================
  // Fetch Products
  // =========================

  useEffect(() => {

    fetchProducts();

  }, []);

  const fetchProducts = async () => {

    try {

      const response =
        await API.get("/products");

      setProducts(response.data);

    } catch (error) {

      console.log(error);

    } finally {

      setLoading(false);

    }
  };

  // =========================
  // Filter Products
  // =========================

  const filteredProducts = products.filter(
    (product) =>
      product.name
        .toLowerCase()
        .includes(
          debouncedSearch.toLowerCase()
        ) &&
      (
        category === "" ||
        product.category === category
      )
  );

  // =========================
  // Pagination Logic
  // =========================

  const indexOfLastProduct =
    currentPage * productsPerPage;

  const indexOfFirstProduct =
    indexOfLastProduct - productsPerPage;

  // Load More Logic
  const currentProducts =
    filteredProducts.slice(
      0,
      visibleProducts
    );

  const totalPages = Math.ceil(
    filteredProducts.length /
    productsPerPage
  );

  // =========================
  // Load More
  // =========================

  const loadMoreProducts = () => {

    setVisibleProducts(
      (prev) => prev + 6
    );
  };

  return (

    <div className="min-h-screen bg-softpink dark:bg-gray-900 dark:text-white py-10 px-6">

      <div className="max-w-7xl mx-auto">

        {/* =========================
            Heading
        ========================= */}

        <h1 className="text-5xl font-bold mb-8">
          Shop Collection
        </h1>

        {/* =========================
            Search Input
        ========================= */}

        <input
          type="text"
          placeholder="Search bangles..."
          className="w-full p-4 rounded-2xl mb-6 border"
          onChange={(e) =>
            setSearch(e.target.value)
          }
        />

        {/* =========================
            Category Filter
        ========================= */}

        <select
          className="w-full p-4 rounded-2xl mb-10 border"
          onChange={(e) =>
            setCategory(e.target.value)
          }
        >

          <option value="">
            All Categories
          </option>

          <option value="Gold">
            Gold
          </option>

          <option value="Silver">
            Silver
          </option>

          <option value="Diamond">
            Diamond
          </option>

        </select>

        {/* =========================
            Loading State
        ========================= */}

        {loading ? (

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">

            {[...Array(6)].map((_, index) => (

              <ProductSkeleton
                key={index}
              />

            ))}

          </div>

        ) : (

          <>

            {/* =========================
                Products Grid
            ========================= */}

            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">

              {currentProducts.map(
                (product) => (

                  <ProductCard
                    key={product.id}
                    product={product}
                  />

                )
              )}

            </div>

            {/* =========================
                Pagination
            ========================= */}

            <div className="flex justify-center gap-4 mt-10">

              {[...Array(totalPages)].map(
                (_, index) => (

                  <button
                    key={index}
                    onClick={() =>
                      setCurrentPage(
                        index + 1
                      )
                    }
                    className={`px-5 py-2 rounded-full ${
                      currentPage ===
                      index + 1
                        ? "bg-black text-white"
                        : "bg-white text-black"
                    }`}
                  >

                    {index + 1}

                  </button>

                )
              )}

            </div>

            {/* =========================
                Load More Button
            ========================= */}

            {visibleProducts <
              filteredProducts.length && (

              <div className="text-center mt-10">

                <button
                  onClick={
                    loadMoreProducts
                  }
                  className="bg-black text-white px-8 py-4 rounded-full hover:bg-gold transition"
                >

                  Load More

                </button>

              </div>

            )}

          </>

        )}

      </div>

    </div>
  );
};

export default Shop;