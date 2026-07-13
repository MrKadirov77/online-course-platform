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
  "group overflow-hidden rounded-2xl border-0 bg-white/80 dark:bg-zinc-900/80 backdrop-blur shadow-md transition-all duration-500 hover:-translate-y-2 hover:shadow-2xl",
  className
)}
    >
      <div className="relative aspect-video overflow-hidden">
        <img
          src={image}
          alt={title}
         className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
        />
        <span className="absolute left-4 top-4 rounded-full bg-white/90 px-3 py-1 text-xs font-semibold shadow backdrop-blur">
          {category}
        </span>
      </div>

      <CardHeader className="gap-1.5 pt-4">
        <CardTitle className="line-clamp-2 min-h-[56px] text-lg font-bold">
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
     <span className="text-2xl font-bold text-primary">
  ${price}
</span>
      </CardContent>

      <CardFooter className="border-t border-border/60 bg-transparent py-4">
        <Button
          render={<Link href={`/courses/${id}`} />}
          nativeButton={false}
          variant="default"
          className="w-full"
        >
          View Course
        </Button>
      </CardFooter>
    </Card>
  );
}
