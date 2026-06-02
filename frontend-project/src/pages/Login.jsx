import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function Login() {

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const navigate = useNavigate();

  const handleLogin = async (e) => {

    e.preventDefault();

    try {

      const res = await axios.post(
        "http://localhost:5000/login",
        {
          username,
          password
        }
      );

      if (res.data.message === "Login Success") {

        // optional (niba ukoresha token system)
        localStorage.setItem("token", "loggedin");

        alert("Login Successful");

        // 👉 HERE: jya kuri Dashboard
        navigate("/dashboard");

      } else {

        alert(res.data.message);

      }

    } catch (error) {

      console.log(error);
      alert("Server error");

    }
  };

  return (

    <div className="min-h-screen flex items-center justify-center bg-gray-100">

      <form
        onSubmit={handleLogin}
        className="bg-white p-6 rounded shadow w-80"
      >

        <h1 className="text-2xl font-bold mb-4 text-center">
          Login
        </h1>

        <input
          type="text"
          placeholder="Username"
          className="border w-full p-2 mb-3"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
        />

        <input
          type="password"
          placeholder="Password"
          className="border w-full p-2 mb-3"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <button
          className="bg-blue-600 text-white w-full p-2"
        >
          Login
        </button>

      </form>

    </div>

  );
}

export default Login;