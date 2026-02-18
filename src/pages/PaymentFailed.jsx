import { Link } from "react-router-dom";
import { MdError } from "react-icons/md";
import { motion } from "framer-motion";

const PaymentFailed = () => {
  return (
    <div className="min-h-screen flex justify-center items-center bg-gray-100">
      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        className="bg-white p-8 rounded-xl shadow-lg text-center max-w-md"
      >
        <MdError className="text-red-600 text-6xl mx-auto mb-4" />

        <h2 className="text-2xl font-bold mb-2">
          Payment Failed 
        </h2>

        <p className="text-gray-600 mb-6">
          Something went wrong during payment.  
          Please try again.
        </p>

        <div className="flex gap-4 justify-center">
          <Link to="/payment">
            <button className="bg-green-600 text-white px-6 py-2 rounded">
              Retry Payment
            </button>
          </Link>

          <Link to="/cart">
            <button className="border px-6 py-2 rounded">
              Go to Cart
            </button>
          </Link>
        </div>
      </motion.div>
    </div>
  );
};

export default PaymentFailed;
