"use client";

import { useState } from "react";
import { Eye, EyeOff } from "lucide-react";

import { Navbar } from "@/components/shared/navbar";
import { Footer } from "@/components/shared/footer";
import { Container } from "@/components/layout/container";

import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";

export default function LoginPage() {
  const [show, setShow] = useState(false);

  return (
    <>
      <Navbar />

      <main className="py-20">

        <Container size="sm">

          <div className="rounded-3xl border bg-background p-8 shadow-lg">

            <h1 className="mb-2 text-3xl font-bold">
              Welcome Back
            </h1>

            <p className="mb-8 text-muted-foreground">
              Login to continue learning.
            </p>

            <div className="space-y-5">

              <div>
                <Label>Email</Label>

                <Input
                  type="email"
                  placeholder="you@example.com"
                />
              </div>

              <div>

                <Label>Password</Label>

                <div className="relative">

                  <Input
                    type={show ? "text" : "password"}
                    placeholder="********"
                  />

                  <button
                    type="button"
                    onClick={() => setShow(!show)}
                    className="absolute right-3 top-3"
                  >
                    {show ? <EyeOff size={18}/> : <Eye size={18}/>}
                  </button>

                </div>

              </div>

              <Button className="w-full">
                Login
              </Button>

            </div>

          </div>

        </Container>

      </main>

      <Footer />

    </>
  );
}