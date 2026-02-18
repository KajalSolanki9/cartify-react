import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { toast } from "react-hot-toast";
import { motion } from "framer-motion";

const Login = () => {
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: "", password: "" });
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const user = JSON.parse(localStorage.getItem("user"));

    if (!form.email || !form.password) {
      toast.error("All fields are required");
      return;
    }

    setLoading(true);

    setTimeout(() => {
      if (
        user &&
        user.email === form.email &&
        user.password === form.password
      ) {
        localStorage.setItem("isLoggedIn", true);
        toast.success("Login Successful 🎉");
        navigate("/");
      } else {
        toast.error("Invalid email or password");
      }
      setLoading(false);
    }, 800);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-r from-indigo-500 to-purple-600">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white p-8 rounded-xl shadow-xl w-full max-w-md"
      >
        <h2 className="text-3xl font-bold text-center mb-6">
          Login
        </h2>

        <form onSubmit={handleSubmit} className="space-y-4">

          <input
            name="email"
            placeholder="Email"
            onChange={handleChange}
            className="w-full border p-3 rounded"
          />

          <input
            type="password"
            name="password"
            placeholder="Password"
            onChange={handleChange}
            className="w-full border p-3 rounded"
          />

          <button
            disabled={loading}
            className="w-full bg-purple-600 text-white py-3 rounded"
          >
            {loading ? "Logging in..." : "Login"}
          </button>
        </form>

        <p className="text-center mt-4 text-sm">
          Don’t have an account?
          <Link to="/signup" className="text-purple-600 ml-1">
            Signup
          </Link>
        </p>
        <p className="text-right text-sm mt-2">
  <Link to="/forgot-password" className="text-purple-600">
    Forgot Password?
  </Link>
</p>

      </motion.div>
    </div>
  );
};

export default Login;
