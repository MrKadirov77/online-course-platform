"use client";

import { useEffect, useState } from "react";

import { Container } from "@/components/layout/container";
import { Navbar } from "@/components/shared/navbar";
import { Footer } from "@/components/shared/footer";
import { CourseCard, Course } from "@/components/courses/course-card";
import { getCourses } from "@/services/course.service";

export default function CoursesPage() {
  const [courses, setCourses] = useState<Course[]>([]);
  const [filteredCourses, setFilteredCourses] = useState<Course[]>([]);
  const [loading, setLoading] = useState(true);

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

  return (
    <>
      <Navbar />

      <main className="min-h-screen py-14">
        <Container>

          <div className="mb-10">
            <h1 className="text-4xl font-bold tracking-tight">
              Explore Courses
            </h1>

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