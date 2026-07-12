import { GraduationCap } from "lucide-react";
import Link from "next/link";
import { Container } from "@/components/layout/container";

const footerLinks = [
  { href: "/", label: "Home" },
  { href: "/courses", label: "Courses" },
  { href: "/login", label: "Login" },
  { href: "/register", label: "Register" },
] as const;

export function Footer() {
  return (
    <footer className="border-t border-border/60 bg-muted/20 py-12">
      <Container>
        <div className="flex flex-col gap-8 sm:flex-row sm:items-center sm:justify-between">
          <Link
            href="/"
            className="flex items-center gap-2 font-semibold text-foreground transition-colors duration-200 hover:text-primary"
          >
            <GraduationCap className="size-5 text-primary" aria-hidden="true" />
            <span>CourseLab</span>
          </Link>

          <nav aria-label="Footer navigation">
            <ul className="flex flex-wrap gap-x-6 gap-y-2">
              {footerLinks.map(({ href, label }) => (
                <li key={href}>
                  <Link
                    href={href}
                    className="text-sm text-muted-foreground transition-colors duration-200 hover:text-foreground"
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <div className="mt-8 border-t border-border/60 pt-8">
          <p className="text-sm text-muted-foreground">
            © {new Date().getFullYear()} CourseLab. All rights reserved.
          </p>
        </div>
      </Container>
    </footer>
  );
}
