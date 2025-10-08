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

  // Fetch all suppliers
  const fetchSuppliers = () => {
    fetch("http://localhost:5000/suppliers")
      .then((res) => res.json())
      .then((data) => setSuppliers(data))
      .catch((err) => console.error(err));
  };

  useEffect(() => {
    fetchSuppliers();
  }, []);

  // Handle input
  const handleChange = (e) =>
    setFormData({ ...formData, [e.target.name]: e.target.value });

  // Add or update supplier
  const handleSubmit = (e) => {
    e.preventDefault();
    const method = editId ? "PUT" : "POST";
    const url = editId
      ? `http://localhost:5000/suppliers/${editId}`
      : "http://localhost:5000/suppliers";

    fetch(url, {
      method,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(formData),
    })
      .then((res) => res.json())
      .then((data) => {
        if (editId) {
          setSuppliers(suppliers.map((s) => (s.id === editId ? data : s)));
        } else {
          setSuppliers([...suppliers, data]);
        }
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
  };

  const handleEdit = (supplier) => {
    setFormData({
      name: supplier.name,
      contact: supplier.contact,
      email: supplier.email,
      phone: supplier.phone,
      address: supplier.address,
    });
    setEditId(supplier.id);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleDelete = (id) => {
    if (!window.confirm("Are you sure you want to delete this supplier?"))
      return;
    fetch(`http://localhost:5000/suppliers/${id}`, { method: "DELETE" })
      .then((res) => res.json())
      .then(() => setSuppliers(suppliers.filter((s) => s.id !== id)));
  };

  return (
    <div className="page-container">
      <h1>Suppliers</h1>

      <form className="supplier-form" onSubmit={handleSubmit}>
        <input
          type="text"
          name="name"
          placeholder="Supplier Name"
          value={formData.name}
          onChange={handleChange}
          required
        />
        <input
          type="text"
          name="contact"
          placeholder="Contact Person"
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
        <button type="submit">{editId ? "Update" : "Add Supplier"}</button>
      </form>

      <table className="suppliers-table">
        <thead>
          <tr>
            <th>Name</th>
            <th>Contact</th>
            <th>Email</th>
            <th>Phone</th>
            <th>Address</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {suppliers.map((s) => (
            <tr key={s.id}>
              <td>{s.name}</td>
              <td>{s.contact}</td>
              <td>{s.email}</td>
              <td>{s.phone}</td>
              <td>{s.address}</td>
              <td>
                <button className="edit-btn" onClick={() => handleEdit(s)}>
                  Edit
                </button>
                <button
                  className="delete-btn"
                  onClick={() => handleDelete(s.id)}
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

export default Suppliers;
