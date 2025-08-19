import { configureStore } from "@reduxjs/toolkit";
import userReducer from "./userSlice";  // Corrected import for the default export
import moviesReducer from "./moviesSlice"
import gptReducer from "./gptSlice"
import configReducer from "./configSlice"
const appStore = configureStore({
  reducer: {
    user: userReducer,  // Use the default export here
    movies: moviesReducer,
    gpt: gptReducer,
    config: configReducer,
  },
});

export default appStore;
