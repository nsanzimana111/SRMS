import { Routes, Route } from "react-router-dom";

import Login from "./pages/Login";
import CustomerPage from "./pages/CustomerPage";
import ProductPage from "./pages/ProductPage";
import SalePage from "./pages/SalePage";
import ReportsPage from "./pages/ReportsPage";
import Dashboard from "./pages/Dashboard";

function App() {

  return (

    <Routes>

      <Route
        path="/"
        element={<Login />}
      />

      <Route
        path="/customer"
        element={<CustomerPage />}
      />

      <Route
        path="/dashboard"
        element={<Dashboard />}
      />

      <Route
        path="/product"
        element={<ProductPage />}
      />

      <Route
        path="/sales"
        element={<SalePage />}
      />

      <Route
        path="/reports"
        element={<ReportsPage />}
      />

    </Routes>

  );

}

export default App;