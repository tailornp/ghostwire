'use client'
import React from 'react'
import { zodResolver } from "@hookform/resolvers/zod"
import { Controller, useForm } from "react-hook-form"
import { toast } from "sonner"
import * as z from "zod"
import Link from "next/link"
import { useDebounceValue } from 'usehooks-ts'
import { useRouter } from 'next/navigation'
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from "@/src/components/ui/card"
import { Button } from "@/src/components/ui/button"
import { Field, FieldGroup, FieldLabel, FieldError, FieldDescription } from "@/src/components/ui/field"
import { Input } from "@/src/components/ui/input"
import { InputGroup, InputGroupTextarea, InputGroupAddon, InputGroupText } from "@/src/components/ui/input-group"
import { signupSchema } from '@/src/schemas/signupSchema';
import axios,{AxiosError} from 'axios';
import { ApiResponse } from '@/src/types/ApiResponse'

export default function Page() {
  const [userName, setUserName] = React.useState<string>("");
  const [userNameMessage, setUserNameMessage] = React.useState<string>("");
  const [loader, setLoader] = React.useState<boolean>(false);
  const [isSubmitting, setIsSubmitting] = React.useState<boolean>(false);
  const debouncedValue = useDebounceValue(userName, 500);
  const router = useRouter();

  React.useEffect(() => {
    // Here you can perform any side effects or actions based on the debounced value
    // For example, you can validate the username or check its availability
    const checkUsernameAvailability = async () => {
    if (debouncedValue) {
            setLoader(true);
            setUserNameMessage("");
            // Simulate an API call to check username availability
        try{
           const response = await axios.get(`/api/check-username?username=${debouncedValue}`);
           setUserNameMessage(response.data.message);
        }catch(error){
            const axiosMessage = error as AxiosError<ApiResponse>;
            setUserNameMessage(axiosMessage?axiosMessage.response?.data.message || "An error occurred while checking username availability.":"An unexpected error occurred.");
        }finally{
            setLoader(false);
        }
    }
    checkUsernameAvailability();
    };
  }, [debouncedValue])

  // zod implementation for form validation
  const form = useForm<z.infer<typeof signupSchema>>({
    resolver: zodResolver(signupSchema),
    defaultValues: {
      email: "",
      username: "",
      password: "",
    },
  })


  async function onSubmit(data: z.infer<typeof signupSchema>) {
    console.log(data); 
    setIsSubmitting(true);
    try{
        console.log("Submitting form with data:", data);
      const response = await axios.post<ApiResponse>('/api/sign-up', data);
      toast( "Success", {
        description: response.data.message,
      position: "bottom-right",
      classNames: {
        content: "flex flex-col gap-2",
      },
      style: {
        "--border-radius": "calc(var(--radius)  + 4px)",
      } as React.CSSProperties,
    })
    router.replace(`/verify/${userName}`);
    }catch(error){
        const axiosMessage = error as AxiosError<ApiResponse>;
        toast("Error", {
            description: axiosMessage?axiosMessage.response?.data.message || "An error occurred during sign up.":"An unexpected error occurred.",
          position: "bottom-right",
          classNames: {
            content: "flex flex-col gap-2",
          },
          style: {
            "--border-radius": "calc(var(--radius)  + 4px)",
          } as React.CSSProperties,
        });
    }finally{
      setIsSubmitting(false);
    }
  
  }
  return (
    <main className="min-h-screen flex items-center justify-center p-4">
    <Card className="w-full sm:max-w-md">
      <CardHeader>
        <CardTitle>Join Ghostwire</CardTitle>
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
              name="username"
              control={form.control}
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid}>
                  <FieldLabel htmlFor="form-rhf-demo-username">
                    Username
                  </FieldLabel>
                   <Input
                    {...field}
                    id="form-rhf-demo-username"
                    aria-invalid={fieldState.invalid}
                    placeholder="Enter your username"
                    autoComplete="off"
                    onChange={(e)=>{
                        field.onChange(e)
                        setUserName(e.target.value)
                    }}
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
                    type="password"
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
            {isSubmitting ? "Creating..." : "Create Account"}
          </Button>
        </Field>
      </CardFooter>
    </Card>
    </main>
  )
}
