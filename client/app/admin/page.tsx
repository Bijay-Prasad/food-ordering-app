"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  LogOut,
  Users,
  ShoppingBag,
  TrendingUp,
  Settings,
  CheckCircle,
  Truck,
  Clock,
  Ban,
} from "lucide-react";
import AdminHeader from "@/components/admin-header";
import AdminSidebar from "@/components/admin-sidebar";
import OrdersList from "@/components/admin/orders-list";
import RestaurantsList from "@/components/admin/restaurants-list";
import Analytics from "@/components/admin/analytics";
import { toast } from "react-toastify";
import api from "@/lib/axios";
import { useDispatch } from "react-redux";
import { logout } from "@/lib/slices/auth-slice";
import { useRouter } from "next/navigation";

type OrderItem = {
  menuItem: {
    _id?: string;
    name?: string;
    price?: number;
    image?: string;
    restaurant?: { _id?: string; name?: string };
  };
  quantity: number;
};

type Order = {
  _id: string;
  user?: {
    _id?: string;
    name?: string;
    email?: string;
    role?: string;
    country?: string;
  };
  items: OrderItem[];
  status: string;
  paymentMethod: string;
  country?: string;
  createdAt: string;
};

type Tab = "dashboard" | "orders" | "restaurants" | "analytics" | "settings";

