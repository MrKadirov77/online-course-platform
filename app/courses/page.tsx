"use client";

import { useEffect, useState } from "react";

import { Container } from "@/components/layout/container";
import { Navbar } from "@/components/shared/navbar";
import { Footer } from "@/components/shared/footer";
import { CourseCard, Course } from "@/components/courses/course-card";
import { getCourses } from "@/services/course.service";

import { Input } from "@/components/ui/input";

export default function CoursesPage() {
  const [courses, setCourses] = useState<Course[]>([]);
  const [filteredCourses, setFilteredCourses] = useState<Course[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const categories = [
    "All",
    ...new Set(courses.map((course) => course.category)),
  ];
  useEffect(() => {
    async function loadCourses() {
      try {
        const data = await getCourses();
        setCourses(data);
        setFilteredCourses(data);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    }

    loadCourses();
  }, []);

  useEffect(() => {
    let filtered = courses;

    if (selectedCategory !== "All") {
      filtered = filtered.filter(
        (course) => course.category === selectedCategory
      );
    }

    if (search.trim()) {
      filtered = filtered.filter((course) =>
        course.title.toLowerCase().includes(search.toLowerCase())
      );
    }

    setFilteredCourses(filtered);
  }, [courses, search, selectedCategory]);

  return (
    <>
      <Navbar />

      <main className="min-h-screen py-14">
        <Container>

          <div className="mb-10">
            <h1 className="text-4xl font-bold tracking-tight">
              Explore Courses
            </h1>
            <div className="my-8">
              <Input
                placeholder="Search courses..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="h-11 max-w-md"
              />
            </div>
            <div className="mt-5 flex flex-wrap gap-3">
              {categories.map((category) => (
                <button
                  key={category}
                  onClick={() => setSelectedCategory(category)}
                  className={`rounded-full border px-4 py-2 text-sm transition-all ${selectedCategory === category
                      ? "bg-primary text-primary-foreground"
                      : "hover:bg-muted"
                    }`}
                >
                  {category}
                </button>
              ))}
            </div>

            <p className="mt-3 text-muted-foreground">
              Learn modern technologies from industry professionals.
            </p>
          </div>

          {loading ? (
            <div className="py-24 text-center">
              Loading courses...
            </div>
          ) : (
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {filteredCourses.map((course) => (
                <CourseCard
                  key={course.id}
                  course={course}
                />
              ))}
            </div>
          )}

        </Container>
      </main>

      <Footer />
    </>
  );
}