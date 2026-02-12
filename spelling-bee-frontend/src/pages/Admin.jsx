import { useEffect, useState } from "react";
import { getGroups } from "../api/client";
import { Link } from "react-router-dom";
import { apiFetch } from "../lib/api";
import { useAuth } from "../context/AuthContext";

export default function Admin() {
  const [groups, setGroups] = useState([]);
  const [groupId, setGroupId] = useState("");
  const [message, setMessage] = useState("");

  const { logout } = useAuth();

  useEffect(() => {
    getGroups().then(setGroups);
  }, []);

  const handleUpload = async (e) => {
    const file = e.target.files[0];
    if (!file || !groupId) return;

    const formData = new FormData();
    formData.append("file", file);
    formData.append("group_id", groupId);

    try {
      const res = await apiFetch(
        `${import.meta.env.VITE_API_URL}/words/upload`,
        {
          method: "POST",
          body: formData,
        },
      );

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.message || "Error al cargar el archivo");
      }

      setMessage(`Se cargaron ${data.inserted} palabras ✅`);
      // eslint-disable-next-line no-unused-vars
    } catch (err) {
      setMessage("Error al cargar el archivo 🫤");
    }
  };

  return (
    <div>
      <h1>Administración</h1>

      {/* Selector de grupo */}
      <select onChange={(e) => setGroupId(e.target.value)}>
        <option value="">Selecciona un grupo</option>
        {groups.map((g) => (
          <option key={g.id} value={g.id}>
            {g.name}
          </option>
        ))}
      </select>

      {/* Upload */}
      <input
        type="file"
        accept=".xlsx,.xls"
        onChange={handleUpload}
        disabled={!groupId}
      />

      {message && <p>{message}</p>}
      <Link to="/">Volver al inicio</Link>
      <button onClick={logout}>Cerrar sesion</button>
    </div>
  );
}
