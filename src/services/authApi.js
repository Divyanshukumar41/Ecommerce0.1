import api from "./api";

export const registerApi = async (formdata) => {
  try {
    const response = await api.post("/auth/register", formdata);
    return response;
  } catch (error) {
    console.log("Api error :", error);
  }
};

export const loginApi = async (formData) => {
  try {
    const response = await api.post("/auth/login", formData);
    return response;
  } catch (error) {
    console.log("API Error:", error);
    throw error;
  }
};
