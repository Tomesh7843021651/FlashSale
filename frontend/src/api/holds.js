import { api } from "./axios";

export const createHold = async ({ productId, email, qty }) => {
  const res = await api.post("/holds", {
    productId,
    email,
    qty,
  });
  return res.data;
};
