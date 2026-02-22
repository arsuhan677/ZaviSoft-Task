

import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";

export interface CategoryItem {
  id: number;
  name: string;
  image: string | null;
}

interface CategorieState {
  categories: CategoryItem[];
  loading: boolean;
  error: string | null;
}

const initialState: CategorieState = {
  categories: [],
  loading: false,
  error: null,
};

export const fetchCategories = createAsyncThunk(
  "categorie/fetchCategories",
  async () => {
    const res = await fetch("https://api.escuelajs.co/api/v1/categories");
    if (!res.ok) {
      throw new Error(`Failed to fetch categories: ${res.status}`);
    }
    const data = await res.json();
    const mapped = (data || [])
      .slice(0, 5)
      .map((c: any) => ({
        id: c.id,
        name: c.name ?? c.title ?? "",
        image:
          c.image ?? (Array.isArray(c.images) ? c.images[0] : null) ?? null,
      }));
    return mapped as CategoryItem[];
  }
);

const categorieSlice = createSlice({
  name: "categorie",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchCategories.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchCategories.fulfilled, (state, action) => {
        state.loading = false;
        state.categories = action.payload;
      })
      .addCase(fetchCategories.rejected, (state) => {
        state.loading = false;
        state.error = "Failed to fetch category";
      });
  },
});

export const selectCategories = (state: { categorie: CategorieState }) =>
  state.categorie.categories;

export const selectCategoriesLoading = (state: { categorie: CategorieState }) =>
  state.categorie.loading;

export const selectCategoriesError = (state: { categorie: CategorieState }) =>
  state.categorie.error;

export default categorieSlice.reducer;