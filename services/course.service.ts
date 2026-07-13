import { api } from "@/lib/axios";
import type { Course } from "@/components/courses/course-card";

interface DummyProduct {
  id: number;
  title: string;
  category: string;
  thumbnail: string;
  price: number;
  rating: number;
}

interface ProductsResponse {
  products: DummyProduct[];
}
const courseImages = [
  "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=800",
  "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=800",
  "https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=800",
  "https://images.unsplash.com/photo-1515879218367-8466d910aaa4?w=800",
  "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?w=800",
  "https://images.unsplash.com/photo-1552664730-d307ca884978?w=800",
];
export async function getCourses(): Promise<Course[]> {
  const { data } = await api.get<ProductsResponse>("/products");

  return data.products.map((item) => ({
    id: String(item.id),
    title: item.title,
    category: item.category,
    instructor: "CourseLab Academy",
    rating: item.rating,
    students: Math.floor(Math.random() * 15000) + 500,
    price: item.price,
    image: courseImages[item.id % courseImages.length],
  }));
}
export async function getCourseById(id: string) {
  const { data } = await api.get(`/products/${id}`);
  return data;
}