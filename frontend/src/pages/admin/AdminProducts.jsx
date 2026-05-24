import { useEffect, useState } from "react";
import API from "../../api/axios";
import AdminSidebar from "../../components/admin/AdminSidebar";
import toast from "react-hot-toast";

const AdminProducts = () => {

  // =========================
  // States
  // =========================

  const [products, setProducts] = useState([]);

  const [editingId, setEditingId] =
    useState(null);

  const [uploading, setUploading] =
    useState(false);

  const [formData, setFormData] = useState({
    name: "",
    description: "",
    price: "",
    stock: "",
    category: "",
    imageUrl: "",
  });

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

    }
  };

  // =========================
  // Upload Image
  // =========================

  const uploadImage = async (file) => {

    const formDataImage = new FormData();

    formDataImage.append("file", file);

    try {

      setUploading(true);

      const response = await API.post(
        "/upload",
        formDataImage,
        {
          headers: {
            "Content-Type":
              "multipart/form-data",
          },
        }
      );

      setFormData((prev) => ({
        ...prev,
        imageUrl: response.data,
      }));

      toast.success("Image Uploaded");

    } catch (error) {

      toast.error("Upload Failed");

    } finally {

      setUploading(false);

    }
  };

  // =========================
  // Handle Input Change
  // =========================

  const handleChange = (e) => {

    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  // =========================
  // Edit Product
  // =========================

  const editProduct = (product) => {

    setEditingId(product.id);

    setFormData({
      name: product.name,
      description: product.description,
      price: product.price,
      stock: product.stock,
      category: product.category,
      imageUrl: product.imageUrl,
    });
  };

  // =========================
  // Add / Update Product
  // =========================

  const addProduct = async (e) => {

    e.preventDefault();

    try {

      if (editingId) {

        await API.put(
          `/products/${editingId}`,
          formData
        );

        toast.success(
          "Product Updated"
        );

        setEditingId(null);

      } else {

        await API.post(
          "/products",
          formData
        );

        toast.success(
          "Product Added"
        );
      }

      fetchProducts();

      setFormData({
        name: "",
        description: "",
        price: "",
        stock: "",
        category: "",
        imageUrl: "",
      });

    } catch (error) {

      toast.error(
        "Operation Failed"
      );
    }
  };

  // =========================
  // Delete Product
  // =========================

  const deleteProduct = async (id) => {

    try {

      await API.delete(
        `/products/${id}`
      );

      toast.success("Deleted");

      fetchProducts();

    } catch (error) {

      console.log(error);

    }
  };

  return (

    <div className="flex">

      {/* Sidebar */}
      <AdminSidebar />

      {/* Main Content */}
      <div className="flex-1 p-10 bg-softpink min-h-screen">

        <h1 className="text-5xl font-bold mb-10">
          Manage Products
        </h1>

        {/* Product Form */}
        <form
          onSubmit={addProduct}
          className="bg-white p-8 rounded-3xl mb-10 grid md:grid-cols-2 gap-5"
        >

          <input
            type="text"
            name="name"
            placeholder="Product Name"
            value={formData.name}
            className="border p-4 rounded-2xl"
            onChange={handleChange}
          />

          <input
            type="text"
            name="price"
            placeholder="Price"
            value={formData.price}
            className="border p-4 rounded-2xl"
            onChange={handleChange}
          />

          <input
            type="text"
            name="stock"
            placeholder="Stock"
            value={formData.stock}
            className="border p-4 rounded-2xl"
            onChange={handleChange}
          />

          <input
            type="text"
            name="category"
            placeholder="Category"
            value={formData.category}
            className="border p-4 rounded-2xl"
            onChange={handleChange}
          />

          <input
            type="text"
            name="imageUrl"
            placeholder="Image URL"
            value={formData.imageUrl}
            className="border p-4 rounded-2xl"
            onChange={handleChange}
          />

          {/* Image Upload */}
          <input
            type="file"
            className="border p-4 rounded-2xl"
            onChange={(e) =>
              uploadImage(
                e.target.files[0]
              )
            }
          />

          {/* Uploading Text */}
          {uploading && (
            <p className="text-blue-500">
              Uploading Image...
            </p>
          )}

          <textarea
            name="description"
            placeholder="Description"
            value={formData.description}
            className="border p-4 rounded-2xl md:col-span-2"
            onChange={handleChange}
          />

          <button className="bg-black text-white py-4 rounded-2xl hover:bg-gold">

            {editingId
              ? "Update Product"
              : "Add Product"}

          </button>

        </form>

        {/* Products Grid */}
        <div className="grid md:grid-cols-3 gap-8">

          {products.map((product) => (

            <div
              key={product.id}
              className="bg-white p-5 rounded-3xl"
            >

              <img
                src={product.imageUrl}
                alt={product.name}
                className="h-60 w-full object-cover rounded-2xl"
              />

              <h2 className="text-2xl font-semibold mt-4">
                {product.name}
              </h2>

              <p className="text-gold text-xl mt-2">
                ₹ {product.price}
              </p>

              {/* Edit Button */}
              <button
                onClick={() =>
                  editProduct(product)
                }
                className="mt-4 mr-2 bg-blue-500 text-white px-4 py-2 rounded-xl"
              >
                Edit
              </button>

              {/* Delete Button */}
              <button
                onClick={() =>
                  deleteProduct(product.id)
                }
                className="mt-4 bg-red-500 text-white px-4 py-2 rounded-xl"
              >
                Delete
              </button>

            </div>

          ))}

        </div>

      </div>

    </div>
  );
};

export default AdminProducts;