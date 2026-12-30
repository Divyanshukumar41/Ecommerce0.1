import api from "./api";

export const commonApi = async (varients) => {
    try {
        const response = await api.request({
            method: varients?.method,
            url: varients?.url,
            headers: {
                "Content-Type": "application/json",
                ...(varients?.token && {
                    Authorization: `Bearer ${varients?.token}`,
                }),
            },
            params: varients?.params,
            ...(varients?.method.toLowerCase() === "post" && {
                data: varients?.data || {},
            })
        })
        return response
    } catch (error) {
        console.log("api error : ", error);
    }
}