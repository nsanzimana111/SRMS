import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

function Dashboard() {

  const navigate = useNavigate();
  const [user, setUser] = useState("");

  // check login
  useEffect(() => {

    const token = localStorage.getItem("token");
    const username = localStorage.getItem("user");

    if (!token) {
      navigate("/");
    } else {
      setUser(username);
    }

  }, [navigate]);

  // logout
  const handleLogout = () => {

    localStorage.removeItem("token");
    localStorage.removeItem("user");

    navigate("/");
  };

  return (

    <div className="min-h-screen bg-gray-100 flex">

      {/* LEFT SIDEBAR CARD (USER INFO) */}

      <div className="w-1/4 bg-white shadow-lg p-6">

        <h2 className="text-xl font-bold text-blue-600 mb-4">
          User Profile
        </h2>

        <div className="bg-blue-100 p-4 rounded">

          <p className="text-gray-700">Logged in as:</p>

          <h3 className="text-lg font-bold text-blue-800">
            {user}
          </h3>

        </div>

        <button
          onClick={handleLogout}
          className="mt-6 w-full bg-red-500 hover:bg-red-700 text-white py-2 rounded"
        >
          Logout
        </button>

      </div>

      {/* RIGHT CONTENT AREA */}

      <div className="flex-1">

        {/* HEADER */}

        <div className="bg-blue-600 text-white p-4 text-center">

          <h1 className="text-2xl font-bold">
            SRMS Dashboard
          </h1>

        </div>

        {/* NAVIGATION BUTTONS */}

        <div className="flex flex-wrap justify-center gap-4 p-6 bg-white shadow">

          <button
            onClick={() => navigate("/customer")}
            className="bg-blue-500 hover:bg-blue-700 text-white px-6 py-2 rounded"
          >
            Customer
          </button>

          <button
            onClick={() => navigate("/product")}
            className="bg-green-500 hover:bg-green-700 text-white px-6 py-2 rounded"
          >
            Product
          </button>

          <button
            onClick={() => navigate("/sales")}
            className="bg-yellow-500 hover:bg-yellow-600 text-white px-6 py-2 rounded"
          >
            Sales
          </button>

          <button
            onClick={() => navigate("/reports")}
            className="bg-purple-500 hover:bg-purple-700 text-white px-6 py-2 rounded"
          >
            Reports
          </button>

        </div>

        {/* WELCOME SECTION */}

        <div className="p-10 text-center text-gray-600">

          <h2 className="text-xl font-bold">
            Welcome to SRMS System
          </h2>

          <p>
            Use the menu to manage system modules
          </p>

        </div>

      </div>

    </div>

  );
}

export default Dashboard;