import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import Swal from "sweetalert2";
import { Eye, EyeOff } from "lucide-react";

function Login() {
  const navigate = useNavigate();

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const handleLogin = (e) => {
    e.preventDefault();

    if (username === "Hiba" && password === "0271") {
      localStorage.setItem("auth", "true");

      Swal.fire({
        icon: "success",
        title: "Login Successful 🎉",
        text: "Welcome back Hiba!",
        confirmButtonColor: "#2563EB",
      });

      setTimeout(() => {
        navigate("/dashboard");
      }, 1000);
    } else {
      Swal.fire({
        icon: "error",
        title: "Login Failed",
        text: "Username or Password is incorrect ❌",
        confirmButtonColor: "#EF4444",
      });
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-100 via-white to-blue-100">
      <form
        onSubmit={handleLogin}
        className="bg-white w-[400px] p-8 rounded-2xl shadow-xl"
      >
        <h1 className="text-3xl font-bold text-center text-blue-700 mb-6">
          🔐 Admin Login
        </h1>

        <input
          type="text"
          placeholder="Username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          className="w-full border p-3 rounded-lg mb-4 outline-none focus:ring-2 focus:ring-blue-500"
        />

        <div className="relative mb-4">
          <input
            type={showPassword ? "text" : "password"}
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full border p-3 rounded-lg outline-none focus:ring-2 focus:ring-blue-500"
          />

          <button
            type="button"
            onClick={() => setShowPassword(!showPassword)}
            className="absolute right-3 top-3 text-gray-500"
          >
            {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
          </button>
        </div>

        <button
          type="submit"
          className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-lg font-semibold"
        >
          Login
        </button>
      </form>
    </div>
  );
}

export default Login;