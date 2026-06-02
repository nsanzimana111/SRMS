import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function ProductPage() {

  const navigate = useNavigate();

  const [products, setProducts] = useState([]);

  const [productName, setProductName] = useState("");
  const [quantitySold, setQuantitySold] = useState("");
  const [unitPrice, setUnitPrice] = useState("");

  // GET PRODUCTS
  const getProducts = async () => {

    try {
      const res = await axios.get("http://localhost:5000/product");
      setProducts(res.data);
    } catch (error) {
      console.log(error);
    }

  };

  useEffect(() => {
    getProducts();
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
        "http://localhost:5000/product",
        {
          productName,
          quantitySold,
          unitPrice
        }
      );

      alert(res.data.message);

      setProductName("");
      setQuantitySold("");
      setUnitPrice("");

      // 🔥 refresh list after add
      getProducts();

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

      <div className="max-w-md mx-auto mt-6 bg-white p-6 rounded shadow">

        <h2 className="text-2xl font-bold text-center mb-5">
          Add Product
        </h2>

        <form onSubmit={handleSubmit}>

          <input
            type="text"
            placeholder="Product Name"
            value={productName}
            onChange={(e) => setProductName(e.target.value)}
            className="w-full border p-2 mb-3"
            required
          />

          <input
            type="number"
            placeholder="Quantity Sold"
            value={quantitySold}
            onChange={(e) => setQuantitySold(e.target.value)}
            className="w-full border p-2 mb-3"
            required
          />

          <input
            type="number"
            placeholder="Unit Price"
            value={unitPrice}
            onChange={(e) => setUnitPrice(e.target.value)}
            className="w-full border p-2 mb-3"
            required
          />

          <button className="bg-green-600 text-white w-full p-2 rounded">
            Save Product
          </button>

        </form>

      </div>

      {/* PRODUCT LIST */}

      <div className="p-5">

        <h2 className="text-xl font-bold mb-3">
          Product List
        </h2>

        <table className="w-full border bg-white">

          <thead>

            <tr className="bg-gray-200">

              <th className="border p-2">Code</th>
              <th className="border p-2">Product Name</th>
              <th className="border p-2">Quantity Sold</th>
              <th className="border p-2">Unit Price</th>

            </tr>

          </thead>

          <tbody>

            {products.map((p) => (

              <tr key={p.productCode}>

                <td className="border p-2">
                  {p.productCode}
                </td>

                <td className="border p-2">
                  {p.productName}
                </td>

                <td className="border p-2">
                  {p.quantitySold}
                </td>

                <td className="border p-2">
                  {p.unitPrice}
                </td>

              </tr>

            ))}

          </tbody>

        </table>

      </div>

    </div>

  );
}

export default ProductPage;