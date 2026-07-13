import { BookOpen, Star, Users } from "lucide-react";
import Link from "next/link";
import { Container } from "@/components/layout/container";
import { Button } from "@/components/ui/button";

const trustStats = [
  { icon: Users, label: "12K+ Active Students" },
  { icon: BookOpen, label: "250+ Premium Courses" },
  { icon: Star, label: "4.9 Average Rating" },
] as const;

export function Hero() {
  return (
    <section
      aria-labelledby="hero-heading"
      className="relative overflow-hidden py-20 sm:py-28 lg:py-32"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-linear-to-b from-primary/5 via-background to-accent/30"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-0 size-72 rounded-full bg-primary/10 blur-3xl sm:size-96"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-32 -left-16 size-72 rounded-full bg-muted/60 blur-3xl sm:size-96"
      />

      <Container className="relative">
        <div className="mx-auto flex max-w-3xl flex-col items-center gap-6 text-center sm:gap-8">
          <span className="inline-flex items-center rounded-full border border-primary/20 bg-primary/5 px-3 py-1 text-sm font-medium text-primary">
          povered by   Qodirov Samandar 
          </span>

          <h1
            id="hero-heading"
            className="text-4xl font-semibold tracking-tight text-balance sm:text-5xl lg:text-6xl"
          >
            Master new skills with premium online courses
          </h1>

          <p className="max-w-2xl text-lg leading-relaxed text-muted-foreground">
            Build expertise at your own pace with curated lessons, practical
            projects, and guidance from top instructors worldwide.
          </p>

          <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row sm:justify-center">
            <Button
              render={<Link href="/courses" />}
              nativeButton={false}
              size="lg"
              className="h-11 px-6"
            >
              Explore Courses
            </Button>
            <Button
              render={<Link href="/courses" />}
              nativeButton={false}
              variant="outline"
              size="lg"
              className="h-11 px-6"
            >
              View Courses
            </Button>
          </div>

          <ul
            aria-label="Platform statistics"
            className="flex flex-col gap-4 sm:flex-row sm:gap-8"
          >
            {trustStats.map(({ icon: Icon, label }) => (
              <li
                key={label}
                className="flex items-center justify-center gap-2 text-sm text-muted-foreground"
              >
                <Icon className="size-4 shrink-0 text-primary" aria-hidden="true" />
                <span>{label}</span>
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </section>
  );
}
