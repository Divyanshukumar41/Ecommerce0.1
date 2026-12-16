
import api from "./api";

// Get all products with filters, pagination and sorting
export const getAllProducts = async (params = {}) => {
    try {
        const response = await api.get("/products-search-new", {
            params,
        });

        return response.data;
    } catch (error) {
        console.error(
            "Get Products API Error:",
            error.response?.data || error.message
        );

        throw error;
    }
};

// Get category list
export const getCategoryList = async () => {
    try {
        const response = await api.get("/products/category-list");

        return response.data;
    } catch (error) {
        console.error(
            "Get Category API Error:",
            error.response?.data || error.message
        );

        throw error;
    }
};
