"use client"

import React, { useState } from "react"
import { useRouter } from "next/navigation"
import { zodResolver } from "@hookform/resolvers/zod"
import { useForm } from "react-hook-form"
import * as z from "zod"
import { Button } from "@/components/ui/button"
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form"
import { Input } from "@/components/ui/input"
import { Checkbox } from "@/components/ui/checkbox"
import { ArrowRight, GraduationCap, LogIn, UserPlus } from "lucide-react"

const registerSchema = z.object({
  fullName: z.string().min(2, {
    message: "Full name must be at least 2 characters.",
  }),
  email: z.string().email({
    message: "Please enter a valid email address.",
  }),
  studentNumber: z.string().min(6, {
    message: "Student number must be at least 6 characters.",
  }),
  newsletter: z.boolean().default(false),
})

const loginSchema = z.object({
  studentNumber: z.string().min(6, {
    message: "Please enter a valid UNZA student number.",
  }),
  email: z.string().email({
    message: "Please enter a valid email address.",
  }),
})

export default function JoinOrLoginPage() {
  const router = useRouter()
  const [mode, setMode] = useState<"login" | "register">("login")

  const registerForm = useForm<z.infer<typeof registerSchema>>({
    resolver: zodResolver(registerSchema),
    defaultValues: {
      fullName: "",
      email: "",
      studentNumber: "",
      newsletter: false,
    },
  })

  const loginForm = useForm<z.infer<typeof loginSchema>>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      studentNumber: "",
      email: "",
    },
  })

  function onRegisterSubmit(values: z.infer<typeof registerSchema>) {
    try {
      localStorage.setItem("ucs_current_user", JSON.stringify(values))
    } catch { }
    // Directly direct student to the dashboard
    router.push("/dashboard")
  }

  function onLoginSubmit(values: z.infer<typeof loginSchema>) {
    try {
      const stored = localStorage.getItem("ucs_current_user")
      let name = "UNZA CS Student"
      if (stored) {
        try {
          const parsed = JSON.parse(stored)
          if (parsed.fullName) name = parsed.fullName
        } catch { }
      }
      localStorage.setItem(
        "ucs_current_user",
        JSON.stringify({
          fullName: name,
          email: values.email,
          studentNumber: values.studentNumber,
          newsletter: true,
        })
      )
    } catch { }
    // Directly direct student to the dashboard
    router.push("/dashboard")
  }

  return (
    <section className="min-h-screen py-24 md:py-32 bg-gradient-to-b from-background via-muted/30 to-background flex items-center justify-center">
      <div className="mx-auto max-w-md w-full px-4 sm:px-6">
        <div className="text-center space-y-3 mb-8">
          <div className="mx-auto w-12 h-12 rounded-2xl bg-primary/10 flex items-center justify-center text-primary mb-2">
            <GraduationCap className="h-6 w-6" />
          </div>
          <h1 className="text-3xl font-bold font-display">
            {mode === "login" ? "Student Portal Log In" : "Join Our Society"}
          </h1>
          <p className="text-sm text-muted-foreground">
            {mode === "login"
              ? "Enter your credentials to access your dashboard, past papers, and study materials"
              : "Register as an official member of the UNZA Computer Science Society"}
          </p>

          {/* Toggle between Login and Register */}
          <div className="flex p-1 bg-muted rounded-2xl border border-border/60 max-w-xs mx-auto mt-4">
            <button
              type="button"
              onClick={() => setMode("login")}
              className={`flex-1 py-2 text-xs font-semibold rounded-xl transition-all flex items-center justify-center gap-1.5 ${mode === "login"
                ? "bg-card text-foreground shadow-sm"
                : "text-muted-foreground hover:text-foreground"
                }`}
            >
              <LogIn className="h-3.5 w-3.5" />
              Log In
            </button>
            <button
              type="button"
              onClick={() => setMode("register")}
              className={`flex-1 py-2 text-xs font-semibold rounded-xl transition-all flex items-center justify-center gap-1.5 ${mode === "register"
                ? "bg-card text-foreground shadow-sm"
                : "text-muted-foreground hover:text-foreground"
                }`}
            >
              <UserPlus className="h-3.5 w-3.5" />
              Sign Up
            </button>
          </div>
        </div>

        <div className="bg-card border shadow-xl rounded-3xl p-6 sm:p-8">
          {mode === "login" ? (
            /* Student Login Form */
            <Form {...loginForm}>
              <form onSubmit={loginForm.handleSubmit(onLoginSubmit)} className="space-y-5">
                <FormField
                  control={loginForm.control}
                  name="studentNumber"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-xs font-semibold">Student Computer Number</FormLabel>
                      <FormControl>
                        <Input placeholder="e.g. 20240412" className="rounded-xl text-sm" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={loginForm.control}
                  name="email"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-xs font-semibold">Student / CS Email</FormLabel>
                      <FormControl>
                        <Input
                          type="email"
                          placeholder="student@cs.unza.zm"
                          className="rounded-xl text-sm"
                          {...field}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <Button
                  type="submit"
                  className="w-full rounded-full bg-primary hover:bg-primary/90 text-white font-semibold h-11 text-sm shadow-md"
                >
                  Log In to Dashboard
                  <ArrowRight className="h-4 w-4 ml-2" />
                </Button>
              </form>
            </Form>
          ) : (
            /* Register Form */
            <Form {...registerForm}>
              <form onSubmit={registerForm.handleSubmit(onRegisterSubmit)} className="space-y-5">
                <FormField
                  control={registerForm.control}
                  name="fullName"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-xs font-semibold">Full Name</FormLabel>
                      <FormControl>
                        <Input placeholder="e.g. Mwelwa Tembo" className="rounded-xl text-sm" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={registerForm.control}
                  name="email"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-xs font-semibold">Email Address</FormLabel>
                      <FormControl>
                        <Input
                          type="email"
                          placeholder="student@cs.unza.zm"
                          className="rounded-xl text-sm"
                          {...field}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={registerForm.control}
                  name="studentNumber"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-xs font-semibold">Student Computer Number</FormLabel>
                      <FormControl>
                        <Input placeholder="e.g. 20240412" className="rounded-xl text-sm" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={registerForm.control}
                  name="newsletter"
                  render={({ field }) => (
                    <FormItem className="flex flex-row items-start space-x-3 space-y-0 pt-1">
                      <FormControl>
                        <Checkbox checked={field.value} onCheckedChange={field.onChange} />
                      </FormControl>
                      <div className="space-y-0.5 leading-none">
                        <FormLabel className="text-xs font-medium cursor-pointer">
                          Subscribe to society updates
                        </FormLabel>
                        <FormDescription className="text-[11px]">
                          Get revision alerts and event invitations
                        </FormDescription>
                      </div>
                    </FormItem>
                  )}
                />

                <Button
                  type="submit"
                  className="w-full rounded-full bg-primary hover:bg-primary/90 text-white font-semibold h-11 text-sm shadow-md"
                >
                  Complete Registration & Open Dashboard
                  <ArrowRight className="h-4 w-4 ml-2" />
                </Button>
              </form>
            </Form>
          )}

          <div className="mt-6 pt-6 border-t text-center">
            <p className="text-xs text-muted-foreground">
              {mode === "login" ? (
                <>
                  First time here?{" "}
                  <button
                    type="button"
                    onClick={() => setMode("register")}
                    className="text-primary font-semibold hover:underline"
                  >
                    Register as a new member
                  </button>
                </>
              ) : (
                <>
                  Already registered?{" "}
                  <button
                    type="button"
                    onClick={() => setMode("login")}
                    className="text-primary font-semibold hover:underline"
                  >
                    Log into your dashboard
                  </button>
                </>
              )}
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
