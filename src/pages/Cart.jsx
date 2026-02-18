import { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import CartItem from "../components/CartItem";
import { Link, useNavigate} from "react-router-dom";

const Cart = () => {
  const { cart } = useSelector((state) => state);
  const [totalAmount, setTotalAmount] = useState(0);
 const navigate = useNavigate()

  useEffect(() => {
    setTotalAmount(
      cart.reduce(
        (acc, curr) => acc + curr.price * curr.quantity,
        0
      )
    );
  }, [cart]);

  if (cart.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center h-[70vh] gap-4">
        <h1 className="text-2xl font-semibold">Your Cart is Empty</h1>
        <Link to="/">
          <button className="bg-green-600 text-white px-6 py-2 rounded">
            Shop Now
          </button>
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto p-6 flex gap-10">

      {/* LEFT SIDE - CART ITEMS */}
      <div className="w-[65%]">
        {cart.map((item) => (
          <CartItem key={item.id} item={item} />
        ))}
      </div>

      {/* RIGHT SIDE - STICKY SUMMARY */}
      <div className="w-[35%]">

        <div className="sticky top-24 bg-gray-100 p-6 rounded-lg shadow-md">

          <h2 className="text-xl font-semibold text-green-700">
            YOUR CART SUMMARY
          </h2>

          <div className="mt-4 space-y-2 text-gray-700">
            <p>
              Total Items:{" "}
              <span className="font-semibold">{cart.length}</span>
            </p>

            <p className="text-lg font-bold">
              Total Amount:{" "}
              <span className="text-green-600">
                ${totalAmount.toFixed(2)}
              </span>
            </p>
          </div>

         <Link to="/checkout">
    <button
      onClick={() => navigate("/checkout")}
      className="bg-green-600 text-white px-6 py-3 rounded"
    >
      Proceed to Checkout
    </button>
</Link>


        </div>
      </div>
    </div>
  );
};

export default Cart;
