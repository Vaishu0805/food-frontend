import { useEffect, useState } from "react";
import api from "../api";
import { useAuth } from "../AuthContext";
import { Link } from "react-router-dom";

export default function FoodList() {
  const [items, setItems] = useState([]);
  const { role } = useAuth();

  const loadData = async () => {
    const res = await api.get("/food");
    setItems(res.data);
  };

  useEffect(() => {
    loadData();
  }, []);

  const deleteFood = async (id) => {
    if (confirm("Are you sure you want to delete?")) {
      await api.delete(`/food/${id}`);
      loadData();
    }
  };

  const claimFood = async (id) => {
    await api.post(`/claims/${id}`);
    alert("Claim request sent");
  };

  return (
    <div style={{ padding: 20 }}>
      <h2>Available Food Items</h2>

      {role === "DONOR" && (
        <Link to="/add-food">
          <button>Add New Food</button>
        </Link>
      )}

      <table border="1" cellPadding="10" style={{ marginTop: 20 }}>
        <thead>
          <tr>
            <th>Title</th>
            <th>Qty</th>
            <th>Location</th>
            <th>Status</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
          {items.map((f) => (
            <tr key={f.id}>
              <td>{f.title}</td>
              <td>{f.quantity}</td>
              <td>{f.location}</td>
              <td>{f.status}</td>

              <td>
                {role === "DONOR" && (
                  <>
                    <Link to={`/edit-food/${f.id}`}>
                      <button>Edit</button>
                    </Link>

                    <button
                      onClick={() => deleteFood(f.id)}
                      style={{ marginLeft: 10 }}
                    >
                      Delete
                    </button>
                  </>
                )}

                {role === "CHARITY" && (
                  <button onClick={() => claimFood(f.id)}>Claim</button>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
