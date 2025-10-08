import React, { useEffect, useState } from "react";
import "./Suppliers.css";

function Suppliers() {
  const [suppliers, setSuppliers] = useState([]);
  const [formData, setFormData] = useState({
    name: "",
    contact: "",
    email: "",
    phone: "",
    address: "",
  });
  const [editId, setEditId] = useState(null);

  // Fetch suppliers from backend
  const fetchSuppliers = () => {
    fetch("http://localhost:5000/suppliers")
      .then((res) => res.json())
      .then((data) => setSuppliers(data))
      .catch((err) => console.error(err));
  };

  useEffect(() => {
    fetchSuppliers();
  }, []);

  // Handle input change
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // Add or update supplier
  const handleSubmit = (e) => {
    e.preventDefault();
    if (editId) {
      // Update supplier
      fetch(`http://localhost:5000/suppliers/${editId}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      })
        .then((res) => res.json())
        .then((updated) => {
          setSuppliers(suppliers.map((s) => (s.id === editId ? updated : s)));
          setFormData({
            name: "",
            contact: "",
            email: "",
            phone: "",
            address: "",
          });
          setEditId(null);
        })
        .catch((err) => console.error(err));
    } else {
      // Add new supplier
      fetch("http://localhost:5000/suppliers", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      })
        .then((res) => res.json())
        .then((newSupplier) => {
          setSuppliers([...suppliers, newSupplier]);
          setFormData({
            name: "",
            contact: "",
            email: "",
            phone: "",
            address: "",
          });
        })
        .catch((err) => console.error(err));
    }
  };

  // Delete supplier
  const handleDelete = (id) => {
    if (!window.confirm("Are you sure you want to delete this supplier?"))
      return;

    fetch(`http://localhost:5000/suppliers/${id}`, { method: "DELETE" })
      .then((res) => res.json())
      .then(() => {
        setSuppliers(suppliers.filter((s) => s.id !== id));
      })
      .catch((err) => console.error(err));
  };

  // Edit supplier
  const handleEdit = (supplier) => {
    setFormData({
      name: supplier.name,
      contact: supplier.contact || "",
      email: supplier.email || "",
      phone: supplier.phone || "",
      address: supplier.address || "",
    });
    setEditId(supplier.id);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="page-container">
      <h1>Suppliers</h1>

      {/* Add/Edit Form */}
      <form onSubmit={handleSubmit} className="supplier-form">
        <input
          type="text"
          name="name"
          placeholder="Name"
          value={formData.name}
          onChange={handleChange}
          required
        />
        <input
          type="text"
          name="contact"
          placeholder="Contact"
          value={formData.contact}
          onChange={handleChange}
        />
        <input
          type="email"
          name="email"
          placeholder="Email"
          value={formData.email}
          onChange={handleChange}
        />
        <input
          type="text"
          name="phone"
          placeholder="Phone"
          value={formData.phone}
          onChange={handleChange}
        />
        <input
          type="text"
          name="address"
          placeholder="Address"
          value={formData.address}
          onChange={handleChange}
        />
        <button type="submit">
          {editId ? "Save Changes" : "Add Supplier"}
        </button>
      </form>

      {/* Supplier Cards */}
      <div className="supplier-cards">
        {suppliers.map((s) => (
          <div key={s.id} className="supplier-card">
            <h3>{s.name}</h3>
            <p>Contact: {s.contact || "N/A"}</p>
            <p>Email: {s.email || "N/A"}</p>
            <p>Phone: {s.phone || "N/A"}</p>
            <p>Address: {s.address || "N/A"}</p>
            <div className="card-actions">
              <button className="edit-btn" onClick={() => handleEdit(s)}>
                Edit
              </button>
              <button className="delete-btn" onClick={() => handleDelete(s.id)}>
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Suppliers;
