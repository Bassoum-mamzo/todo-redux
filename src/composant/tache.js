import React, { useState } from "react";
import { useDispatch } from "react-redux";
import { toggleTache, modifierTache, supprimerTache } from "../redux/tacheSlice";

export default function Tache({ tache }) {
  const dispatch = useDispatch();
  const [editing, setEditing] = useState(false);
  const [text, setText] = useState(tache.description);

  const save = () => {
    if (text.trim() !== "") {
      dispatch(modifierTache({ id: tache.id, nouvelleDescription: text }));
      setEditing(false);
    }
  };

  return (
    <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
      <input type="checkbox" checked={tache.isDone} onChange={() => dispatch(toggleTache(tache.id))} />
      {editing ? (
        <>
          <input value={text} onChange={e => setText(e.target.value)} />
          <button onClick={save}>Sauvegarder</button>
          <button onClick={() => { setEditing(false); setText(tache.description); }}>Annuler</button>
        </>
      ) : (
        <>
          <span style={{ textDecoration: tache.isDone ? "line-through" : "none" }}>{tache.description}</span>
          <button onClick={() => setEditing(true)}>Modifier</button>
          <button onClick={() => dispatch(supprimerTache(tache.id))}>Supprimer</button>
        </>
      )}
    </div>
  );
}
