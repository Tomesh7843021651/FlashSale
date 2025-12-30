import { api } from "./axios";

export const fetchLiveProducts = async () => {
  const res = await api.get("/products/live");
  return res.data;
};
