import { useState, useRef } from 'react'
import './App.css'

function App() {
  const [taches, setTaches] = useState(["Faire les courses", "Coder la to-do list"]);
  const [nouvelleTache, setNouvelleTache] = useState(""); // ajout du state pour la textbox
  const inputRef = useRef(null); // ajout du ref

  const ajouterTache = () => {
    if (nouvelleTache.trim() !== "") {
      setTaches([...taches, nouvelleTache]);
      setNouvelleTache("");
    }
    if (inputRef.current) {
      inputRef.current.focus(); // focus sur la textbox
    }
  };

  return (
    <div>
      <h1>Ma To-Do List 📝</h1>
      <ul>
        {taches.map((t, i) => <li key={i}>{t}</li>)}
      </ul>
      <input
        type="text"
        value={nouvelleTache}
        onChange={e => setNouvelleTache(e.target.value)}
        placeholder="Nouvelle tâche"
        ref={inputRef} // ajout du ref ici
      />
      <button onClick={ajouterTache}>Ajouter une tâche</button>
    </div>
  );
}

export default App
