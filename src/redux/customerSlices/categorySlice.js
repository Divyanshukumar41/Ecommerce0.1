import { createAsyncThunk, createSlice } from "@reduxjs/toolkit"
import { getCategoryList } from "../../services/productApi"
import { getCategoryTree } from "../../services/categoryApi"

export const fetchCategoryTree = createAsyncThunk("categoryTree/fetchCategoryTree", async () => {
    try {
        const response = await getCategoryTree()
        return response.data
    } catch (error) {
        return rejectWithValue(error.response || error.message)
    }
})
const initialState = {
    categoryTree: [],
    loading: false,
    error: null
}
const categorySlice = createSlice({
    name: "categories",
    initialState,
    reducers: {},
    extraReducers: (builder) => {
        builder

            .addCase(fetchCategoryTree.pending, (state) => {
                state.loading = false
                state.error = null
            })
            .addCase(fetchCategoryTree.fulfilled, (state, action) => {
                state.loading = false
                state.categoryTree = action.payload.data
            })
            .addCase(fetchCategoryTree.rejected, (state, action) => {
                state.loading = false
                state.error = action.payload || action.error.message
            })
    }
})

export default categorySlice.reducer