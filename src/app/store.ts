import { configureStore } from "@reduxjs/toolkit";

import libraryReducer from "../features/lilbrarySlice";

export const store = configureStore({
    reducer: { library: libraryReducer },
});

export const librarySelector = store => store.library;
