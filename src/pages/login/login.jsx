import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Login() {
  const navigate = useNavigate();

const [email, setEmail] = useState("");
const [password, setPassword] = useState("");

const handleLogin = (e) => {
  e.preventDefault();

  if (
    email === "admin@stockpilot.com" &&
    password === "admin123"
  ) {
    navigate("/dashboard");
  } else {
    alert("Invalid Email or Password");
  }
};

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-100">
      <div className="w-full max-w-md rounded-xl bg-white p-8 shadow-lg">
        <h1 className="text-3xl font-bold text-center text-slate-800">
          StockPilot
        </h1>

        <p className="mt-2 text-center text-slate-500">
          Inventory Management System
        </p>
        <form
  onSubmit={handleLogin}
  className="mt-8 space-y-5"
>
  <div>
    <label className="block mb-2 text-sm font-medium text-slate-700">
      Email
    </label>

    <input
      type="email"
      placeholder="Enter your email"
      value={email}
      onChange={(e) => setEmail(e.target.value)}
      className="w-full rounded-lg border border-gray-300 p-3 focus:border-blue-500 focus:outline-none"
    />
  </div>

  <div>
    <label 
    className="block mb-2 text-sm font-medium text-slate-700">
      Password
    </label>

    <input
      type="password"
      placeholder="Enter your password"
      value={password}
      onChange={(e) => setPassword(e.target.value)}
      className="w-full rounded-lg border border-gray-300 p-3 focus:border-blue-500 focus:outline-none"
    />
  </div>
  <div className="flex items-center justify-between text-sm">
  <label className="flex items-center gap-2 text-slate-600">
    <input type="checkbox" />
    Remember Me
  </label>

  <a
    href="#"
    className="text-blue-600 hover:text-blue-700 font-medium"
  >
    Forgot Password?
  </a>
</div>

  <button
    type="submit"
    className="w-full rounded-lg bg-blue-600 py-3 font-semibold text-white hover:bg-blue-700 transition">

    Login
  </button>

</form>
<p className="mt-6 text-center text-sm text-slate-500">
  © 2026 StockPilot. All Rights Reserved.
</p>
      </div>
    </div>
  );
}

export default Login;