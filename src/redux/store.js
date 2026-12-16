import { configureStore } from "@reduxjs/toolkit"
import productSlice from "./customerSlices/productSlice"
import categorySlice from "./customerSlices/categorySlice"
const store = configureStore({
    reducer: {
        products: productSlice,
        categories: categorySlice
    }
})
export default store

