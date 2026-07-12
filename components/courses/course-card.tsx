import { Star, Users } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { cn } from "@/lib/utils";

export type Course = {
  id: string;
  title: string;
  category: string;
  instructor: string;
  rating: number;
  students: number;
  price: number;
  image: string;
};

type CourseCardProps = {
  course: Course;
  className?: string;
};

function formatStudents(count: number) {
  return count >= 1000 ? `${(count / 1000).toFixed(1)}K` : count.toString();
}

export function CourseCard({ course, className }: CourseCardProps) {
  const { id, title, category, instructor, rating, students, price, image } =
    course;

  return (
    <Card
      className={cn(
        "gap-0 overflow-hidden py-0 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-md",
        className
      )}
    >
      <div className="relative aspect-video overflow-hidden">
        <img
          src={image}
          alt={title}
          className="size-full object-cover transition-transform duration-300 group-hover/card:scale-105"
        />
        <span className="absolute top-3 left-3 rounded-full border border-border/60 bg-background/90 px-2.5 py-0.5 text-xs font-medium text-foreground backdrop-blur-sm">
          {category}
        </span>
      </div>

      <CardHeader className="gap-1.5 pt-4">
        <CardTitle className="line-clamp-2 text-base font-semibold">
          {title}
        </CardTitle>
        <CardDescription>{instructor}</CardDescription>
      </CardHeader>

      <CardContent className="flex items-center justify-between pb-4">
        <div className="flex items-center gap-3 text-sm text-muted-foreground">
          <span className="flex items-center gap-1">
            <Star className="size-3.5 fill-primary text-primary" aria-hidden="true" />
            {rating.toFixed(1)}
          </span>
          <span className="flex items-center gap-1">
            <Users className="size-3.5" aria-hidden="true" />
            {formatStudents(students)}
          </span>
        </div>
        <span className="text-lg font-semibold text-foreground">${price}</span>
      </CardContent>

      <CardFooter className="border-t border-border/60 bg-transparent py-4">
        <Button
          render={<Link href={`/courses/${id}`} />}
          nativeButton={false}
          variant="outline"
          className="w-full"
        >
          View Course
        </Button>
      </CardFooter>
    </Card>
  );
}
