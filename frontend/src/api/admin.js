import { api } from "./axios";

export const fetchAdminMetrics = async () => {
  const res = await api.get("/admin/metrics");
  return res.data;
};
