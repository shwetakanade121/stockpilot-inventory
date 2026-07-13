import { FaBoxOpen, FaTags, FaShoppingCart, FaTruck } from "react-icons/fa";
import Sidebar from "../../components/layout/Sidebar";
import Navbar from "../../components/layout/Navbar";
import StatsCard from "../../components/common/StatsCard";
import RecentProductsTable from "../../components/common/RecentProductsTable";

function Dashboard() {
  return (
    <div className="flex">
      <Sidebar />

      <div className="flex-1 bg-slate-100 min-h-screen">
        <Navbar />

        <div className="p-6">
          <h2 className="text-3xl font-bold">
            Welcome to StockPilot Dashboard
          </h2>
          <div className="grid grid-cols-1 gap-6 mt-6 md:grid-cols-2 xl:grid-cols-4">
            <StatsCard
  title="Total Products"
  value="245"
  icon={<FaBoxOpen />}
  iconBg="bg-blue-500"
/>

<StatsCard
  title="Categories"
  value="18"
  icon={<FaTags />}
  iconBg="bg-green-500"
/>

<StatsCard
  title="Orders"
  value="132"
  icon={<FaShoppingCart />}
  iconBg="bg-orange-500"
/>

<StatsCard
  title="Suppliers"
  value="24"
  icon={<FaTruck />}
  iconBg="bg-purple-500"
/>
</div>
<RecentProductsTable />
        </div>
      </div>
    </div>
  );
}

export default Dashboard;