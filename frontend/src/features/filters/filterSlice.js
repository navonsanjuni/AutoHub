import { createSlice } from "@reduxjs/toolkit";

const slice = createSlice({
  name: "filters",
  initialState: {
    make: "",
    model: "",
    minYear: "",
    maxYear: "",
    minPrice: "",
    maxPrice: "",
    fuel: "",
    transmission: "",
    body: "",
  },
  reducers: {
    setFilters: (s, { payload }) => Object.assign(s, payload),
    resetFilters: (s) => Object.assign(s, slice.getInitialState()),
  },
});
export const { setFilters, resetFilters } = slice.actions;
export default slice.reducer;
