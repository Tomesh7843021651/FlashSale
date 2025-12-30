import { useState } from "react";
import { api } from "../api/axios";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleLogin = async () => {
    const res = await api.post("/auth/login", { email, password });
    localStorage.setItem("token", res.data.token);
    localStorage.setItem("role", res.data.role);

    navigate("/");
  };

  const register = () => {
    
    navigate("/register");
  };
  const handleAdminAccess = () => {
    const pwd = prompt("Enter admin password");
  
    if (pwd === "admin") {
      localStorage.setItem("admin_token", "supersecuretoken");
      navigate("/admin");
    } else {
      alert("Invalid password");
    }
  };

  return (
    <div className="h-screen flex items-center justify-center bg-gray-100">
      <div className="bg-white p-6 rounded shadow w-80">
        <h2 className="text-xl font-bold mb-4">Login</h2>
        <input placeholder="Email" onChange={e => setEmail(e.target.value)} className="input" />
        <input type="password" placeholder="Password" onChange={e => setPassword(e.target.value)} className="input mt-2" />
        <button onClick={handleLogin} className="btn w-full mt-4">Login</button>
        <button onClick={register} className="btn w-full mt-4">register</button>
        <button
              onClick={handleAdminAccess}
              className="px-4 py-2 rounded bg-indigo-600 text-white hover:bg-indigo-700"
            > Admin Login</button>
      </div>
    </div>
  );
}
