'use client'
import React from 'react'
import { useParams, useRouter } from 'next/navigation'
import { Controller, useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import * as z from 'zod'
import { toast } from 'sonner'
import axios, { AxiosError } from 'axios'
import { verifySchema } from '@/src/schemas/verifySchema'
import { ApiResponse } from '@/src/types/ApiResponse'
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from '@/src/components/ui/card'
import { Button } from '@/src/components/ui/button'
import { Field, FieldGroup, FieldLabel, FieldError, FieldDescription } from '@/src/components/ui/field'
import { Input } from '@/src/components/ui/input'

export default function Page() {
  const params = useParams<{ username: string }>()
  const username = params.username
  const router = useRouter()
  const [isSubmitting, setIsSubmitting] = React.useState(false)

  const form = useForm<z.infer<typeof verifySchema>>({
    resolver: zodResolver(verifySchema),
    defaultValues: {
      code: '',
    },
  })

  async function onSubmit(data: z.infer<typeof verifySchema>) {
    setIsSubmitting(true)
    try {
      const response = await axios.post<ApiResponse>('/api/verify-code', {
        username,
        code: data.code,
      })
      toast('Success', {
        description: response.data.message,
        position: 'bottom-right',
        style: { '--border-radius': 'calc(var(--radius) + 4px)' } as React.CSSProperties,
      })
      router.replace('/sign-in')
    } catch (error) {
      const axiosError = error as AxiosError<ApiResponse>
      toast('Error', {
        description: axiosError?.response?.data.message ?? 'Verification failed.',
        position: 'bottom-right',
        style: { '--border-radius': 'calc(var(--radius) + 4px)' } as React.CSSProperties,
      })
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <main className="min-h-screen flex items-center justify-center p-4">
      <Card className="w-full sm:max-w-md">
        <CardHeader>
          <CardTitle>Verify your account</CardTitle>
          <CardDescription>
            Enter the 6-digit code sent to your email for&nbsp;
            <span className="font-medium">{username}</span>.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form id="verify-form" onSubmit={form.handleSubmit(onSubmit)}>
            <FieldGroup>
              <Controller
                name="code"
                control={form.control}
                render={({ field, fieldState }) => (
                  <Field data-invalid={fieldState.invalid}>
                    <FieldLabel htmlFor="verify-code">Verification code</FieldLabel>
                    <FieldDescription>Must be exactly 6 characters.</FieldDescription>
                    <Input
                      {...field}
                      id="verify-code"
                      aria-invalid={fieldState.invalid}
                      placeholder="e.g. A1B2C3"
                      maxLength={6}
                      autoComplete="one-time-code"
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
            <Button type="submit" form="verify-form" disabled={isSubmitting}>
              {isSubmitting ? 'Verifying…' : 'Verify'}
            </Button>
          </Field>
        </CardFooter>
      </Card>
    </main>
  )
}
