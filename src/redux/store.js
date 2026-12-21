import { configureStore } from "@reduxjs/toolkit"
import productSlice from "./customerSlices/productSlice"
import categorySlice from "./customerSlices/categorySlice"
import loginSlice from "./authSlices/loginSlice"
const store = configureStore({
    reducer: {
        auth:loginSlice,
        products: productSlice,
        categories: categorySlice
    }
})
export default store

