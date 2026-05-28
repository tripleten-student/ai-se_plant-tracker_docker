import { useState, useEffect } from 'react';

interface Plant {
  _id: string;
  name: string;
  description: string;
}

export default function App() {
  const [plants, setPlants] = useState<Plant[]>([]);
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');

  useEffect(() => {
    fetchPlants();
  }, []);

  async function fetchPlants() {
    const res = await fetch('/api/plants');
    const data = await res.json();
    setPlants(data);
  }

  async function addPlant(e: React.FormEvent) {
    e.preventDefault();
    if (!name.trim()) return;
    await fetch('/api/plants', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name, description }),
    });
    setName('');
    setDescription('');
    fetchPlants();
  }

  async function deletePlant(id: string) {
    await fetch(`/api/plants/${id}`, { method: 'DELETE' });
    fetchPlants();
  }

  return (
    <>
      <h1>Plant Tracker</h1>
      <form onSubmit={addPlant}>
        <input
          type="text"
          placeholder="Plant name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        />
        <input
          type="text"
          placeholder="Description (optional)"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />
        <button type="submit">Add plant</button>
      </form>
      <ul>
        {plants.length === 0 && <p className="empty">No plants yet. Add one above.</p>}
        {plants.map((plant) => (
          <li key={plant._id}>
            <div className="plant-info">
              <strong>{plant.name}</strong>
              {plant.description && <span>{plant.description}</span>}
            </div>
            <button className="delete" onClick={() => deletePlant(plant._id)}>
              Delete
            </button>
          </li>
        ))}
      </ul>
    </>
  );
}
