import { Link } from "react-router-dom";
import { BsCheckCircleFill } from "react-icons/bs";

const OrderSuccess = () => {
  return (
    <div className="flex items-center justify-center h-[80vh]">

      <div className="text-center p-8 rounded-lg shadow-lg max-w-md">

        <BsCheckCircleFill className="text-green-600 text-6xl mx-auto mb-4" />

        <h1 className="text-2xl font-semibold mb-2">
          Order Placed Successfully 🎉
        </h1>

        <p className="text-gray-600 mb-6">
          Thank you for shopping with us.  
          Your order has been confirmed and will be delivered soon.
        </p>

        <Link to="/">
          <button className="bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded font-semibold">
            Continue Shopping
          </button>
        </Link>

      </div>

    </div>
  );
};

export default OrderSuccess;
