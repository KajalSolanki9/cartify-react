import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-hot-toast";
import { motion } from "framer-motion";

const ForgotPassword = () => {
  const [email, setEmail] = useState("");
  const navigate = useNavigate();

  const submitHandler = (e) => {
    e.preventDefault();

    const user = JSON.parse(localStorage.getItem("user"));

    if (!email) {
      toast.error("Email is required");
      return;
    }

    if (!user || user.email !== email) {
      toast.error("Email not found");
      return;
    }

    //  Email matched
    localStorage.setItem("resetEmail", email);
    toast.success("Email verified");
    navigate("/reset-password");
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-r from-indigo-500 to-purple-600">
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="bg-white p-8 rounded-xl shadow-xl w-full max-w-md"
      >
        <h2 className="text-2xl font-bold text-center mb-6">
          Forgot Password
        </h2>

        <form onSubmit={submitHandler} className="space-y-4">
          <input
            placeholder="Enter registered email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full border p-3 rounded"
          />

          <button className="w-full bg-purple-600 text-white py-3 rounded">
            Verify Email
          </button>
        </form>
      </motion.div>
    </div>
  );
};

export default ForgotPassword;
