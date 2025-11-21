import { configureStore } from "@reduxjs/toolkit";

import libraryReducer from "../features/librarySlice";

export const store = configureStore({
    reducer: { library: libraryReducer },
});

export type RootState = ReturnType<typeof store.getState>;

export const librarySelector = (store: RootState) => store.library;
