import React, { useEffect, useState } from "react";
import "./Orders.css";

function Orders() {
  const [orders, setOrders] = useState([]);
  const [formData, setFormData] = useState({
    customer_name: "",
    equipment_name: "",
    quantity: "",
    total_price: "",
    equipment_id: "", // optional
  });

  const [editId, setEditId] = useState(null);

  // Fetch all orders
  const fetchOrders = () => {
    fetch("http://localhost:5000/orders")
      .then((res) => res.json())
      .then((data) => setOrders(data))
      .catch((err) => console.error(err));
  };

  useEffect(() => {
    fetchOrders();
  }, []);

  // Handle input
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // Add or update
  const handleSubmit = (e) => {
    e.preventDefault();
    const method = editId ? "PUT" : "POST";
    const url = editId
      ? `http://localhost:5000/orders/${editId}`
      : "http://localhost:5000/orders";

    fetch(url, {
      method,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(formData),
    })
      .then((res) => res.json())
      .then((data) => {
        if (editId) {
          setOrders(orders.map((o) => (o.id === editId ? data : o)));
        } else {
          setOrders([...orders, data]);
        }
        setFormData({
          customer_name: "",
          equipment_name: "",
          quantity: "",
          total_price: "",
          equipment_id: "",
        });
        setEditId(null);
      })
      .catch((err) => console.error(err));
  };

  const handleDelete = (id) => {
    if (!window.confirm("Delete this order?")) return;
    fetch(`http://localhost:5000/orders/${id}`, { method: "DELETE" })
      .then((res) => res.json())
      .then(() => setOrders(orders.filter((o) => o.id !== id)));
  };

  const handleEdit = (order) => {
    setFormData({
      customer_name: order.customer_name,
      equipment_name: order.equipment_name,
      quantity: order.quantity,
      total_price: order.total_price,
      equipment_id: order.equipment_id || "",
    });
    setEditId(order.id);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="page-container">
      <h1>Orders</h1>

      <form className="order-form" onSubmit={handleSubmit}>
        <input
          type="text"
          name="customer_name"
          placeholder="Customer Name"
          value={formData.customer_name}
          onChange={handleChange}
          required
        />
        <input
          type="text"
          name="equipment_name"
          placeholder="Equipment Name"
          value={formData.equipment_name}
          onChange={handleChange}
          required
        />
        <input
          type="number"
          name="quantity"
          placeholder="Quantity"
          value={formData.quantity}
          onChange={handleChange}
          required
        />
        <input
          type="number"
          step="0.01"
          name="total_price"
          placeholder="Total Price"
          value={formData.total_price}
          onChange={handleChange}
          required
        />
        <button type="submit">{editId ? "Save Changes" : "Add Order"}</button>
      </form>

      <table className="orders-table">
        <thead>
          <tr>
            <th>Customer</th>
            <th>Equipment</th>
            <th>Quantity</th>
            <th>Total</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {orders.map((o) => (
            <tr key={o.id}>
              <td>{o.customer_name}</td>
              <td>{o.equipment_name}</td>
              <td>{o.quantity}</td>
              <td>${o.total_price}</td>
              <td>
                <button className="edit-btn" onClick={() => handleEdit(o)}>
                  Edit
                </button>
                <button
                  className="delete-btn"
                  onClick={() => handleDelete(o.id)}
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default Orders;
