'use client'
import React from 'react'
import { zodResolver } from "@hookform/resolvers/zod"
import { Controller, useForm } from "react-hook-form"
import { toast } from "sonner"
import * as z from "zod"
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from "@/src/components/ui/card"
import { Button } from "@/src/components/ui/button"
import { Field, FieldGroup, FieldLabel, FieldError} from "@/src/components/ui/field"
import { Input } from "@/src/components/ui/input"
import { signinSchema } from '@/src/schemas/signinSchema'
import { useRouter } from 'next/navigation'
import { signIn } from 'next-auth/react'
import Link from 'next/link'

export default function Page() {
  const [isSubmitting, setIsSubmitting] = React.useState<boolean>(false);
  const router = useRouter();
  // zod implementation for form validation
  const form = useForm<z.infer<typeof signinSchema>>({
    resolver: zodResolver(signinSchema),
    defaultValues: {
      email: "",
      password: "",
    },
  })


   async function onSubmit(data: z.infer<typeof signinSchema>) {
    setIsSubmitting(true);
    // Signin using NextAuth
    
    const result = await signIn('credentials', {
      redirect: false,
      identifier: data.email,
      password: data.password,
    });

    if (result?.error) {
      if (result.error === 'CredentialsSignin') {
         toast("Error", {
                    description: "Login Failed: Invalid email or password.",
                  position: "bottom-right",
                  classNames: {
                    content: "flex flex-col gap-2",
                  },
                  style: {
                    "--border-radius": "calc(var(--radius)  + 4px)",
                  } as React.CSSProperties,
                });
      } else {
         toast("Error", {
                    description: "An error occurred during sign in.",
                  position: "bottom-right",
                  classNames: {
                    content: "flex flex-col gap-2",
                  },
                  style: {
                    "--border-radius": "calc(var(--radius)  + 4px)",
                  } as React.CSSProperties,
                });
      }
    }

    if (result?.url) {
      router.replace('/dashboard');
    } 
    setIsSubmitting(false);
  }
  return (
    <main className="min-h-screen flex flex-col items-center justify-center gap-4 p-4">
      <Card className="w-full sm:max-w-md">
        <CardHeader>
          <CardTitle>Sign In</CardTitle>
          <CardDescription>
            Please enter your email and password to sign in.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form id="form-rhf-demo" onSubmit={form.handleSubmit(onSubmit)}>
            <FieldGroup>
              <Controller
                name="email"
                control={form.control}
                render={({ field, fieldState }) => (
                  <Field data-invalid={fieldState.invalid}>
                    <FieldLabel htmlFor="form-rhf-demo-email">
                      Email
                    </FieldLabel>
                    <Input
                      {...field}
                      id="form-rhf-demo-email"
                      aria-invalid={fieldState.invalid}
                      placeholder="Enter your email"
                      autoComplete="off"
                    />
                    {fieldState.invalid && (
                      <FieldError errors={[fieldState.error]} />
                    )}
                  </Field>
                )}
              />
              <Controller
                name="password"
                control={form.control}
                render={({ field, fieldState }) => (
                  <Field data-invalid={fieldState.invalid}>
                    <FieldLabel htmlFor="form-rhf-demo-password">
                      Password
                    </FieldLabel>
                    <Input
                      {...field}
                      id="form-rhf-demo-password"
                      type='password'
                      aria-invalid={fieldState.invalid}
                      placeholder="Enter your password"
                      autoComplete="off"
                    />
                    {fieldState.invalid && (
                      <FieldError errors={[fieldState.error]} />
                    )}
                  </Field>
                )}
              />
            </FieldGroup>
          </form>
        </CardContent>
        <CardFooter>
          <Field orientation="horizontal">
            <Button type="submit" form="form-rhf-demo" disabled={isSubmitting}>
              {isSubmitting ? "Signing In..." : "Sign In"}
            </Button>
          </Field>
        </CardFooter>
      </Card>
      <Link href="/sign-up" className="text-sm text-muted-foreground hover:text-foreground">
        Do not have an account? Sign Up
      </Link>
    </main>
  )
}
