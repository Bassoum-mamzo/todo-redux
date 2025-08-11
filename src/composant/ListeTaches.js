import React from "react";
import { useSelector, useDispatch } from "react-redux";
import { changerFiltre } from "../redux/tacheSlice";
import Tache from "./ Tache";

export default function ListeTaches() {
  const { liste, filtre } = useSelector(state => state.taches);
  const dispatch = useDispatch();

  const filtered = liste.filter(t =>
    filtre === "done" ? t.isDone :
    filtre === "notDone" ? !t.isDone :
    true
  );

  return (
    <div>
      <div>
        <button onClick={() => dispatch(changerFiltre("all"))}>Toutes</button>
        <button onClick={() => dispatch(changerFiltre("done"))}>Terminées</button>
        <button onClick={() => dispatch(changerFiltre("notDone"))}>Non terminées</button>
      </div>
      <div>
        {filtered.length === 0 ? <p>Aucune tâche</p> : filtered.map(t => <Tache key={t.id} tache={t} />)}
      </div>
    </div>
  );
}
