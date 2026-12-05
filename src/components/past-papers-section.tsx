"use client"

import React from "react"
import Link from "next/link"
import {
  FileText,
  ArrowRight,
  Flame
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent } from "@/components/ui/card"

export function PastPapersSection() {
  const featuredCourses = [
    {
      code: "CSC 1110",
      title: "Intro to Computer Science",
      level: "Year 1",
      papersCount: 8,
      popularTopics: "Python, Recursion, Number Systems",
      color: "from-blue-500/10 to-transparent",
      badgeClass: "bg-blue-500/10 text-blue-600 dark:text-blue-400 border-blue-500/20"
    },
    {
      code: "CSC 2014",
      title: "Data Structures & Algorithms",
      level: "Year 2",
      papersCount: 12,
      popularTopics: "AVL Trees, Dijkstra, Dynamic Programming",
      color: "from-primary/10 to-transparent",
      badgeClass: "bg-primary/10 text-primary border-primary/20"
    },
    {
      code: "CSC 3110",
      title: "Database Management Systems",
      level: "Year 3",
      papersCount: 10,
      popularTopics: "Normalization, Complex SQL, 2PL Concurrency",
      color: "from-[#FF9000]/10 to-transparent",
      badgeClass: "bg-amber-500/10 text-amber-600 dark:text-amber-400 border-amber-500/20"
    },
    {
      code: "CSC 3220",
      title: "Operating Systems",
      level: "Year 3",
      papersCount: 9,
      popularTopics: "CPU Scheduling, Banker's Algorithm, POSIX",
      color: "from-emerald-500/10 to-transparent",
      badgeClass: "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-500/20"
    }
  ]

  const flowMilestones = [
    {
      phase: "Week 1 - 4",
      title: "Orientation & Quizzes",
      desc: "Course syllabi, lecture notes & initial assessment practice."
    },
    {
      phase: "Week 5 - 8",
      title: "Mid-Term Test 1 Prep",
      desc: "Past tests to prepare for first continuous assessment marks."
    },
    {
      phase: "Week 9 - 12",
      title: "Test 2 & Practical Labs",
      desc: "Coding practical exams, lab exercises & group tests."
    },
    {
      phase: "Week 13 - 16",
      title: "Final University Exams",
      desc: "Official 3-hour exam papers with verified marking schemes."
    }
  ]

  return (
    <section className="py-16 md:py-24 relative overflow-hidden bg-gradient-to-b from-background via-muted/20 to-background border-t">
      {/* Background accents */}
      <div
        className="absolute inset-0 opacity-[0.03] pointer-events-none"
        style={{
          backgroundImage: "radial-gradient(circle, currentColor 1px, transparent 1px)",
          backgroundSize: "28px 28px"
        }}
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">

        {/* Semester Flow Timeline Banner */}
        <div className="p-6 md:p-8 rounded-3xl bg-card border shadow-sm mb-12">
          <div className="flex items-center gap-2 mb-6">
            <Flame className="h-5 w-5 text-[#FF9000]" />
            <h3 className="text-lg md:text-xl font-bold font-display">
              Structured Study Timeline
            </h3>
            <span className="text-xs text-muted-foreground ml-auto hidden sm:inline-block">
              Aligned with UNZA Academic Calendar
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {flowMilestones.map((milestone, idx) => (
              <div
                key={idx}
                className="relative p-4 rounded-2xl bg-muted/30 border border-border/60 hover:border-primary/40 transition-colors"
              >
                <div className="text-[11px] font-bold uppercase tracking-wider text-primary mb-1">
                  {milestone.phase}
                </div>
                <h4 className="font-bold text-sm text-foreground mb-1">
                  {milestone.title}
                </h4>
                <p className="text-xs text-muted-foreground leading-relaxed">
                  {milestone.desc}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Featured Course Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {featuredCourses.map((course) => (
            <Card
              key={course.code}
              className="group rounded-3xl border bg-card hover:shadow-xl transition-all duration-300 hover:border-primary/50 overflow-hidden flex flex-col justify-between"
            >
              <div className={`p-6 bg-gradient-to-br ${course.color}`}>
                <div className="flex items-center justify-between mb-3">
                  <Badge variant="outline" className={`text-xs font-mono font-bold ${course.badgeClass}`}>
                    {course.code}
                  </Badge>
                  <span className="text-xs font-medium text-muted-foreground">
                    {course.level}
                  </span>
                </div>
                <h4 className="text-base font-bold group-hover:text-primary transition-colors leading-snug">
                  {course.title}
                </h4>
                <p className="text-xs text-muted-foreground mt-2 line-clamp-1">
                  Focus: {course.popularTopics}
                </p>
              </div>

              <CardContent className="p-6 pt-3 border-t bg-muted/10 flex items-center justify-between">
                <span className="text-xs font-semibold text-muted-foreground flex items-center gap-1.5">
                  <FileText className="h-3.5 w-3.5 text-primary" />
                  {course.papersCount} Papers Available
                </span>
                <Button
                  asChild
                  variant="ghost"
                  size="sm"
                  className="rounded-full text-xs text-primary hover:text-primary hover:bg-primary/10 -mr-2"
                >
                  <Link href={`/past-papers?q=${course.code}`}>
                    View Papers
                    <ArrowRight className="h-3 w-3 ml-1" />
                  </Link>
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Bottom Banner Call to Action */}
        <div className="mt-12 p-6 md:p-8 rounded-3xl bg-gradient-to-r from-primary/10 via-primary/5 to-secondary/10 border flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="space-y-1 text-center sm:text-left">
            <h4 className="text-lg md:text-xl font-bold font-display">
              Have past papers or solution notes to share?
            </h4>
            <p className="text-sm text-muted-foreground">
              Support other students by submitting past tests, exam scripts, or marking keys.
            </p>
          </div>
          <Button
            asChild
            className="rounded-full bg-primary hover:bg-primary/90 text-white px-6 font-semibold shadow-md whitespace-nowrap"
          >
            <Link href="/past-papers">
              Access Papers Hub
              <ArrowRight className="h-4 w-4 ml-2" />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  )
}
