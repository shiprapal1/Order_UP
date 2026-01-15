import axios from "axios";

export const createOrder = async (orderData) => {
  const res = await axios.post(
    "http://localhost:5000/api/orders/create",
    orderData
  );
  return res.data;
};
