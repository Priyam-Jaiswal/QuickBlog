import React, { useState } from "react";
import { useAppContext } from "../../../context/AppContext";
import toast from "react-hot-toast";

const Register = () => {
  const { axios, setToken, navigate } = useAppContext();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleRegister = async (e) => {
    e.preventDefault();
    try {
      const { data } = await axios.post("/api/auth/register", { name, email, password });

      if (data.success) {
        // ✅ Automatically log in user after successful registration
        localStorage.setItem("token", data.token);
        axios.defaults.headers.common["Authorization"] = data.token;
        setToken(data.token);
        toast.success("Registration successful! Welcome!");
        navigate("/admin");
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      toast.error(error.response?.data?.message || error.message);
    }
  };

  return (
    <div className="flex items-center justify-center h-screen">
      <div className="w-full max-w-sm p-6 border border-primary/30 shadow-xl shadow-primary/15 rounded-lg">
        <div className="w-full py-6 text-center">
          <h1 className="text-3xl font-bold">
            <span className="text-primary">Create</span> Account
          </h1>
          <p className="font-light">Join to access the blog dashboard</p>
        </div>

        <form onSubmit={handleRegister} className="mt-6 text-gray-600">
          <div className="flex flex-col mb-4">
            <label className="font-semibold">Name</label>
            <input
              type="text"
              required
              placeholder="Your full name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="border-b-2 border-gray-300 p-2 outline-none focus:border-primary"
            />
          </div>

          <div className="flex flex-col mb-4">
            <label className="font-semibold">Email</label>
            <input
              type="email"
              required
              placeholder="Your email address"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="border-b-2 border-gray-300 p-2 outline-none focus:border-primary"
            />
          </div>

          <div className="flex flex-col mb-6">
            <label className="font-semibold">Password</label>
            <input
              type="password"
              required
              placeholder="Create a strong password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="border-b-2 border-gray-300 p-2 outline-none focus:border-primary"
            />
          </div>

          <button
            type="submit"
            className="w-full py-3 font-medium bg-primary text-white rounded hover:bg-primary/90 transition-all"
          >
            Register
          </button>

          <p className="text-sm text-center mt-4">
            Already have an account?{" "}
            <span
              className="text-primary font-semibold cursor-pointer"
              onClick={() => navigate("/login")}
            >
              Login here
            </span>
          </p>
        </form>
      </div>
    </div>
  );
};

export default Register;
