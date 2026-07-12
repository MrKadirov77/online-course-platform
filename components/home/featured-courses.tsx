import { CourseCard, type Course } from "@/components/courses/course-card";
import { Container } from "@/components/layout/container";

const featuredCourses: Course[] = [
  {
    id: "react-masterclass",
    title: "React Masterclass: Build Production Apps",
    category: "Development",
    instructor: "Sarah Chen",
    rating: 4.9,
    students: 12400,
    price: 49.99,
    image:
      "https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=640&h=360&fit=crop",
  },
  {
    id: "ui-ux-fundamentals",
    title: "UI/UX Design Principles for Modern Products",
    category: "Design",
    instructor: "Marcus Rivera",
    rating: 4.8,
    students: 8900,
    price: 39.99,
    image:
      "https://images.unsplash.com/photo-1561070791-2526d30994b5?w=640&h=360&fit=crop",
  },
  {
    id: "python-data-science",
    title: "Python for Data Science & Machine Learning",
    category: "Data Science",
    instructor: "Dr. Emily Watson",
    rating: 4.9,
    students: 15200,
    price: 59.99,
    image:
      "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=640&h=360&fit=crop",
  },
];

export function FeaturedCourses() {
  return (
    <section
      aria-labelledby="featured-courses-heading"
      className="py-20 sm:py-24"
    >
      <Container>
        <div className="mx-auto mb-12 max-w-2xl text-center">
          <h2
            id="featured-courses-heading"
            className="text-3xl font-semibold tracking-tight sm:text-4xl"
          >
            Featured Courses
          </h2>
          <p className="mt-4 text-lg leading-relaxed text-muted-foreground">
            Hand-picked courses from top instructors to help you learn faster
            and build real-world skills.
          </p>
        </div>

        <ul className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {featuredCourses.map((course) => (
            <li key={course.id}>
              <CourseCard course={course} />
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
