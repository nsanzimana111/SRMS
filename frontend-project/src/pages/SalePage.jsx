import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function SalePage() {

  const navigate = useNavigate();

  const [sales, setSales] = useState([]);

  const [customerNumber, setCustomerNumber] = useState("");
  const [productCode, setProductCode] = useState("");
  const [salesDate, setSalesDate] = useState("");
  const [paymentMethod, setPaymentMethod] = useState("");
  const [totalAmountPaid, setTotalAmountPaid] = useState("");

  const [editId, setEditId] = useState(null);

  // logout
  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/");
  };

  // get sales
  const getSales = async () => {
    try {
      const res = await axios.get("http://localhost:5000/sales");
      setSales(res.data);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    getSales();
  }, []);

  // submit
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {

      if (editId === null) {

        await axios.post("http://localhost:5000/sale", {
          customerNumber,
          productCode,
          salesDate,
          paymentMethod,
          totalAmountPaid
        });

        alert("Sale Added");

      } else {

        await axios.put(
          `http://localhost:5000/sale/${editId}`,
          {
            customerNumber,
            productCode,
            salesDate,
            paymentMethod,
            totalAmountPaid
          }
        );

        alert("Sale Updated");
        setEditId(null);
      }

      setCustomerNumber("");
      setProductCode("");
      setSalesDate("");
      setPaymentMethod("");
      setTotalAmountPaid("");

      getSales();

    } catch (error) {
      console.log(error);
    }
  };

  // delete
  const deleteSale = async (id) => {

    if (!window.confirm("Delete this sale?")) return;

    try {
      await axios.delete(`http://localhost:5000/sale/${id}`);
      getSales();
    } catch (error) {
      console.log(error);
    }

  };

  // edit
  const editSale = (sale) => {

    setEditId(sale.invoiceNumber);
    setCustomerNumber(sale.customerNumber);
    setProductCode(sale.productCode);
    setSalesDate(sale.salesDate?.split("T")[0]);
    setPaymentMethod(sale.paymentMethod);
    setTotalAmountPaid(sale.totalAmountPaid);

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

      <div className="max-w-md mx-auto mt-6 bg-white p-5 shadow rounded">

        <h2 className="text-2xl font-bold mb-4 text-center">

          {editId ? "Update Sale" : "Add Sale"}

        </h2>

        <form onSubmit={handleSubmit}>

          <input
            type="number"
            placeholder="Customer Number"
            className="w-full border p-2 mb-3"
            value={customerNumber}
            onChange={(e) => setCustomerNumber(e.target.value)}
            required
          />

          <input
            type="number"
            placeholder="Product Code"
            className="w-full border p-2 mb-3"
            value={productCode}
            onChange={(e) => setProductCode(e.target.value)}
            required
          />

          <input
            type="date"
            className="w-full border p-2 mb-3"
            value={salesDate}
            onChange={(e) => setSalesDate(e.target.value)}
            required
          />

          <input
            type="text"
            placeholder="Payment Method"
            className="w-full border p-2 mb-3"
            value={paymentMethod}
            onChange={(e) => setPaymentMethod(e.target.value)}
            required
          />

          <input
            type="number"
            placeholder="Total Amount Paid"
            className="w-full border p-2 mb-3"
            value={totalAmountPaid}
            onChange={(e) => setTotalAmountPaid(e.target.value)}
            required
          />

          <button className="bg-green-600 text-white w-full p-2 rounded">
            {editId ? "Update Sale" : "Save Sale"}
          </button>

        </form>

      </div>

      {/* TABLE */}

      <div className="p-5">

        <h2 className="text-2xl font-bold mb-4">
          Sales List
        </h2>

        <table className="w-full border bg-white">

          <thead>

            <tr className="bg-gray-200">

              <th className="border p-2">Invoice</th>
              <th className="border p-2">Customer</th>
              <th className="border p-2">Product</th>
              <th className="border p-2">Date</th>
              <th className="border p-2">Payment</th>
              <th className="border p-2">Amount</th>
              <th className="border p-2">Actions</th>

            </tr>

          </thead>

          <tbody>

            {sales.map((sale) => (

              <tr key={sale.invoiceNumber}>

                <td className="border p-2">{sale.invoiceNumber}</td>
                <td className="border p-2">{sale.customerNumber}</td>
                <td className="border p-2">{sale.productCode}</td>
                <td className="border p-2">{sale.salesDate}</td>
                <td className="border p-2">{sale.paymentMethod}</td>
                <td className="border p-2">{sale.totalAmountPaid}</td>

                <td className="border p-2">

                  <button
                    onClick={() => editSale(sale)}
                    className="bg-yellow-500 text-white px-3 py-1 rounded mr-2"
                  >
                    Edit
                  </button>

                  <button
                    onClick={() => deleteSale(sale.invoiceNumber)}
                    className="bg-red-600 text-white px-3 py-1 rounded"
                  >
                    Delete
                  </button>

                </td>

              </tr>

            ))}

          </tbody>

        </table>

      </div>

    </div>

  );
}

export default SalePage;