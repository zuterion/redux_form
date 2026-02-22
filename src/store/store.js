import {configureStore} from "@reduxjs/toolkit"
import formReducer from "./formslice"

const loadState = () => {
  try {
    const saved = localStorage.getItem("formData");
    return saved ? JSON.parse(saved) : undefined;
  } catch (err) {
    return undefined;
  }
};

export const store = configureStore({
  reducer: {
    form: formReducer,
  },
    preloadedState: {
    form: loadState(), // 👈 VERY IMPORTANT
  },
});

store.subscribe(() => {
  localStorage.setItem(
    "formData",
    JSON.stringify(store.getState().form)
  );
});