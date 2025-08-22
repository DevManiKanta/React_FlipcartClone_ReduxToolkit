import { configureStore } from '@reduxjs/toolkit';
 import {postReducer} from "../Redux/ApiSlice"

 const store = configureStore({
    reducer: {
      MyApiData:postReducer,
    }
  });

export type RootState = ReturnType<typeof store.getState>
export type AppDispatch = typeof store.dispatch
export default store