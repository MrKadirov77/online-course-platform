import { Award, Clock, GraduationCap, Users } from "lucide-react";
import { Container } from "@/components/layout/container";
import {
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

const features = [
  {
    icon: GraduationCap,
    title: "Expert Instructors",
    description:
      "Learn from industry professionals with real-world experience and proven teaching methods.",
  },
  {
    icon: Clock,
    title: "Learn at Your Pace",
    description:
      "Access courses anytime with lifetime availability and structured, self-guided learning paths.",
  },
  {
    icon: Award,
    title: "Recognized Certificates",
    description:
      "Earn certificates upon completion to showcase your skills to employers and clients.",
  },
  {
    icon: Users,
    title: "Active Community",
    description:
      "Join thousands of learners, share progress, and get support from peers and mentors.",
  },
] as const;

export function WhyChooseUs() {
  return (
    <section
      aria-labelledby="why-choose-us-heading"
      className="border-y border-border/60 bg-muted/30 py-20 sm:py-24"
    >
      <Container>
        <div className="mx-auto mb-12 max-w-2xl text-center">
          <h2
            id="why-choose-us-heading"
            className="text-3xl font-semibold tracking-tight sm:text-4xl"
          >
            Why Choose Us
          </h2>
          <p className="mt-4 text-lg leading-relaxed text-muted-foreground">
            Everything you need to learn effectively, advance your career, and
            stay ahead in a fast-moving industry.
          </p>
        </div>

        <ul className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {features.map(({ icon: Icon, title, description }) => (
            <li key={title}>
              <Card className="h-full shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-md">
                <CardHeader className="gap-3">
                  <div className="flex size-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
                    <Icon className="size-5" aria-hidden="true" />
                  </div>
                  <CardTitle className="text-base font-semibold">{title}</CardTitle>
                  <CardDescription className="leading-relaxed">
                    {description}
                  </CardDescription>
                </CardHeader>
              </Card>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
