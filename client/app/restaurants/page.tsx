"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useSelector, useDispatch } from "react-redux";
import { useRouter } from "next/navigation";
import { RootState } from "@/lib/store";
import { logout } from "@/lib/slices/auth-slice";
import Header from "@/components/header";
import RestaurantCard from "@/components/restaurant-card";
import SearchBar from "@/components/search-bar";
// import { restaurants } from "@/lib/mock-data";
import { toast } from "react-toastify";
import api from "@/lib/axios";

export default function RestaurantsPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [restaurants, setRestaurants] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);

  // console.log("Restaurants: ", restaurants);
  const { user, isAuthenticated } = useSelector(
    (state: RootState) => state.auth
  );
  const dispatch = useDispatch();
  const router = useRouter();

  // useEffect(() => {
  //   if (!isAuthenticated) {
  //     router.push("/login");
  //   }
  // }, [isAuthenticated, router]);

  useEffect(() => {
    if (!isAuthenticated) {
      router.push("/login");
      return;
    }

    let mounted = true;
    const load = async () => {
      try {
        setLoading(true);
        const res = await api.get("/api/restaurants");
        const list = Array.isArray(res.data) ? res.data : [];
        if (mounted) setRestaurants(list);
        // if (mounted) setRestaurants(res.data || []);
      } catch (err: any) {
        toast.error(
          err?.response?.data?.message ||
          err.message ||
          "Failed to load restaurants"
        );
      } finally {
        if (mounted) setLoading(false);
      }
    };

    load();
    return () => {
      mounted = false;
    };
  }, [isAuthenticated, router]);

  if (!isAuthenticated) {
    return null;
  }

  const handleLogout = () => {
    dispatch(logout());
    toast.success("Logged out successfully");
    router.push("/login");
  };

  const search = searchQuery.trim().toLowerCase();
  const filteredRestaurants = restaurants.filter((restaurant) => {
    const name = (restaurant?.name ?? "").toLowerCase();
    const menuNames =
      restaurant?.menu?.map(
        (item: { name?: string }) => item?.name?.toLowerCase() ?? ""
      ) ?? [];

    const matchesSearch =
      !search ||
      name.includes(search) ||
      menuNames.some((menuName: string) => menuName.includes(search));

    const matchesMenuFilter =
      selectedCategory === "all" ||
      menuNames.some(
        (menuName: string) => menuName === selectedCategory.toLowerCase()
      );

    const matchesCountry =
      selectedCategory === "all" ||
      restaurant?.country === selectedCategory;

    return matchesSearch && matchesCountry;
  });

  // console.log("Filtered Restaurants: ", filteredRestaurants);

  // const categories = [
  //   "all",
  //   "fast-food",
  //   "pizza",
  //   "asian",
  //   "mexican",
  //   "dessert",
  // ];
  const categories = [
    "all",
    ...Array.from(
      new Set(
        restaurants
          .map((restaurant) => (restaurant?.country ?? "").trim())
          .filter(Boolean)
      )
    ),
  ];

  return (
    <main className="min-h-screen bg-neutral-50">
      <Header user={user ?? undefined} onLogout={handleLogout} />
      {/* <header className="bg-white border-b border-neutral-200 sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <Link href="/restaurants" className="text-2xl font-bold text-primary">
            FoodHub
          </Link>
          <div className="flex items-center gap-4">
            <div className="text-right">
              <p className="text-sm font-medium text-neutral-900">
                {user?.name}
              </p>
              <p className="text-xs text-neutral-600">
                {user?.role} • {user?.country}
              </p>
            </div>
            <button
              onClick={handleLogout}
              className="px-4 py-2 bg-neutral-200 text-neutral-900 rounded-lg font-medium hover:bg-neutral-300 transition-colors"
            >
              Logout
            </button>
          </div>
        </div>
      </header> */}

      <div className="container mx-auto px-4 py-12">
        {/* Hero Section */}
        <div className="mb-12">
          <h1 className="text-5xl font-bold mb-4 text-neutral-900 text-balance">
            Order delicious food delivered fast
          </h1>
          <p className="text-neutral-600 text-lg mb-8 max-w-2xl">
            Browse thousands of restaurants and get your favorite food delivered
            to your door
          </p>
          <SearchBar value={searchQuery} onChange={setSearchQuery} />
        </div>

        {/* Category Filter */}
        <div className="mb-10">
          <h2 className="text-2xl font-bold mb-6 text-neutral-900">
            Browse by Category
          </h2>
          <div className="flex flex-wrap gap-3">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-6 py-2 rounded-full font-medium transition-all ${selectedCategory === category
                  ? "bg-primary text-white shadow-md"
                  : "bg-neutral-100 text-neutral-900 hover:bg-neutral-200"
                  }`}
              >
                {category.charAt(0).toUpperCase() + category.slice(1)}
              </button>
            ))}
          </div>
        </div>

        {/* Restaurants Grid */}
        <div>
          <h2 className="text-3xl font-bold mb-8 text-neutral-900">
            Popular Restaurants
          </h2>
          {filteredRestaurants.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredRestaurants.map((restaurant) => (
                <Link
                  key={restaurant._id}
                  href={`/restaurant/${restaurant._id}`}
                  className="hover:scale-105 transition-transform duration-200"
                >
                  <RestaurantCard restaurant={restaurant} />
                </Link>
              ))}
            </div>
          ) : (
            <div className="text-center py-12">
              <p className="text-neutral-600 text-lg">
                No restaurants found matching your search
              </p>
            </div>
          )}
        </div>
      </div>
    </main>
  );
}
