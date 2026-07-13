import { api } from "@/lib/axios";

export async function getCourses() {
  const res = await api.get("/products");

  return res.data.products;
}