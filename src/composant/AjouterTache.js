import React, { useState } from "react";
import { useDispatch } from "react-redux";
import { ajouterTache } from "../redux/tacheSlice";

export default function AjouterTache() {
  const [description, setDescription] = useState("");
  const dispatch = useDispatch();

  const handleAdd = () => {
    if (description.trim() === "") return;
    dispatch(ajouterTache(description)); // action appelant prepare -> id auto
    setDescription("");
  };

  return (
    <div>
      <input
        type="text"
        value={description}
        onChange={e => setDescription(e.target.value)}
        placeholder="Nouvelle tâche..."
      />
      <button onClick={handleAdd}>Ajouter</button>
    </div>
  );
}
