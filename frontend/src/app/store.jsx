import { combineReducers, configureStore } from "@reduxjs/toolkit";
import AuthReducer from "../features/auth/AuthSlice";
import ProductReducer from "../features/Product/ProductSlice";

const rootReducer = combineReducers({
  auth: AuthReducer,
  product: ProductReducer,
});

export const store = configureStore({
  reducer: rootReducer,
  middleware: (getDefaultMiddleware) => getDefaultMiddleware(),
});
