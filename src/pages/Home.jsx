import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import Spinner from "../components/Spinner";
import Product from "../components/Product";

const Home = () => {
  const API_URL = "https://dummyjson.com/products?limit=100";

  const [loading, setLoading] = useState(false);
  const [allProducts, setAllProducts] = useState([]);
  const [filteredProducts, setFilteredProducts] = useState([]);

  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("all");
  const [categories, setCategories] = useState([]);

  // 🔹 Fetch products
  useEffect(() => {
    const fetchProducts = async () => {
      setLoading(true);
      const res = await fetch(API_URL);
      const data = await res.json();

      setAllProducts(data.products);
      setFilteredProducts(data.products);
      setLoading(false);
    };

    fetchProducts();
  }, []);

  //  Fetch categories
  useEffect(() => {
    fetch("https://dummyjson.com/products/categories")
      .then((res) => res.json())
      .then((data) => setCategories(data));
  }, []);

  //  Search + Category filter
  useEffect(() => {
    let filtered = allProducts;

    if (category !== "all") {
      filtered = filtered.filter((item) => item.category === category);
    }

    if (search.trim() !== "") {
      filtered = filtered.filter((item) =>
        item.title.toLowerCase().includes(search.toLowerCase())
      );
    }

    setFilteredProducts(filtered);
  }, [search, category, allProducts]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-900 via-indigo-900 to-black text-white">
      <div className="max-w-7xl mx-auto px-6 py-14">

        {/* ANIMATED HEADER */}
        <motion.h1
          initial={{ opacity: 0, y: -40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-5xl font-extrabold text-center mb-12 
          bg-gradient-to-r from-pink-400 via-purple-400 to-indigo-400 
          bg-clip-text text-transparent"
        >
          Shop Smart 🛒
        </motion.h1>

        {/* 🔍 SEARCH + CATEGORY */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="flex flex-col md:flex-row gap-4 mb-12"
        >
          {/* Search */}
          <input
            type="text"
            placeholder="Search amazing products..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="flex-1 p-4 rounded-xl bg-white/10 backdrop-blur-md 
            border border-white/20 outline-none 
            focus:ring-2 focus:ring-pink-500 transition-all"
          />

          {/* Category */}
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="p-4 rounded-xl bg-white/10 backdrop-blur-md 
            border border-white/20 focus:ring-2 focus:ring-indigo-500"
          >
            <option value="all" className="text-slate-800">All Categories</option>
            {categories.map((cat) => (
              <option key={cat.slug} value={cat.slug} className="text-slate-800 ">
                {cat.name}
              </option>
            ))}
          </select>
        </motion.div>

        {/* 🛍 PRODUCTS */}
        {loading ? (
          <Spinner />
        ) : filteredProducts.length > 0 ? (
          <motion.div
            layout
            initial="hidden"
            animate="show"
            variants={{
              hidden: { opacity: 0 },
              show: {
                opacity: 1,
                transition: {
                  staggerChildren: 0.08,
                },
              },
            }}
            className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8"
          >
            {filteredProducts.map((product) => (
              <motion.div
                key={product.id}
                variants={{
                  hidden: { opacity: 0, y: 40 },
                  show: { opacity: 1, y: 0 },
                }}
                whileHover={{
                  scale: 1.06,
                  boxShadow: "0px 0px 30px rgba(168,85,247,0.6)",
                }}
                transition={{ type: "spring", stiffness: 200 }}
                className="rounded-2xl bg-white/10 backdrop-blur-lg border border-white/20"
              >
                <Product post={product} />
              </motion.div>
            ))}
          </motion.div>
        ) : (
          <p className="text-center text-gray-300 text-lg">
            No products found 😔
          </p>
        )}
      </div>
    </div>
  );
};

export default Home;
