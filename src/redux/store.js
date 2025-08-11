// store.js
import { configureStore } from "@reduxjs/toolkit";
import tacheReducer from "./tacheSlice";
import { loadState, saveState } from "./localStorage";

const preloaded = loadState();

export const store = configureStore({
  reducer: { taches: tacheReducer },
  preloadedState: preloaded,
});

store.subscribe(() => {
  saveState({ taches: store.getState().taches });
});

export default store;  // <- N’oublie pas cet export !
