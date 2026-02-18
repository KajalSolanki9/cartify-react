import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { toast } from "react-hot-toast";

const Payment = () => {
  const navigate = useNavigate();
  const [method, setMethod] = useState("upi");
  const [loading, setLoading] = useState(false);

 const payHandler = () => {
  setLoading(true);

  setTimeout(() => {
    setLoading(false);

    const isSuccess = Math.random() > 0.5; // 50% chance

    if (isSuccess) {
      toast.success("Payment Successful 🎉");
      navigate("/order-success");
    } else {
      toast.error("Payment Failed ❌");
      navigate("/payment-failed");
    }
  }, 2000);
};


  return (
    <div className="min-h-screen flex justify-center items-center bg-gray-100">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white p-8 rounded-xl shadow-xl w-full max-w-md"
      >
        <h2 className="text-2xl font-bold mb-6 text-center">
          Payment Method
        </h2>

        {/* PAYMENT OPTIONS */}
        <div className="space-y-4">
          <label className="flex items-center gap-3 border p-3 rounded cursor-pointer">
            <input
              type="radio"
              checked={method === "upi"}
              onChange={() => setMethod("upi")}
            />
            UPI (Google Pay / PhonePe)
          </label>

          <label className="flex items-center gap-3 border p-3 rounded cursor-pointer">
            <input
              type="radio"
              checked={method === "card"}
              onChange={() => setMethod("card")}
            />
            Debit / Credit Card
          </label>

          <label className="flex items-center gap-3 border p-3 rounded cursor-pointer">
            <input
              type="radio"
              checked={method === "cod"}
              onChange={() => setMethod("cod")}
            />
            Cash on Delivery
          </label>
        </div>

        {/* PAY BUTTON */}
        <button
          onClick={payHandler}
          disabled={loading}
          className="w-full mt-6 bg-green-600 hover:bg-green-700 text-white py-3 rounded font-semibold"
        >
          {loading ? "Processing Payment..." : "Pay Now"}
        </button>

        {/* FAKE LOADING */}
        {loading && (
          <motion.p
            animate={{ opacity: [0.4, 1, 0.4] }}
            transition={{ repeat: Infinity, duration: 1 }}
            className="text-center mt-4 text-gray-500"
          >
            Please wait, do not refresh...
          </motion.p>
        )}
      </motion.div>
    </div>
  );
};

export default Payment;
