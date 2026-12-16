
import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { getAllProducts } from "../../services/productApi";

export const fetchProducts = createAsyncThunk(
    "products/fetchProducts",

    async (params, { rejectWithValue }) => {
        try {
            const response = await getAllProducts(params);
            return response

        } catch (error) {
            return rejectWithValue(
                error.response?.data?.message || error.message
            );
        }
    }
);

const initialState = {
    data: [],
    total: 0,
    loading: false,
    error: null
};

const productSlice = createSlice({
    name: "products",
    initialState,

    reducers: {},

    extraReducers: (builder) => {
        builder

            .addCase(fetchProducts.pending, (state) => {
                state.loading = true;
                state.error = null;
            })

            .addCase(fetchProducts.fulfilled, (state, action) => {
                // ;console.log("action" , action.payload.data)
                state.loading = false;
                state.data = action.payload.data
                state.total = action.payload.meta.total;
                state.error = null;
            })

            .addCase(fetchProducts.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload || action.error.message;
            });
    }
});

export default productSlice.reducer;
