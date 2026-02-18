import { useSelector, useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import { clearCart } from "../redux/Slices/CartSlice";
import { useState } from "react";
import { motion } from "framer-motion";
import { toast } from "react-hot-toast";

/* 🔹 Animation configs */
const pageAnimation = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: "easeOut" },
  },
};

const staggerContainer = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.15 },
  },
};

const fieldAnimation = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 },
};

const Checkout = () => {
  const { cart } = useSelector((state) => state);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    address: "",
    city: "",
    pincode: "",
  });

  const totalAmount = cart.reduce(
    (acc, curr) => acc + curr.price * curr.quantity,
    0
  );

  const changeHandler = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const placeOrderHandler = () => {
    const { name, email, phone, address, city, pincode } = formData;

    if (!name || !email || !phone || !address || !city || !pincode) {
      toast.error("Please fill all shipping details");
      return;
    }

    if (cart.length === 0) {
      toast.error("Cart is empty");
      return;
    }

    const previousOrders =
      JSON.parse(localStorage.getItem("orders")) || [];

    const newOrder = {
      orderId: "ORD" + Date.now(),
      date: new Date().toLocaleString(),
      items: cart,
      total: totalAmount,
      shippingDetails: formData,
    };

    localStorage.setItem(
      "orders",
      JSON.stringify([...previousOrders, newOrder])
    );

    dispatch(clearCart());
    toast.success("Order placed successfully 🎉");
    navigate("/payment");
  };

  return (
    <motion.div
      variants={pageAnimation}
      initial="hidden"
      animate="visible"
      className="max-w-6xl mx-auto p-6 grid grid-cols-1 md:grid-cols-2 gap-10"
    >
      {/* LEFT - SHIPPING FORM */}
      <motion.div
        variants={staggerContainer}
        initial="hidden"
        animate="visible"
      >
        <h2 className="text-3xl font-bold mb-6">
          Shipping Information 🚚 
        </h2>

        <div className="space-y-4">
          {["name", "email", "phone", "address"].map((field) => (
            <motion.input
              key={field}
              variants={fieldAnimation}
              name={field}
              placeholder={field.charAt(0).toUpperCase() + field.slice(1)}
              onChange={changeHandler}
              className="w-full border rounded-lg px-4 py-3 focus:ring-2 focus:ring-green-500 outline-none"
            />
          ))}

          <div className="grid grid-cols-2 gap-4">
            <motion.input
              variants={fieldAnimation}
              name="city"
              placeholder="City"
              onChange={changeHandler}
              className="border rounded-lg px-4 py-3 focus:ring-2 focus:ring-green-500 outline-none"
            />
            <motion.input
              variants={fieldAnimation}
              name="pincode"
              placeholder="Pincode"
              onChange={changeHandler}
              className="border rounded-lg px-4 py-3 focus:ring-2 focus:ring-green-500 outline-none"
            />
          </div>
        </div>
      </motion.div>

      {/* RIGHT - ORDER SUMMARY */}
      <motion.div
        initial={{ opacity: 0, x: 40 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.6 }}
        className="bg-gray-100 p-6 rounded-xl shadow-lg h-fit sticky top-20"
      >
        <h2 className="text-2xl font-bold mb-4">
          Order Summary 🧾
        </h2>

        <div className="space-y-2 max-h-[250px] overflow-y-auto">
          {cart.map((item) => (
            <div
              key={item.id}
              className="flex justify-between text-sm"
            >
              <span>
                {item.title} × {item.quantity}
              </span>
              <span className="font-medium">
                ₹{(item.price * item.quantity).toFixed(2)}
              </span>
            </div>
          ))}
        </div>

        <hr className="my-4" />

        <div className="flex justify-between text-lg font-bold">
          <span>Total</span>
          <span className="text-green-600">
            ₹{totalAmount.toFixed(2)}
          </span>
        </div>

        <motion.button
          whileHover={{ scale: 1.04 }}
          whileTap={{ scale: 0.96 }}
          onClick={placeOrderHandler}
          className="w-full mt-6 bg-green-600 hover:bg-green-700 text-white py-3 rounded-lg font-semibold shadow-md"
        >
          Place Order
        </motion.button>
      </motion.div>
    </motion.div>
  );
};

export default Checkout;
