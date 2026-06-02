import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function CustomerPage() {

  const navigate = useNavigate();

  const [customers, setCustomers] = useState([]);

  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [telephone, setTelephone] = useState("");
  const [address, setAddress] = useState("");

  // GET CUSTOMERS
  const getCustomers = async () => {

    try {
      const res = await axios.get("http://localhost:5000/customer");
      setCustomers(res.data);
    } catch (error) {
      console.log(error);
    }

  };

  // load on page open
  useEffect(() => {
    getCustomers();
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {

      const res = await axios.post(
        "http://localhost:5000/customer",
        {
          firstName,
          lastName,
          telephone,
          address
        }
      );

      alert(res.data.message);

      setFirstName("");
      setLastName("");
      setTelephone("");
      setAddress("");

      // 🔥 REFRESH LIST AFTER ADD
      getCustomers();

    } catch (error) {
      console.log(error);
    }
  };

  return (

    <div className="min-h-screen bg-gray-100">

      {/* NAVIGATION BAR */}

      <div className="bg-white shadow p-4 flex flex-wrap justify-center gap-3">

        <button
          onClick={() => navigate("/customer")}
          className="bg-blue-500 text-white px-4 py-2 rounded"
        >
          Customer
        </button>

        <button
          onClick={() => navigate("/product")}
          className="bg-green-500 text-white px-4 py-2 rounded"
        >
          Product
        </button>

        <button
          onClick={() => navigate("/sales")}
          className="bg-yellow-500 text-white px-4 py-2 rounded"
        >
          Sales
        </button>

        <button
          onClick={() => navigate("/reports")}
          className="bg-purple-500 text-white px-4 py-2 rounded"
        >
          Reports
        </button>

        <button
          onClick={handleLogout}
          className="bg-red-500 text-white px-4 py-2 rounded"
        >
          Logout
        </button>

      </div>

      {/* FORM */}

      <div className="max-w-md mx-auto mt-6 bg-white p-6 shadow rounded">

        <h2 className="text-2xl font-bold mb-5 text-center">
          Add Customer
        </h2>

        <form onSubmit={handleSubmit}>

          <input
            type="text"
            placeholder="First Name"
            className="w-full border p-2 mb-3"
            value={firstName}
            onChange={(e) => setFirstName(e.target.value)}
            required
          />

          <input
            type="text"
            placeholder="Last Name"
            className="w-full border p-2 mb-3"
            value={lastName}
            onChange={(e) => setLastName(e.target.value)}
            required
          />

          <input
            type="text"
            placeholder="Telephone"
            className="w-full border p-2 mb-3"
            value={telephone}
            onChange={(e) => setTelephone(e.target.value)}
            required
          />

          <input
            type="text"
            placeholder="Address"
            className="w-full border p-2 mb-3"
            value={address}
            onChange={(e) => setAddress(e.target.value)}
            required
          />

          <button className="bg-blue-600 text-white w-full p-2 rounded">
            Save Customer
          </button>

        </form>

      </div>

      {/* CUSTOMER LIST TABLE */}

      <div className="p-5">

        <h2 className="text-xl font-bold mb-3">
          Customer List
        </h2>

        <table className="w-full border bg-white">

          <thead>

            <tr className="bg-gray-200">

              <th className="border p-2">ID</th>
              <th className="border p-2">First Name</th>
              <th className="border p-2">Last Name</th>
              <th className="border p-2">Telephone</th>
              <th className="border p-2">Address</th>

            </tr>

          </thead>

          <tbody>

            {customers.map((c) => (

              <tr key={c.customerNumber}>

                <td className="border p-2">
                  {c.customerNumber}
                </td>

                <td className="border p-2">
                  {c.firstName}
                </td>

                <td className="border p-2">
                  {c.lastName}
                </td>

                <td className="border p-2">
                  {c.telephone}
                </td>

                <td className="border p-2">
                  {c.address}
                </td>

              </tr>

            ))}

          </tbody>

        </table>

      </div>

    </div>

  );
}

export default CustomerPage;