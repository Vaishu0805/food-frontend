import { useEffect, useState } from "react";
import api from "../api";
import { useNavigate, useParams } from "react-router-dom";

export default function EditFood() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    title: "",
    description: "",
    quantity: "",
    location: "",
    expiryAt: "",
  });

  const loadFood = async () => {
    const res = await api.get("/food");
    const item = res.data.find((x) => x.id == id);

    setForm({
      title: item.title,
      description: item.description,
      quantity: item.quantity,
      location: item.location,
      expiryAt: item.expiryAt,
    });
  };

  useEffect(() => {
    loadFood();
  }, []);

  const submit = async (e) => {
    e.preventDefault();
    await api.put(`/food/${id}`, form);
    alert("Updated successfully!");
    navigate("/");
  };

  return (
    <div style={{ padding: 20 }}>
      <h2>Edit Food Item</h2>

      <form onSubmit={submit}>
        <input
          type="text"
          value={form.title}
          onChange={(e) => setForm({ ...form, title: e.target.value })}
        />
        <br />

        <input
          type="number"
          value={form.quantity}
          onChange={(e) => setForm({ ...form, quantity: e.target.value })}
        />
        <br />

        <input
          type="text"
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
          value={form.description}
          onChange={(e) => setForm({ ...form, description: e.target.value })}
        ></textarea>
        <br />

        <button type="submit">Update</button>
      </form>
    </div>
  );
}
