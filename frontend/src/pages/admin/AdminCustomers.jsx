import { useEffect, useState } from "react";
import API from "../../api/axios";
import AdminSidebar from "../../components/admin/AdminSidebar";

const AdminCustomers = () => {

  const [customers, setCustomers] =
    useState([]);

  useEffect(() => {

    fetchCustomers();

  }, []);

  const fetchCustomers = async () => {

    try {

      const response =
        await API.get("/admin/users");

      setCustomers(response.data);

    } catch (error) {

      console.log(error);
    }
  };

  return (
    <div className="flex">

      <AdminSidebar />

      <div className="flex-1 p-10 bg-softpink min-h-screen">

        <h1 className="text-5xl font-bold mb-10">
          Customers
        </h1>

        <div className="overflow-x-auto">

          <table className="w-full bg-white rounded-3xl overflow-hidden">

            <thead className="bg-black text-white">

              <tr>

                <th className="p-5">
                  ID
                </th>

                <th className="p-5">
                  Name
                </th>

                <th className="p-5">
                  Email
                </th>

                <th className="p-5">
                  Phone
                </th>

              </tr>

            </thead>

            <tbody>

              {customers.map((customer) => (

                <tr
                  key={customer.id}
                  className="border-b"
                >

                  <td className="p-5">
                    {customer.id}
                  </td>

                  <td className="p-5">
                    {customer.fullName}
                  </td>

                  <td className="p-5">
                    {customer.email}
                  </td>

                  <td className="p-5">
                    {customer.phone}
                  </td>

                </tr>
              ))}

            </tbody>

          </table>

        </div>

      </div>

    </div>
  );
};

export default AdminCustomers;
