import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { api } from "../api/axios";

export default function Register() {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    name: "",
    age: "",
    address: "",
    mobile: "",
    email: "",
    password: "",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleRegister = async () => {
    try {
      await api.post("/auth/register", form);
      alert("Registration successful");
      navigate("/login");
    } catch (err) {
      alert(err.response?.data?.message || "Registration failed");
    }
  };
  const login =  async () => {
    try {navigate("/login");}catch(err){alert("something went wrong"); }}

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <h2 style={styles.title}>User Registration</h2>

        <input name="name" placeholder="Full Name" onChange={handleChange} style={styles.input} />
        <input name="age" type="number" placeholder="Age" onChange={handleChange} style={styles.input} />
        <input name="mobile" placeholder="Mobile Number" onChange={handleChange} style={styles.input} />
        <input name="email" placeholder="Email" onChange={handleChange} style={styles.input} />
        <textarea name="address" placeholder="Address" onChange={handleChange} style={styles.textarea} />
        <input name="password" type="password" placeholder="Password" onChange={handleChange} style={styles.input} />
        <br></br>
        <br></br>

        <button onClick={handleRegister} style={styles.button}>
          Register
        </button>
        <br></br>
        <br></br>
        <button onClick={login} style={styles.button}>
          Back To Login
        </button>
      </div>
    </div>
  );
}

const styles = {
  container: {
    minHeight: "100vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    background: "#f4f6f8",
  },
  card: {
    width: 400,
    background: "#fff",
    padding: 25,
    borderRadius: 10,
    boxShadow: "0 10px 25px rgba(0,0,0,0.1)",
  },
  title: {
    textAlign: "center",
    marginBottom: 20,
  },
  input: {
    width: "100%",
    padding: 10,
    marginBottom: 10,
    borderRadius: 6,
    border: "1px solid #ccc",
  },
  textarea: {
    width: "100%",
    padding: 10,
    marginBottom: 10,
    borderRadius: 6,
    border: "1px solid #ccc",
    resize: "none",
  },
  button: {
    width: "100%",
    padding: 12,
    background: "#2563eb",
    color: "#fff",
    border: "none",
    borderRadius: 6,
    fontWeight: "bold",
    cursor: "pointer",
  },
};

