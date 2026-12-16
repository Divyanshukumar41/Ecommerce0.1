import api from "./api";

export const getCategoryTree = async () => {
    try {
        const response = await api.get("/categories/tree");
        return response;
    } catch (error) {
        throw error
    }

}
