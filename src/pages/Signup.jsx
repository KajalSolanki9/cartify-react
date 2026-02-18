import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { toast } from "react-hot-toast";
import { motion } from "framer-motion";

const Signup = () => {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
  });

  const [showPass, setShowPass] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const { name, email, password } = form;

    // ❌ VALIDATION
    if (!name || !email || !password) {
      toast.error("All fields are required");
      return;
    }

    if (name.length < 3) {
      toast.error("Name must be at least 3 characters");
      return;
    }

    if (!email.includes("@")) {
      toast.error("Invalid email format");
      return;
    }

    if (password.length < 6) {
      toast.error("Password must be at least 6 characters");
      return;
    }

    setLoading(true);

    setTimeout(() => {
      localStorage.setItem("user", JSON.stringify(form));
      toast.success("Account created successfully 🎉");
      setLoading(false);
      navigate("/login");
    }, 1000);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-r from-indigo-500 to-purple-600">
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        className="bg-white p-8 rounded-xl shadow-xl w-full max-w-md"  >
        <h2 className="text-3xl font-bold text-center mb-6">
          Create Account
        </h2>

        <form onSubmit={handleSubmit} className="space-y-4">

          <input
            name="name"
            placeholder="Full Name"
            onChange={handleChange}
            className="w-full border p-3 rounded focus:ring-2 focus:ring-purple-500"  />

          <input
            name="email"
            placeholder="Email Address"
            onChange={handleChange}
            className="w-full border p-3 rounded focus:ring-2 focus:ring-purple-500"  />

          <div className="relative">
            <input
              type={showPass ? "text" : "password"}
              name="password"
              placeholder="Password"
              onChange={handleChange}
              className="w-full border p-3 rounded focus:ring-2 focus:ring-purple-500"  />
            <span
              onClick={() => setShowPass(!showPass)}
              className="absolute right-3 top-3 cursor-pointer text-sm"    >
              {showPass ? "Hide" : "Show"}
            </span>
          </div>

          <button
            disabled={loading}
            className="w-full bg-purple-600 hover:bg-purple-700 text-white py-3 rounded font-semibold" >
            {loading ? "Creating..." : "Signup"}
          </button>
        </form>

        <p className="text-center text-sm mt-4">
          Already have an account?
          <Link to="/login" className="text-purple-600 font-semibold ml-1">
            Login
          </Link>
        </p>
      </motion.div>
    </div>
  );
};

export default Signup;
