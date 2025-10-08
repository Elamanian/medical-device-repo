import React, { useEffect, useState } from "react";
import "./Equipment.css"; // we’ll create this file next

function Equipment() {
  const [equipment, setEquipment] = useState([]);
  const [formData, setFormData] = useState({
    name: "",
    quantity: "",
    price: "",
  });
  const [editId, setEditId] = useState(null);
  const [editData, setEditData] = useState({
    name: "",
    quantity: "",
    price: "",
  });

  const fetchEquipment = async () => {
    try {
      const res = await fetch("http://localhost:5000/equipment");
      const data = await res.json();
      setEquipment(data);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchEquipment();
  }, []);

  const handleChange = (e) =>
    setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await fetch("http://localhost:5000/equipment", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });
      const newItem = await res.json();
      setEquipment([...equipment, newItem]);
      setFormData({ name: "", quantity: "", price: "" });
    } catch (err) {
      console.error(err);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this item?")) return;
    try {
      const res = await fetch(`http://localhost:5000/equipment/${id}`, {
        method: "DELETE",
      });
      if (res.ok) setEquipment(equipment.filter((eq) => eq.id !== id));
    } catch (err) {
      console.error(err);
    }
  };

  const handleEdit = (eq) => {
    setEditId(eq.id);
    setEditData({ name: eq.name, quantity: eq.quantity, price: eq.price });
  };

  const handleEditChange = (e) =>
    setEditData({ ...editData, [e.target.name]: e.target.value });

  const handleUpdate = async (id) => {
    try {
      const res = await fetch(`http://localhost:5000/equipment/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(editData),
      });
      const updated = await res.json();
      if (res.ok) {
        setEquipment(equipment.map((eq) => (eq.id === id ? updated : eq)));
        setEditId(null);
      }
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="equipment-container">
      <h1>Medical Equipment Inventory</h1>

      {/* Add Form */}
      <form className="equipment-form" onSubmit={handleSubmit}>
        <input
          type="text"
          name="name"
          placeholder="Name"
          value={formData.name}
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
          name="price"
          placeholder="Price"
          value={formData.price}
          onChange={handleChange}
          required
        />
        <button type="submit" className="add-btn">
          Add Equipment
        </button>
      </form>

      {/* Equipment Table */}
      <table className="equipment-table">
        <thead>
          <tr>
            <th>Name</th>
            <th>Quantity</th>
            <th>Price ($)</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {equipment.map((eq) => (
            <tr key={eq.id}>
              {editId === eq.id ? (
                <>
                  <td>
                    <input
                      name="name"
                      value={editData.name}
                      onChange={handleEditChange}
                    />
                  </td>
                  <td>
                    <input
                      name="quantity"
                      type="number"
                      value={editData.quantity}
                      onChange={handleEditChange}
                    />
                  </td>
                  <td>
                    <input
                      name="price"
                      type="number"
                      value={editData.price}
                      onChange={handleEditChange}
                    />
                  </td>
                  <td>
                    <button
                      className="save-btn"
                      onClick={() => handleUpdate(eq.id)}
                    >
                      Save
                    </button>
                    <button
                      className="cancel-btn"
                      onClick={() => setEditId(null)}
                    >
                      Cancel
                    </button>
                  </td>
                </>
              ) : (
                <>
                  <td>{eq.name}</td>
                  <td>{eq.quantity}</td>
                  <td>{eq.price}</td>
                  <td>
                    <button className="edit-btn" onClick={() => handleEdit(eq)}>
                      Edit
                    </button>
                    <button
                      className="delete-btn"
                      onClick={() => handleDelete(eq.id)}
                    >
                      Delete
                    </button>
                  </td>
                </>
              )}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default Equipment;
