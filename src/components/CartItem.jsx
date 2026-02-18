import { useDispatch } from "react-redux";
import { add, remove, deleteItem } from "../redux/Slices/CartSlice";
import { MdDelete } from "react-icons/md";

const CartItem = ({ item }) => {
   const imageName = item?.thumbnail
    ? item.thumbnail.split("/").pop()
    : "placeholder.png";

  const dispatch = useDispatch();

  return (
    <div className="flex gap-6 p-6 border-b max-w-3xl">

      {/* IMAGE */}
      <div className="w-[120px] h-[120px]">
       <img
  src={item.thumbnail}
  alt={item.title}
  className="w-full h-full object-contain"
/>
      </div>

      {/* DETAILS */}
      <div className="flex flex-col gap-3 w-full">

        <h1 className="text-lg font-semibold">
          {item.title}
        </h1>

        <p className="text-sm text-gray-500">
          {item.description}...
        </p>

        {/* CONTROLS */}
        <div className="flex justify-between items-center">

          {/* QUANTITY */}
          <div className="flex items-center gap-4 border px-4 py-1 rounded-full">
            <button
              onClick={() => dispatch(remove(item.id))}
              className="text-lg font-bold"
            >
              −
            </button>

            <span className="font-semibold">
              {item.quantity}
            </span>

            <button
              onClick={() => dispatch(add(item))}
              className="text-lg font-bold"
            >
              +
            </button>
          </div>

          {/* PRICE + DELETE */}
          <div className="flex items-center gap-4">
            <p className="text-green-600 font-bold">
              ${(item.price * item.quantity).toFixed(2)}
            </p>

            <button
              onClick={() => dispatch(deleteItem(item.id))}
              className="p-2 bg-red-100 rounded-full"
            >
              <MdDelete className="text-red-600 text-xl" />
            </button>
          </div>

        </div>
      </div>
    </div>
  );
};

export default CartItem;
