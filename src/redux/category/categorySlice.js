import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  category: [],
  loading: false,
  error: null,
  categoryName: "",
};

const categorySlice = createSlice({
  name: "category",
  initialState,
  reducers: {
    fetchCategory: (state) => {
      state.loading = true;
      state.error = null;
    },
    setCategory: (state, action) => {
      state.category = action.payload;
      state.loading = false;
    },
    setCategoryError: (state, action) => {
      state.error = action.payload;
      state.loading = false;
    },
    setCategoryName: (state, action) => {
      state.categoryName = action.payload;
    },
    addCategory: (state) => {
      state.loading = true;
      state.error = null;
    },
    addCategorySuccess: (state) => {
      state.loading = false;
      state.categoryName = "";
    },
    deleteCategory: (state, action) => {
      state.loading = true;
      state.error = null;
    },
    deleteCategorySuccess: (state) => {
      state.loading = false;
    },
    updateCategory: (state, action) => {
      state.loading = true;
      state.error = null;
    },
    updateCategorySuccess: (state) => {
      state.loading = false;
      state.categoryName = "";
    },
  },
});

export const {
  fetchCategory,
  setCategory,
  updateCategory,
  updateCategorySuccess,
  setCategoryError,
  setCategoryName,
  addCategory,
  addCategorySuccess,
  deleteCategory,
  deleteCategorySuccess,
} = categorySlice.actions;
export default categorySlice.reducer;
