import { motion } from "framer-motion";
import { useDispatch, useSelector } from "react-redux";
import { add, remove } from "../redux/Slices/CartSlice";

const Product = ({ post }) => {
  const { cart } = useSelector((state) => state);
  const dispatch = useDispatch();

  const isInCart = cart.some((p) => p.id === post.id);

  return (
    <motion.div
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.97 }}
      className="bg-white rounded-2xl shadow-lg hover:shadow-purple-300 transition-all duration-300 overflow-hidden border border-purple-100"
    >
      {/* IMAGE */}
      <div className="relative bg-gradient-to-br from-purple-100 to-pink-100 h-48 flex items-center justify-center">
        <motion.img
          whileHover={{ scale: 1.1 }}
          src={post.thumbnail || post.image}
          alt={post.title}
          className="h-36 object-contain drop-shadow-xl"
        />
      </div>

      {/* CONTENT */}
      <div className="p-4 flex flex-col gap-2">

        {/* TITLE */}
        <h2 className="text-lg font-bold text-slate-800 truncate">
          {post.title}
        </h2>

        {/* DESCRIPTION */}
        <p className="text-sm text-slate-500">
          {post.description.slice(0, 60)}...
        </p>

        {/* PRICE + RATING */}
        <div className="flex justify-between items-center mt-2">
          <p className="text-xl font-extrabold bg-gradient-to-r from-purple-600 to-pink-500 bg-clip-text text-transparent">
            ₹{post.price}
          </p>

          <span className="text-sm bg-emerald-100 text-emerald-600 px-2 py-1 rounded-full font-semibold">
            ⭐ {post.rating}
          </span>
        </div>

        {/* BUTTON */}
        {isInCart ? (
          <button
            onClick={() => dispatch(remove(post.id))}
            className="mt-3 w-full py-2 rounded-xl font-semibold text-red-500 border border-red-400 hover:bg-red-500 hover:text-white transition"   >
            Remove from Cart
          </button>
        ) : (
          <button
            onClick={() => dispatch(add(post))}
            className="mt-3 w-full py-2 rounded-xl font-semibold text-white 
            bg-gradient-to-r from-purple-600 to-pink-500 hover:opacity-90 transition">
            Add to Cart
          </button>
        )}
      </div>
    </motion.div>
  );
};

export default Product;
