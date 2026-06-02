import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function ReportsPage() {

  const navigate = useNavigate();

  const [reports, setReports] = useState([]);

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/");
  };

  const getDailyReport = async () => {

    try {
      const res = await axios.get(
        "http://localhost:5000/daily-report"
      );
      setReports(res.data);
    } catch (error) {
      console.log(error);
    }

  };

  const getWeeklyReport = async () => {

    try {
      const res = await axios.get(
        "http://localhost:5000/weekly-report"
      );
      setReports(res.data);
    } catch (error) {
      console.log(error);
    }

  };

  const getMonthlyReport = async () => {

    try {
      const res = await axios.get(
        "http://localhost:5000/monthly-report"
      );
      setReports(res.data);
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

      {/* TITLE */}

      <h1 className="text-3xl font-bold text-center mt-6">
        Reports
      </h1>

      {/* REPORT BUTTONS */}

      <div className="flex justify-center gap-4 my-6">

        <button
          onClick={getDailyReport}
          className="bg-green-600 text-white px-4 py-2 rounded"
        >
          Daily
        </button>

        <button
          onClick={getWeeklyReport}
          className="bg-blue-600 text-white px-4 py-2 rounded"
        >
          Weekly
        </button>

        <button
          onClick={getMonthlyReport}
          className="bg-purple-600 text-white px-4 py-2 rounded"
        >
          Monthly
        </button>

      </div>

      {/* TABLE */}

      <div className="p-5">

        <table className="w-full border bg-white">

          <thead>

            <tr className="bg-gray-200">

              <th className="border p-2">Invoice</th>
              <th className="border p-2">Customer</th>
              <th className="border p-2">Product</th>
              <th className="border p-2">Date</th>
              <th className="border p-2">Payment</th>
              <th className="border p-2">Amount</th>

            </tr>

          </thead>

          <tbody>

            {reports.map((sale) => (

              <tr key={sale.invoiceNumber}>

                <td className="border p-2">
                  {sale.invoiceNumber}
                </td>

                <td className="border p-2">
                  {sale.customerNumber}
                </td>

                <td className="border p-2">
                  {sale.productCode}
                </td>

                <td className="border p-2">
                  {sale.salesDate}
                </td>

                <td className="border p-2">
                  {sale.paymentMethod}
                </td>

                <td className="border p-2">
                  {sale.totalAmountPaid}
                </td>

              </tr>

            ))}

          </tbody>

        </table>

      </div>

    </div>

  );
}

export default ReportsPage;