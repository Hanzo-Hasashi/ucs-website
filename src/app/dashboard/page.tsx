"use client"

import React, { useState, useEffect } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import {
  BookOpen,
  Calendar,
  Users,
  Clock,
  Bell,
  ArrowRight,
  LogOut,
  Award,
  User,
  ShieldCheck
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { getStoredEvents, EventItem } from "@/lib/staff-store"

interface StudentUser {
  fullName: string
  email: string
  studentNumber: string
  newsletter?: boolean
}

interface Announcement {
  id?: string | number
  title: string
  content: string
}

export default function StudentDashboardPage() {
  const router = useRouter()
  const [user, setUser] = useState<StudentUser>({
    fullName: "UNZA CS Scholar",
    email: "student@cs.unza.zm",
    studentNumber: "2024-CS-0412",
    newsletter: true
  })
  const [announcements, setAnnouncements] = useState<Announcement[]>([])
  const [eventsCount, setEventsCount] = useState(0)
  const [latestEvent, setLatestEvent] = useState<EventItem | null>(null)
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
    const updateEvents = () => {
      const evts = getStoredEvents()
      setEventsCount(evts.length)
      if (evts.length > 0) {
        setLatestEvent(evts[0])
      } else {
        setLatestEvent(null)
      }
    }
    updateEvents()
    window.addEventListener("ucs-events-updated", updateEvents)
    window.addEventListener("storage", updateEvents)
    try {
      const stored = localStorage.getItem("ucs_current_user")
      if (stored) {
        const parsed = JSON.parse(stored)
        if (parsed && parsed.fullName) {
          setUser(parsed)
        }
      }
    } catch {
      // fallback to default
    }

    try {
      const storedAnnouncements = localStorage.getItem("ucs_announcements")
      if (storedAnnouncements) {
        const parsed = JSON.parse(storedAnnouncements)
        if (Array.isArray(parsed)) {
          setAnnouncements(parsed)
        }
      }
    } catch {
      // fallback to default
    }

    return () => {
      window.removeEventListener("ucs-events-updated", updateEvents)
      window.removeEventListener("storage", updateEvents)
    }
  }, [])

  const handleLogout = () => {
    try {
      localStorage.removeItem("ucs_current_user")
    } catch { }
    router.push("/join")
  }

  if (!mounted) {
    return null
  }

  return (
    <div className="flex flex-col min-h-screen bg-background">
      {/* Top Banner / Welcome Header */}
      <section className="relative pt-28 pb-12 overflow-hidden bg-gradient-to-br from-primary/10 via-background to-secondary/10 border-b">
        <div
          className="absolute inset-0 z-0 opacity-[0.03]"
          style={{
            backgroundImage: "radial-gradient(circle, currentColor 1.5px, transparent 1.5px)",
            backgroundSize: "32px 32px"
          }}
        />

        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="space-y-3">
              <div className="flex items-center gap-2">
                <Badge className="bg-primary/10 text-primary border-primary/20 text-xs px-3 py-1 rounded-full font-medium inline-flex items-center gap-1.5">
                  <ShieldCheck className="h-3.5 w-3.5" />
                  Active UCS Member
                </Badge>
                <Badge variant="outline" className="text-xs px-3 py-1 rounded-full">
                  2026/2027 Academic Session
                </Badge>
              </div>

              <h1 className="text-3xl md:text-5xl font-bold tracking-tight font-display">
                Welcome,{" "}
                <span className="bg-gradient-to-r from-primary to-[#FF9000] bg-clip-text text-transparent">
                  {user.fullName}
                </span>
                !
              </h1>

              <p className="text-xs md:text-sm text-muted-foreground flex flex-wrap items-center gap-x-4 gap-y-1">
                <span>Student ID: <strong className="text-foreground font-mono">{user.studentNumber}</strong></span>
                <span>•</span>
                <span>Program: <strong className="text-foreground">BSc Computer Science</strong></span>
                <span>•</span>
                <span>Email: <strong className="text-foreground">{user.email}</strong></span>
              </p>
            </div>

            <div className="flex items-center gap-3">
              <Button
                asChild
                className="rounded-full bg-primary hover:bg-primary/90 text-white shadow-md hover:shadow-lg transition-all"
              >
                <Link href="/past-papers" className="flex items-center gap-2">
                  <BookOpen className="h-4 w-4" />
                  Access Past Papers
                </Link>
              </Button>
              <Button
                variant="outline"
                size="icon"
                onClick={handleLogout}
                title="Log Out"
                className="rounded-full border-border hover:bg-destructive/10 hover:text-destructive hover:border-destructive/30"
              >
                <LogOut className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Main Dashboard Content */}
      <section className="py-10 flex-1">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-10">
          {/* Quick Metrics Bar */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            <Card className="rounded-2xl border bg-card shadow-sm p-5 space-y-1">
              <div className="flex items-center justify-between text-muted-foreground text-xs">
                <span>Academic Flow</span>
                <Clock className="h-4 w-4 text-primary" />
              </div>
              <p className="text-2xl font-bold font-display text-foreground">Week 06</p>
              <p className="text-[11px] text-muted-foreground">Mid-Term Assessment Phase</p>
            </Card>

            <Card className="rounded-2xl border bg-card shadow-sm p-5 space-y-1">
              <div className="flex items-center justify-between text-muted-foreground text-xs">
                <span>Available Papers</span>
                <BookOpen className="h-4 w-4 text-[#FF9000]" />
              </div>
              <p className="text-2xl font-bold font-display text-foreground">120+ Sets</p>
              <p className="text-[11px] text-muted-foreground">Years 1 - 4 & MAT Courses</p>
            </Card>

            <Card className="rounded-2xl border bg-card shadow-sm p-5 space-y-1">
              <div className="flex items-center justify-between text-muted-foreground text-xs">
                <span>Upcoming Events</span>
                <Calendar className="h-4 w-4 text-purple-500" />
              </div>
              <p className="text-2xl font-bold font-display text-foreground">3 Sessions</p>
              <p className="text-[11px] text-muted-foreground">Hackathon & AI Summit</p>
            </Card>

            <Card className="rounded-2xl border bg-card shadow-sm p-5 space-y-1">
              <div className="flex items-center justify-between text-muted-foreground text-xs">
                <span>Society Standing</span>
                <Award className="h-4 w-4 text-emerald-500" />
              </div>
              <p className="text-2xl font-bold font-display text-foreground">Verified</p>
              <p className="text-[11px] text-muted-foreground">Registered Student Member</p>
            </Card>
          </div>

          {/* Primary Action Cards Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Left 2 Cols: Main Learning & Academic Portals */}
            <div className="lg:col-span-2 space-y-8">
              {/* Society Activities & Projects */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <Card className="rounded-3xl border bg-card shadow-sm p-6 space-y-4 hover:border-primary/40 transition-all">
                  <div className="flex items-center justify-between">
                    <div className="p-3 bg-purple-500/10 text-purple-600 dark:text-purple-400 rounded-2xl w-fit">
                      <Calendar className="h-6 w-6" />
                    </div>
                    {eventsCount > 0 && (
                      <Badge variant="secondary" className="text-[10px] font-medium">
                        {eventsCount} Active {eventsCount === 1 ? "Event" : "Events"}
                      </Badge>
                    )}
                  </div>
                  <div>
                    <h3 className="font-bold text-lg">Upcoming Events</h3>
                    <p className="text-xs text-muted-foreground mt-1 leading-relaxed">
                      {latestEvent
                        ? `Next: "${latestEvent.title}" on ${latestEvent.date}.`
                        : "Register for department hackathons, industry tech talks, and weekly coding workshops."}
                    </p>
                  </div>
                  <Button asChild variant="outline" size="sm" className="rounded-full w-full text-xs">
                    <Link href="/events" className="flex items-center justify-center gap-1.5">
                      Explore Events ({eventsCount})
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                  </Button>
                </Card>

                <Card className="rounded-3xl border bg-card shadow-sm p-6 space-y-4 hover:border-primary/40 transition-all">
                  <div className="p-3 bg-[#FF9000]/10 text-[#FF9000] rounded-2xl w-fit">
                    <Users className="h-6 w-6" />
                  </div>
                  <div>
                    <h3 className="font-bold text-lg">Study Circles</h3>
                    <p className="text-xs text-muted-foreground mt-1 leading-relaxed">
                      Collaborate with peers in course study groups, peer code reviews, and exam prep sessions.
                    </p>
                  </div>
                  <Button asChild variant="outline" size="sm" className="rounded-full w-full text-xs">
                    <Link href="/past-papers" className="flex items-center justify-center gap-1.5">
                      Join Study Groups
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                  </Button>
                </Card>
              </div>

            </div>

            {/* Right Col: Student Profile & Society Feed */}
            <div className="space-y-6">
              {/* Profile Card */}
              <Card className="rounded-3xl border bg-card shadow-sm p-6 space-y-5">
                <div className="flex items-center gap-3 pb-4 border-b">
                  <div className="p-3 rounded-2xl bg-primary/10 text-primary">
                    <User className="h-6 w-6" />
                  </div>
                  <div>
                    <h3 className="font-bold text-base leading-tight">{user.fullName}</h3>
                    <p className="text-xs text-muted-foreground font-mono">{user.studentNumber}</p>
                  </div>
                </div>

                <div className="space-y-3 text-xs">
                  <div className="flex items-center justify-between py-1 border-b border-border/50">
                    <span className="text-muted-foreground">Institution</span>
                    <span className="font-semibold">University of Zambia</span>
                  </div>
                  <div className="flex items-center justify-between py-1 border-b border-border/50">
                    <span className="text-muted-foreground">School</span>
                    <span className="font-semibold">Natural Sciences</span>
                  </div>
                  <div className="flex items-center justify-between py-1 border-b border-border/50">
                    <span className="text-muted-foreground">Department</span>
                    <span className="font-semibold">Computer Science</span>
                  </div>
                  <div className="flex items-center justify-between py-1 border-b border-border/50">
                    <span className="text-muted-foreground">Membership</span>
                    <Badge variant="outline" className="text-[10px] text-emerald-600 border-emerald-500/30">
                      Active
                    </Badge>
                  </div>
                </div>

                <Button
                  variant="outline"
                  onClick={handleLogout}
                  className="w-full rounded-xl text-xs text-muted-foreground hover:text-destructive hover:border-destructive/40"
                >
                  <LogOut className="h-3.5 w-3.5 mr-1.5" />
                  Sign Out
                </Button>
              </Card>

              {/* Announcements Feed */}
              <Card className="rounded-3xl border bg-card shadow-sm p-6 space-y-4">
                <div className="flex items-center justify-between">
                  <h4 className="font-bold text-base flex items-center gap-2">
                    <Bell className="h-4 w-4 text-[#FF9000]" />
                    Announcements
                  </h4>
                  {announcements.length > 0 && (
                    <Badge variant="secondary" className="text-[10px]">
                      Live
                    </Badge>
                  )}
                </div>

                {announcements.length > 0 ? (
                  <div className="space-y-3">
                    {announcements.map((item, index) => (
                      <div
                        key={item.id ?? index}
                        className="p-3 rounded-2xl bg-muted/40 border border-border/60 space-y-1"
                      >
                        <p className="text-xs font-bold">{item.title}</p>
                        <p className="text-[11px] text-muted-foreground leading-relaxed">
                          {item.content}
                        </p>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="py-8 px-4 rounded-2xl border border-dashed border-border/70 text-center flex flex-col items-center justify-center space-y-2">
                    <div className="w-8 h-8 rounded-full bg-muted/60 flex items-center justify-center text-muted-foreground/60">
                      <Bell className="h-4 w-4" />
                    </div>
                    <p className="text-xs font-semibold text-foreground/80">No announcements yet</p>
                    <p className="text-[11px] text-muted-foreground max-w-[220px] leading-relaxed">
                      There are currently no active announcements. Updates from the Publicity Secretary will appear here.
                    </p>
                  </div>
                )}
              </Card>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
