import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import api from "../../api/client.js";

export const fetchCars = createAsyncThunk("cars/fetch", async (params) => {
  const { data } = await api.get("/cars", { params });
  return data;
});

export const fetchCar = createAsyncThunk("cars/fetchOne", async (id) => {
  const { data } = await api.get(`/cars/${id}`);
  return data;
});

const slice = createSlice({
  name: "cars",
  initialState: { list: [], current: null, status: "idle" },
  reducers: {},
  extraReducers: (b) => {
    b.addCase(fetchCars.pending, (s) => {
      s.status = "loading";
    })
      .addCase(fetchCars.fulfilled, (s, a) => {
        s.status = "succeeded";
        s.list = a.payload;
      })
      .addCase(fetchCar.fulfilled, (s, a) => {
        s.current = a.payload;
      });
  },
});
export default slice.reducer;
