import { useState } from "react";
import api from "../api";
import { useNavigate } from "react-router-dom";

export default function AddFood() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    title: "",
    description: "",
    quantity: "",
    location: "",
    expiryAt: "",
  });

  const submit = async (e) => {
    e.preventDefault();
    await api.post("/food", form);
    alert("Food posted!");
    navigate("/");
  };

  return (
    <div style={{ padding: 20 }}>
      <h2>Add New Food Item</h2>

      <form onSubmit={submit}>
        <input
          type="text"
          placeholder="Title"
          value={form.title}
          onChange={(e) => setForm({ ...form, title: e.target.value })}
        />
        <br />

        <input
          type="number"
          placeholder="Quantity"
          value={form.quantity}
          onChange={(e) => setForm({ ...form, quantity: e.target.value })}
        />
        <br />

        <input
          type="text"
          placeholder="Location"
          value={form.location}
          onChange={(e) => setForm({ ...form, location: e.target.value })}
        />
        <br />

        <input
          type="datetime-local"
          value={form.expiryAt}
          onChange={(e) => setForm({ ...form, expiryAt: e.target.value })}
        />
        <br />

        <textarea
          placeholder="Description"
          value={form.description}
          onChange={(e) => setForm({ ...form, description: e.target.value })}
        ></textarea>
        <br />

        <button type="submit">Post Food</button>
      </form>
    </div>
  );
}
