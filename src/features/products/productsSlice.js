import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { fetchProductsApi } from "./productsApi";

export const fetchProducts = createAsyncThunk(
    "products/fetchProducts",
    async (_, { rejectWithValue }) => {
        try {
            const data = await fetchProductsApi();
            return data;
        } catch (err) {
            return rejectWithValue(err.message || "Ошибка загрузки продуктов");
        }
    }
);

const productsSlice = createSlice({
    name: "products",
    initialState: {
        items: [],
        status: "idle", 
        error: null
    },
    reducers: {
        clearProducts(state) {
            state.items = [];
            state.status = "idle";
            state.error = null;
        }
    },
    extraReducers(builder) {
        builder
            .addCase(fetchProducts.pending, (state) => {
                state.status = "loading";
                state.error = null;
            })
            .addCase(fetchProducts.fulfilled, (state, action) => {
                state.status = "succeeded";
                state.items = action.payload;
            })
            .addCase(fetchProducts.rejected, (state, action) => {
                state.status = "failed";
                state.error = action.payload || action.error.message;
            });
    }
});

export const { clearProducts } = productsSlice.actions;
export default productsSlice.reducer;