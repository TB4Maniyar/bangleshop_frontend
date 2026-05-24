import { useEffect, useState } from "react";
import API from "../../api/axios";
import AdminSidebar from "../../components/admin/AdminSidebar";

const AdminOrders = () => {

  const [orders, setOrders] = useState([]);

  useEffect(() => {

    fetchOrders();

  }, []);

  const fetchOrders = async () => {

    const response = await API.get("/orders");

    setOrders(response.data);
  };

  return (
    <div className="flex">

      <AdminSidebar />

      <div className="flex-1 p-10 bg-white min-h-screen">

        <h1 className="text-5xl font-bold mb-10">
          Manage Orders
        </h1>

        <div className="space-y-6">

          {orders.map((order) => (

            <div
              key={order.id}
              className="bg-softpink p-6 rounded-3xl"
            >

              <div className="flex justify-between">

                <div>

                  <h2 className="text-2xl font-semibold">
                    Order #{order.id}
                  </h2>

                  <p className="mt-2">
                    {order.address}
                  </p>

                </div>

                <div>

                  <p className="text-xl font-bold">
                    ₹ {order.totalPrice}
                  </p>

                  <p className="text-gold font-semibold mt-2">
                    {order.status}
                  </p>

                </div>

              </div>

            </div>
          ))}

        </div>

      </div>

    </div>
  );
};

export default AdminOrders;