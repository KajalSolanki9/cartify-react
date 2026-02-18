import { Link } from "react-router-dom";
import { motion } from "framer-motion";

const container = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.15 },
  },
};

const card = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0 },
};

const OrderHistory = () => {
  const orders = JSON.parse(localStorage.getItem("orders")) || [];

  if (orders.length === 0) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        className="min-h-[70vh] flex flex-col items-center justify-center text-center"
      >
        <h2 className="text-3xl font-bold mb-3">
          No Orders Yet 😔
        </h2>
        <p className="text-gray-500 mb-6">
          Looks like you haven’t placed any orders.
        </p>

        <Link to="/">
          <button className="bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded-lg font-semibold shadow">
            Start Shopping
          </button>
        </Link>
      </motion.div>
    );
  }

  return (
    <motion.div
      variants={container}
      initial="hidden"
      animate="visible"
      className="max-w-6xl mx-auto p-6"
    >
      <h1 className="text-4xl font-bold mb-8 text-center">
        My Orders 📦
      </h1>

      <div className="space-y-6">
        {orders
          .slice()
          .reverse()
          .map((order, index) => (
            <motion.div
              key={index}
              variants={card}
              whileHover={{ scale: 1.02 }}
              className="bg-white rounded-xl shadow-md p-6 border"
            >
              {/* HEADER */}
              <div className="flex justify-between items-center mb-4">
                <div>
                  <p className="font-semibold text-lg">
                    Order ID: {order.orderId}
                  </p>
                  <p className="text-sm text-gray-500">
                    {order.date}
                  </p>
                </div>

                <p className="text-xl font-bold text-green-600">
                  ₹{order.total.toFixed(2)}
                </p>
              </div>

              {/* ITEMS */}
              <div className="space-y-2 border-t pt-4">
                {order.items.map((item) => (
                  <div
                    key={item.id}
                    className="flex justify-between text-sm text-gray-700"
                  >
                    <span>
                      {item.title} × {item.quantity}
                    </span>
                    <span>
                      ₹{(item.price * item.quantity).toFixed(2)}
                    </span>
                  </div>
                ))}
              </div>

              {/* SHIPPING */}
              <div className="mt-4 text-sm text-gray-600 border-t pt-4">
                <p>
                  <span className="font-semibold">
                    Shipping Address:
                  </span>{" "}
                  {order.shippingDetails.name},{" "}
                  {order.shippingDetails.address},{" "}
                  {order.shippingDetails.city} -{" "}
                  {order.shippingDetails.pincode}
                </p>
              </div>
            </motion.div>
          ))}
      </div>
    </motion.div>
  );
};

export default OrderHistory;
