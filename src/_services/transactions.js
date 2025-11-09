import { API } from "../_api";

export const getTransactions = async () => {
  const { data } = await API.get("/transactions", {
    headers: {
      Authorization: `Bearer ${localStorage.getItem("accessToken")}`, // ✅ benar
    },
  });
  return data.data;
};

export const createTransaction = async (data) => {
  try {
    const response = await API.post("/transactions", data, {
      headers: {
        Authorization: `Bearer ${localStorage.getItem("accessToken")}`, // ✅ benar
        "Content-Type": "application/json",
      },
    });
    return response.data;
  } catch (error) {
    console.log(error);
    throw error;
  }
};
