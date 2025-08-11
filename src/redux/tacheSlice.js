import { createSlice } from "@reduxjs/toolkit";

let nextId = 1;

const tacheSlice = createSlice({
  name: "taches",
  initialState: {
    liste: [],
    filtre: "all", // all | done | notDone
  },
  reducers: {
    ajouterTache: (state, action) => {
      state.liste.push({
        id: nextId++,
        description: action.payload,
        isDone: false,
      });
    },
    changerFiltre: (state, action) => {
      state.filtre = action.payload;
    },
    toggleTache: (state, action) => {
      const tache = state.liste.find(t => t.id === action.payload);
      if (tache) tache.isDone = !tache.isDone;
    },
    modifierTache: (state, action) => {
      const { id, nouvelleDescription } = action.payload;
      const tache = state.liste.find(t => t.id === id);
      if (tache) tache.description = nouvelleDescription;
    },
  },
});

export const { ajouterTache, changerFiltre, toggleTache, modifierTache } = tacheSlice.actions;
export default tacheSlice.reducer;
