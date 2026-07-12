import Link from "next/link";
import { Container } from "@/components/layout/container";
import { Button } from "@/components/ui/button";

export function Cta() {
  return (
    <section aria-labelledby="cta-heading" className="py-20 sm:py-24">
      <Container>
        <div className="relative overflow-hidden rounded-2xl border border-border/60 bg-linear-to-br from-primary/10 via-background to-accent/20 px-6 py-14 text-center shadow-sm sm:px-12 sm:py-16">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-16 right-0 size-48 rounded-full bg-primary/10 blur-3xl"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-20 left-0 size-48 rounded-full bg-muted/60 blur-3xl"
          />

          <div className="relative mx-auto max-w-2xl">
            <h2
              id="cta-heading"
              className="text-3xl font-semibold tracking-tight text-balance sm:text-4xl"
            >
              Start learning today
            </h2>
            <p className="mt-4 text-lg leading-relaxed text-muted-foreground">
              Join thousands of students building in-demand skills with premium
              courses designed for real-world success.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:justify-center">
              <Button
                render={<Link href="/courses" />}
                nativeButton={false}
                size="lg"
                className="h-11 px-6"
              >
                Explore Courses
              </Button>
              <Button
                render={<Link href="/register" />}
                nativeButton={false}
                variant="outline"
                size="lg"
                className="h-11 px-6"
              >
                Create Free Account
              </Button>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
