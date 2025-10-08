import React, { useEffect, useState } from "react";
import "./Dashboard.css";

function Dashboard() {
  const [equipment, setEquipment] = useState([]);
  const [suppliers, setSuppliers] = useState([]);
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    // Fetch equipment
    fetch("http://localhost:5000/equipment")
      .then((res) => res.json())
      .then((data) => setEquipment(data))
      .catch((err) => console.error(err));

    // Fetch suppliers
    fetch("http://localhost:5000/suppliers")
      .then((res) => res.json())
      .then((data) => setSuppliers(data))
      .catch((err) => console.error(err));

    // Fetch orders
    fetch("http://localhost:5000/orders")
      .then((res) => res.json())
      .then((data) => setOrders(data))
      .catch((err) => console.error(err));
  }, []);

  const totalEquipment = equipment.reduce(
    (sum, eq) => sum + Number(eq.quantity || 0),
    0
  );

  const totalSuppliers = suppliers.length;
  const totalOrders = orders.length;

  return (
    <div className="dashboard-container">
      <h1>Medical Device Dashboard</h1>

      <div className="dashboard-cards">
        <div className="card equipment-card">
          <h3>Total Equipment</h3>
          <p>{totalEquipment}</p>
        </div>
        <div className="card suppliers-card">
          <h3>Total Suppliers</h3>
          <p>{totalSuppliers}</p>
        </div>
        <div className="card orders-card">
          <h3>Total Orders</h3>
          <p>{totalOrders}</p>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
