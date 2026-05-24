import AdminSidebar from "../../components/admin/AdminSidebar";

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

const AdminDashboard = () => {

  const salesData = [
    {
      month: "Jan",
      sales: 4000,
    },
    {
      month: "Feb",
      sales: 3000,
    },
    {
      month: "Mar",
      sales: 5000,
    },
    {
      month: "Apr",
      sales: 7000,
    },
    {
      month: "May",
      sales: 9000,
    },
  ];

  return (
    <div className="flex">

      {/* Sidebar */}
      <AdminSidebar />

      {/* Main Content */}
      <div className="flex-1 p-10 bg-pink-50 min-h-screen">

        <h1 className="text-5xl font-bold mb-10">
          Admin Dashboard
        </h1>

        {/* Stats Cards */}
        <div className="grid md:grid-cols-3 gap-8">

          <div className="bg-white p-8 rounded-3xl shadow-xl">
            <h2 className="text-2xl font-semibold">
              Total Orders
            </h2>

            <p className="text-5xl font-bold mt-5 text-yellow-600">
              120
            </p>
          </div>

          <div className="bg-white p-8 rounded-3xl shadow-xl">
            <h2 className="text-2xl font-semibold">
              Revenue
            </h2>

            <p className="text-5xl font-bold mt-5 text-yellow-600">
              ₹ 2.5L
            </p>
          </div>

          <div className="bg-white p-8 rounded-3xl shadow-xl">
            <h2 className="text-2xl font-semibold">
              Products
            </h2>

            <p className="text-5xl font-bold mt-5 text-yellow-600">
              40
            </p>
          </div>

        </div>

        {/* Chart */}
        <div className="bg-white mt-10 p-8 rounded-3xl shadow-xl">

          <h2 className="text-3xl font-bold mb-6">
            Monthly Sales
          </h2>

          <div className="h-96">

            <ResponsiveContainer width="100%" height="100%">

              <BarChart data={salesData}>

                <XAxis dataKey="month" />

                <YAxis />

                <Tooltip />

                <Bar
                  dataKey="sales"
                  fill="#D4AF37"
                  radius={[10, 10, 0, 0]}
                />

              </BarChart>

            </ResponsiveContainer>

          </div>

        </div>

      </div>

    </div>
  );
};

export default AdminDashboard;