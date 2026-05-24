import { Link } from "react-router-dom";

const AdminSidebar = () => {

  return (
    <div className="w-72 min-h-screen bg-black text-white p-6">

      <h2 className="text-3xl font-bold text-gold mb-10">
        Admin Panel
      </h2>

      <div className="space-y-5">

        <Link
          to="/admin"
          className="block hover:text-gold"
        >
          Dashboard
        </Link>

        <Link
          to="/admin/products"
          className="block hover:text-gold"
        >
          Products
        </Link>

        <Link
          to="/admin/orders"
          className="block hover:text-gold"
        >
          Orders
        </Link>

        <Link
          to="/admin/customers"
          className="block hover:text-gold"
        >
          Customers
        </Link>

        <Link
          to="/admin/reviews"
          className="block hover:text-gold"
        >
          Reviews
        </Link>


      </div>

    </div>
  );
};

export default AdminSidebar;