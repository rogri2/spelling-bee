import { useEffect, useState } from "react";
import { getGroups, getRandomWord } from "../api/client";
import { Link } from "react-router-dom";
import { capitalize } from "../utils/text";

export default function Home() {
  const [groups, setGroups] = useState([]);
  const [selectedGroup, setSelectedGroup] = useState("");
  const [word, setWord] = useState(null);

  useEffect(() => {
    getGroups().then(setGroups);
  }, []);

  const handleRandomWord = async () => {
    if (!selectedGroup) return;
    const data = await getRandomWord(selectedGroup);
    setWord(data.word);
  };

  return (
    <div>
      <h1>Spelling Bee 🐝</h1>

      <select
        onChange={(e) => setSelectedGroup(e.target.value)}
        value={selectedGroup}
      >
        <option value="">Selecciona un grupo</option>
        {groups.map((group) => (
          <option key={group.id} value={group.id}>
            {group.name}
          </option>
        ))}
      </select>

      <button onClick={handleRandomWord} disabled={!selectedGroup}>
        Obtener palabra
      </button>

      {word && <h2>{capitalize(word)}</h2>}
      {word === null && selectedGroup && (
        <p>No hay palabras disponibles para este grupo 🫤</p>
      )}
      <Link to="/admin">Administrar grupos</Link>
    </div>
  );
}
