import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-hot-toast";
import { motion } from "framer-motion";

const ResetPassword = () => {
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const resetHandler = (e) => {
    e.preventDefault();

    if (password.length < 6) {
      toast.error("Password must be at least 6 characters");
      return;
    }

    const user = JSON.parse(localStorage.getItem("user"));
    const email = localStorage.getItem("resetEmail");

    if (!user || user.email !== email) {
      toast.error("Something went wrong");
      return;
    }

    //  Update password
    localStorage.setItem(
      "user",
      JSON.stringify({ ...user, password })
    );

    localStorage.removeItem("resetEmail");

    toast.success("Password updated successfully");
    navigate("/login");
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-r from-indigo-500 to-purple-600">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white p-8 rounded-xl shadow-xl w-full max-w-md"
      >
        <h2 className="text-2xl font-bold text-center mb-6">
          Reset Password
        </h2>

        <form onSubmit={resetHandler} className="space-y-4">
          <input
            type="password"
            placeholder="New Password"
            onChange={(e) => setPassword(e.target.value)}
            className="w-full border p-3 rounded"
          />

          <button className="w-full bg-purple-600 text-white py-3 rounded">
            Update Password
          </button>
        </form>
      </motion.div>
    </div>
  );
};

export default ResetPassword;
