import { useEffect, useState } from "react";
import API from "../api/axios";

const Orders = () => {

  const [orders, setOrders] = useState([]);

  useEffect(() => {

    fetchOrders();

  }, []);

  const fetchOrders = async () => {

    try {

      const response = await API.get("/orders");

      setOrders(response.data);

    } catch (error) {

      console.log(error);
    }
  };

  return (
    <div className="min-h-screen bg-white py-10 px-6">

      <div className="max-w-6xl mx-auto">

        <h1 className="text-5xl font-bold mb-10">
          My Orders
        </h1>

        <div className="space-y-6">

          {orders.map((order) => (

            <div
              key={order.id}
              className="bg-softpink p-6 rounded-3xl"
            >

              <div className="flex justify-between items-center">

                <div>

                  <h2 className="text-2xl font-semibold">
                    Order #{order.id}
                  </h2>

                  <p className="mt-2">
                    Status:
                    <span className="text-gold font-bold ml-2">
                      {order.status}
                    </span>
                  </p>

                </div>

                <div className="text-2xl font-bold">
                  ₹ {order.totalPrice}
                </div>

              </div>

            </div>
          ))}

        </div>

      </div>

    </div>
  );
};

export default Orders;