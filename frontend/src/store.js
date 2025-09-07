import { configureStore } from '@reduxjs/toolkit';
import carsReducer from './features/cars/carsSlice';
import cartReducer from './features/cart/cartSlice';
import filterReducer from './features/filters/filterSlice';

const store = configureStore({
  reducer: {
    cars: carsReducer,
    cart: cartReducer,
    filters: filterReducer,
  },
});

export default store;
