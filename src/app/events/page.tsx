"use client"

import React, { useState, useEffect } from "react"
import Image from "next/image"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import {
  Calendar,
  CalendarX2,
  Clock,
  MapPin,
  Search,
  PlusCircle,
  ExternalLink,
  Sparkles,
  CheckCircle2,
  ArrowRight
} from "lucide-react"
import { getStoredEvents, EventItem, formatStaffAuthor } from "@/lib/staff-store"

export default function EventsPage() {
  const [events, setEvents] = useState<EventItem[]>([])
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedCategory, setSelectedCategory] = useState<string>("All")
  const [registeredEvents, setRegisteredEvents] = useState<Record<string, boolean>>({})

  useEffect(() => {
    setEvents(getStoredEvents())

    const handleUpdate = () => setEvents(getStoredEvents())
    window.addEventListener("ucs-events-updated", handleUpdate)
    window.addEventListener("storage", handleUpdate)

    return () => {
      window.removeEventListener("ucs-events-updated", handleUpdate)
      window.removeEventListener("storage", handleUpdate)
    }
  }, [])

  const categories = ["All", "Workshop", "Hackathon", "Seminar", "Meetup", "Competition"]

  const filteredEvents = events.filter((evt) => {
    const matchesCategory = selectedCategory === "All" || evt.category === selectedCategory
    const matchesSearch =
      evt.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      evt.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      evt.location.toLowerCase().includes(searchQuery.toLowerCase())
    return matchesCategory && matchesSearch
  })

  const handleRegister = (id: string) => {
    setRegisteredEvents((prev) => ({ ...prev, [id]: true }))
  }

  return (
    <div className="flex flex-col min-h-screen bg-background">
      {/* Hero Section */}
      <section className="relative py-20 md:py-28 overflow-hidden bg-gradient-to-br from-primary/10 via-background to-[#FF9000]/10 border-b">
        <div
          className="absolute inset-0 z-0 opacity-[0.03]"
          style={{
            backgroundImage: "radial-gradient(circle, currentColor 1.5px, transparent 1.5px)",
            backgroundSize: "32px 32px",
          }}
        />

        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center space-y-6">
            <div className="flex items-center justify-center gap-2">
              <Badge
                variant="outline"
                className="px-4 py-1.5 rounded-full border-primary/30 bg-primary/5 backdrop-blur-sm text-xs font-medium"
              >
                ✨ UNZA Computer Science Society
              </Badge>
              <Badge className="bg-primary/20 text-primary border-primary/30 text-xs px-3 py-1 rounded-full">
                {events.length} Upcoming {events.length === 1 ? "Event" : "Events"}
              </Badge>
            </div>

            <h1 className="text-4xl md:text-6xl font-bold tracking-tight font-display">
              Upcoming <span className="bg-gradient-to-r from-primary to-[#FF9000] bg-clip-text text-transparent">Events</span> &amp; Activities
            </h1>

            <p className="text-sm md:text-base text-muted-foreground max-w-2xl mx-auto leading-relaxed">
              Stay ahead with department-approved workshops, hackathons, guest lectures, and networking circles.
              Official events posted by academic staff appear here live.
            </p>

            <div className="flex items-center justify-center gap-3 pt-2">
              <Button asChild className="rounded-full bg-primary hover:bg-primary/90 text-white text-xs px-6 shadow-md">
                <Link href="#events-list" className="flex items-center gap-1.5">
                  Browse Events
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Main Events Feed */}
      <section id="events-list" className="py-14 flex-1">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-8">
          {/* Controls: Search and Filter */}
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            {/* Search */}
            <div className="relative max-w-md w-full">
              <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search events by title, topic, or venue..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10 rounded-full h-11 bg-card border-border/70"
              />
            </div>

            {/* Category Pills */}
            <div className="flex flex-wrap items-center gap-1.5">
              {categories.map((cat) => (
                <Button
                  key={cat}
                  variant={selectedCategory === cat ? "default" : "outline"}
                  size="sm"
                  onClick={() => setSelectedCategory(cat)}
                  className="rounded-full text-xs h-8 px-3.5 font-medium"
                >
                  {cat}
                </Button>
              ))}
            </div>
          </div>

          {/* Events Grid or Empty State */}
          {filteredEvents.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredEvents.map((evt) => {
                const isRegistered = registeredEvents[evt.id]
                return (
                  <div
                    key={evt.id}
                    className="group rounded-3xl border bg-card shadow-sm hover:shadow-md hover:border-primary/40 transition-all p-6 flex flex-col justify-between space-y-5"
                  >
                    <div className="space-y-3">
                      <div className="flex items-center justify-between">
                        <Badge
                          className={`text-[10px] px-2.5 py-0.5 rounded-full font-medium ${
                            evt.category === "Hackathon"
                              ? "bg-amber-500/10 text-amber-600 dark:text-amber-400 border-amber-500/20"
                              : evt.category === "Workshop"
                              ? "bg-primary/10 text-primary border-primary/20"
                              : evt.category === "Seminar"
                              ? "bg-purple-500/10 text-purple-600 dark:text-purple-400 border-purple-500/20"
                              : "bg-muted text-foreground"
                          }`}
                        >
                          {evt.category}
                        </Badge>
                        <span className="text-[11px] font-mono text-muted-foreground">
                          {evt.date}
                        </span>
                      </div>

                      <h3 className="text-lg font-bold font-display text-foreground group-hover:text-primary transition-colors leading-snug">
                        {evt.title}
                      </h3>

                      <p className="text-xs text-muted-foreground leading-relaxed whitespace-pre-wrap break-words">
                        {evt.description}
                      </p>
                    </div>

                    <div className="space-y-4 pt-2 border-t border-border/50">
                      <div className="space-y-1 text-xs text-muted-foreground">
                        <div className="flex items-center gap-1.5">
                          <Clock className="h-3.5 w-3.5 text-primary shrink-0" />
                          <span>{evt.time}</span>
                        </div>
                        <div className="flex items-center gap-1.5">
                          <MapPin className="h-3.5 w-3.5 text-primary shrink-0" />
                          <span className="break-words">{evt.location}</span>
                        </div>
                      </div>

                      <div className="flex items-center justify-between pt-1">
                        <Button
                          size="sm"
                          onClick={() => handleRegister(evt.id)}
                          disabled={isRegistered}
                          className={`rounded-full text-xs font-semibold px-4 w-full ${
                            isRegistered
                              ? "bg-emerald-600 text-white"
                              : "bg-primary hover:bg-primary/90 text-white"
                          }`}
                        >
                          {isRegistered ? (
                            <span className="inline-flex items-center gap-1.5">
                              <CheckCircle2 className="h-3.5 w-3.5" />
                              Reserved Seat
                            </span>
                          ) : (
                            "Reserve Seat / RSVP"
                          )}
                        </Button>
                      </div>

                      {evt.postedBy && (
                        <p className="text-[10px] text-muted-foreground/75 text-center">
                          Posted by: {formatStaffAuthor(evt.postedBy)}
                        </p>
                      )}
                    </div>
                  </div>
                )
              })}
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center py-24 px-6 rounded-3xl border border-dashed border-border bg-muted/20 text-center space-y-4">
              <div className="p-5 rounded-full bg-muted/50">
                <CalendarX2 className="h-10 w-10 text-muted-foreground" />
              </div>
              <div className="space-y-1">
                <h3 className="text-xl font-semibold text-foreground">No matching events found</h3>
                <p className="text-sm text-muted-foreground max-w-sm">
                  {searchQuery || selectedCategory !== "All"
                    ? "Try adjusting your search terms or category filters."
                    : "There are currently no events posted. Staff members can log in and publish new events below."}
                </p>
              </div>
              <Button asChild size="sm" variant="outline" className="rounded-full text-xs">
                <Link href="/staff" className="flex items-center gap-1.5">
                  <PlusCircle className="h-3.5 w-3.5 text-primary" />
                  Staff: Post an Upcoming Event
                </Link>
              </Button>
            </div>
          )}
        </div>
      </section>
    </div>
  )
}
