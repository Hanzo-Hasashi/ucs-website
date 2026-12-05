"use client"

import React, { useState } from "react"
import { useRouter } from "next/navigation"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { GraduationCap, ArrowRight, LogIn } from "lucide-react"

export default function LoginPage() {
  const router = useRouter()
  const [studentNumber, setStudentNumber] = useState("")
  const [email, setEmail] = useState("")

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    try {
      const stored = localStorage.getItem("ucs_current_user")
      let name = "UNZA CS Student"
      if (stored) {
        try {
          const parsed = JSON.parse(stored)
          if (parsed.fullName) name = parsed.fullName
        } catch {}
      }
      localStorage.setItem(
        "ucs_current_user",
        JSON.stringify({
          fullName: name,
          email: email || "student@cs.unza.zm",
          studentNumber: studentNumber || "20240412",
          newsletter: true,
        })
      )
    } catch {}

    // Direct student straight to the dashboard
    router.push("/dashboard")
  }

  return (
    <section className="min-h-screen py-24 md:py-32 bg-gradient-to-b from-background via-muted/30 to-background flex items-center justify-center">
      <div className="mx-auto max-w-md w-full px-4 sm:px-6">
        <div className="text-center space-y-3 mb-8">
          <div className="mx-auto w-12 h-12 rounded-2xl bg-primary/10 flex items-center justify-center text-primary mb-2">
            <GraduationCap className="h-6 w-6" />
          </div>
          <h1 className="text-3xl font-bold font-display">Student Portal Log In</h1>
          <p className="text-sm text-muted-foreground">
            Sign in to access your dashboard, past papers, and UNZA CS society resources.
          </p>
        </div>

        <div className="bg-card border shadow-xl rounded-3xl p-6 sm:p-8">
          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-foreground">
                Student Computer Number *
              </label>
              <Input
                required
                placeholder="e.g. 20240412"
                value={studentNumber}
                onChange={(e) => setStudentNumber(e.target.value)}
                className="rounded-xl text-sm"
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-foreground">
                Student / Institutional Email *
              </label>
              <Input
                required
                type="email"
                placeholder="student@cs.unza.zm"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="rounded-xl text-sm"
              />
            </div>

            <Button
              type="submit"
              className="w-full rounded-full bg-primary hover:bg-primary/90 text-white font-semibold h-11 text-sm shadow-md"
            >
              <LogIn className="h-4 w-4 mr-2" />
              Log In to Dashboard
            </Button>
          </form>

          <div className="mt-6 pt-6 border-t text-center">
            <p className="text-xs text-muted-foreground">
              Don&apos;t have a member account yet?{" "}
              <Link href="/join" className="text-primary font-semibold hover:underline inline-flex items-center gap-1">
                Register here <ArrowRight className="h-3 w-3" />
              </Link>
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