export default function AdminPage() {
  const dispatch = useDispatch();
  const router = useRouter();
  const [activeTab, setActiveTab] = useState<Tab>("dashboard");
  const [sidebarOpen, setSidebarOpen] = useState(true);

  const [recentorders, setRecentOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(false);

  const loadRecentOrders = async () => {
    setLoading(true);
    try {
      const res = await api.get("/api/orders");
      setRecentOrders(res.data || []);
    } catch (err: any) {
      toast.error(
        err?.response?.data?.message ||
          err.message ||
          "Failed to load recent orders"
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadRecentOrders();
  }, []);

  const handleLogout = () => {
    dispatch(logout());
    toast.success("Logged out successfully");
    router.push("/login");
  };

  // Mock admin data
  const stats = [
    { label: "Total Orders", value: "2,543", icon: ShoppingBag, trend: "+12%" },
    { label: "Active Users", value: "8,234", icon: Users, trend: "+8%" },
    { label: "Revenue", value: "$45,231", icon: TrendingUp, trend: "+23%" },
  ];

  // const recentOrders = [
  //   {
  //     id: "1001",
  //     customer: "John Doe",
  //     restaurant: "Burger Palace",
  //     amount: "$45.99",
  //     status: "delivered",
  //     time: "2 hours ago",
  //   },
  //   {
  //     id: "1002",
  //     customer: "Jane Smith",
  //     restaurant: "Pizza Heaven",
  //     amount: "$52.50",
  //     status: "in-progress",
  //     time: "15 mins ago",
  //   },
  //   {
  //     id: "1003",
  //     customer: "Mike Johnson",
  //     restaurant: "Dragon Wok",
  //     amount: "$38.99",
  //     status: "pending",
  //     time: "Just now",
  //   },
  //   {
  //     id: "1004",
  //     customer: "Sarah Williams",
  //     restaurant: "Taco Fiesta",
  //     amount: "$31.45",
  //     status: "delivered",
  //     time: "4 hours ago",
  //   },
  //   {
  //     id: "1005",
  //     customer: "Tom Brown",
  //     restaurant: "Sushi Master",
  //     amount: "$67.99",
  //     status: "in-progress",
  //     time: "25 mins ago",
  //   },
  // ];

  const renderContent = () => {
    switch (activeTab) {
      case "orders":
        return <OrdersList />;
      case "restaurants":
        return <RestaurantsList />;
      case "analytics":
        return <Analytics />;
      case "settings":
        return <SettingsPage />;
      default:
        const recentFive = [...recentorders]
          .sort(
            (a, b) =>
              new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
          )
          .slice(0, 5);
        return (
          <div>
            {/* Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
              {stats.map((stat, index) => {
                const Icon = stat.icon;
                return (
                  <div key={index} className="card p-6">
                    <div className="flex items-start justify-between">
                      <div>
                        <p className="text-neutral-600 text-sm font-medium">
                          {stat.label}
                        </p>
                        <p className="text-3xl font-bold mt-2">{stat.value}</p>
                      </div>
                      <div className="bg-orange-50 p-3 rounded-lg">
                        <Icon size={24} className="text-orange-500" />
                      </div>
                    </div>
                    <p className="text-orange-500 text-sm font-semibold mt-4">
                      {stat.trend} from last month
                    </p>
                  </div>
                );
              })}
            </div>

            {/* Recent Orders */}
            <div className="card p-6">
              <h2 className="text-2xl font-bold mb-6">Recent Orders</h2>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="border-b border-neutral-200">
                    <tr>
                      <th className="text-left py-3 px-4 font-semibold">
                        Order ID
                      </th>
                      <th className="text-left py-3 px-4 font-semibold">
                        Customer
                      </th>
                      <th className="text-left py-3 px-4 font-semibold">
                        Restaurant
                      </th>
                      <th className="text-left py-3 px-4 font-semibold">
                        Amount
                      </th>
                      <th className="text-left py-3 px-4 font-semibold">
                        Status
                      </th>
                      <th className="text-left py-3 px-4 font-semibold">
                        Time
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {recentFive.map((order) => {
                      const restaurantName =
                        order.items?.[0]?.menuItem?.restaurant?.name || "—";
                      const total = order.items.reduce(
                        (s, it) => s + (it.menuItem?.price || 0) * it.quantity,
                        0
                      );

                      if (loading)
                        return (
                          <div className="p-6">
                            Loading recent recent orders...
                          </div>
                        );
                      if (recentFive.length === 0)
                        return (
                          <div className="p-6">No recent orders found.</div>
                        );

                      return (
                        <tr
                          key={order._id}
                          className="border-b border-neutral-200 hover:bg-neutral-100"
                        >
                          <td className="py-3 px-4 font-semibold text-orange-500">
                            #{order._id}
                          </td>
                          <td className="py-3 px-4">{order.user?.name}</td>
                          <td className="py-3 px-4">{restaurantName}</td>
                          <td className="py-3 px-4 font-semibold">
                            {order.country == "India" ? "₹" : "$"}
                            {total}
                          </td>
                          <td className="py-3 px-4">
                            <span
                              className={`px-3 py-1 rounded-full text-sm font-medium flex items-center gap-2 w-fit ${
                                order.status === "delivered"
                                  ? "bg-green-100 text-green-800"
                                  : order.status === "in-progress"
                                  ? "bg-blue-100 text-blue-800"
                                  : order.status === "cancelled"
                                  ? "bg-red-100 text-red-800"
                                  : "bg-yellow-100 text-yellow-800"
                              }`}
                            >
                              {order.status === "delivered" && (
                                <CheckCircle size={16} />
                              )}
                              {order.status === "in-progress" && (
                                <Truck size={16} />
                              )}
                              {order.status === "pending" && (
                                <Clock size={16} />
                              )}
                              {order.status === "cancelled" && (
                                <Ban size={16} />
                              )}
                              {order.status.charAt(0).toUpperCase() +
                                order.status.slice(1)}
                            </span>
                          </td>
                          <td className="py-3 px-4 text-neutral-600">
                            {new Date(order.createdAt).toLocaleString()}
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        );
    }
  };

  return (
    <div className="min-h-screen bg-neutral-100">
      <AdminHeader onLogout={handleLogout} />

      <div className="flex">
        <AdminSidebar
          activeTab={activeTab}
          setActiveTab={setActiveTab}
          sidebarOpen={sidebarOpen}
        />

        <main
          className={`flex-1 transition-all duration-300 ${
            sidebarOpen ? "ml-64" : "ml-0"
          }`}
        >
          <div className="p-8 pt-24">{renderContent()}</div>
        </main>
      </div>
    </div>
  );
}

function SettingsPage() {
  const [settings, setSettings] = useState({
    storeName: "FoodHub Admin",
    email: "admin@foodhub.com",
    phone: "+1 (555) 123-4567",
    address: "123 Business Street, NY 10001",
  });

  const handleSettingChange = (key: string, value: string) => {
    setSettings((prev) => ({ ...prev, [key]: value }));
  };

  return (
    <div>
      <h1 className="text-3xl font-bold mb-8">Settings</h1>

      <div className="card p-6 max-w-2xl">
        <div className="space-y-6">
          <div>
            <label className="block text-sm font-medium mb-2">Store Name</label>
            <input
              type="text"
              value={settings.storeName}
              onChange={(e) => handleSettingChange("storeName", e.target.value)}
              className="w-full px-4 py-2 border border-neutral-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-color-primary"
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">Email</label>
            <input
              type="email"
              value={settings.email}
              onChange={(e) => handleSettingChange("email", e.target.value)}
              className="w-full px-4 py-2 border border-neutral-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-color-primary"
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">Phone</label>
            <input
              type="tel"
              value={settings.phone}
              onChange={(e) => handleSettingChange("phone", e.target.value)}
              className="w-full px-4 py-2 border border-neutral-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-color-primary"
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">Address</label>
            <input
              type="text"
              value={settings.address}
              onChange={(e) => handleSettingChange("address", e.target.value)}
              className="w-full px-4 py-2 border border-neutral-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-color-primary"
            />
          </div>

          <button className="btn-primary">Save Settings</button>
        </div>
      </div>
    </div>
  );
}
