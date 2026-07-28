import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowLeft, User } from "lucide-react";
import { useNavigate } from "react-router-dom";

import InputField from "../../components/ui/InputField";
import PasswordField from "../../components/ui/PasswordField";

import { login } from "../../api/authService";
import { saveUser } from "../../utils/token";

export default function LoginForm() {
  const navigate = useNavigate();

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleLogin = async () => {
    if (!username || !password) {
      setError("Please enter username and password.");
      return;
    }

    try {
      setLoading(true);
      setError("");

      const response = await login({
        username,
        password,
      });

      if (response.success) {
        saveUser(response);

        switch (response.role) {
          case "ADMIN":
            window.location.href = "http://10.153.244.54:8081/admin/dashboard";
            break;

          case "DOCTOR":
            window.location.href = "http://10.153.244.54:8081/doctor/dashboard";
            break;

          case "RECEPTIONIST":
            navigate("/receptionist/dashboard");
            break;

          case "PATIENT":
            navigate("/patient/dashboard");
            break;

          case "PHARMACIST":
            navigate("/pharmacy/dashboard");
            break;

          case "LAB_TECHNICIAN":
            navigate("/lab/dashboard");
            break;

          default:
            navigate("/");
        }
      } else {
        setError(response.message);
      }
    } catch (err: any) {
      if (err.response?.data?.message) {
        setError(err.response.data.message);
      } else {
        setError("Unable to connect to server.");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, x: 80 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.8 }}
      className="w-full max-w-md rounded-3xl border border-white/40 bg-white/80 p-10 shadow-2xl backdrop-blur-xl"
    >
      {/* Back Button */}
      <button
        onClick={() => navigate("/")}
        className="mb-6 flex items-center gap-2 text-blue-600 transition hover:text-blue-700"
      >
        <ArrowLeft size={18} />
        Back to Home
      </button>

      {/* Heading */}
      <h2 className="text-4xl font-bold text-slate-800">
        Welcome Back
      </h2>

      <p className="mt-2 text-slate-500">
        Login to Hospital Management System
      </p>

      {/* Username */}
      <div className="mt-8">
        <InputField
          label="Username"
          type="text"
          placeholder="Enter your username"
          icon={<User size={20} />}
          value={username}
          onChange={(e) => setUsername(e.target.value)}
        />
      </div>

      {/* Password */}
      <div className="mt-6">
        <PasswordField
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
      </div>

      {/* Remember Me */}
      <div className="mt-5 flex items-center justify-between">
        <label className="flex items-center gap-2 text-sm">
          <input type="checkbox" />
          Remember Me
        </label>

        <button
          type="button"
          className="text-sm text-blue-600 hover:underline"
        >
          Forgot Password?
        </button>
      </div>

      {/* Error */}
      {error && (
        <div className="mt-4 rounded-lg bg-red-100 px-4 py-3 text-sm text-red-700">
          {error}
        </div>
      )}

      {/* Login Button */}
      <button
        onClick={handleLogin}
        disabled={loading}
        className="mt-8 w-full rounded-xl bg-blue-600 py-4 font-semibold text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-70"
      >
        {loading ? "Signing In..." : "Login"}
      </button>

      {/* Contact */}
      <p className="mt-6 text-center text-slate-500">
        Need an account?
        <span className="ml-2 font-semibold text-blue-600">
          Contact Administrator
        </span>
      </p>
    </motion.div>
  );
}