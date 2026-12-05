"use client"

import React, { useState, useEffect } from "react"
import Link from "next/link"
import {
  Calendar,
  FileText,
  Shield,
  PlusCircle,
  Trash2,
  ExternalLink,
  LogOut,
  Sparkles,
  MapPin,
  Clock,
  BookOpen,
  CheckCircle2,
  GraduationCap,
  UploadCloud,
  FileUp,
  Download,
  Paperclip,
  X
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import Textarea from "@/components/ui/textarea"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue
} from "@/components/ui/select"
import {
  getStoredEvents,
  addEvent,
  deleteEvent,
  getStoredPastPapers,
  addPastPaper,
  deletePastPaper,
  getStaffSession,
  setStaffSession,
  clearStaffSession,
  authenticateStaff,
  getStaffDisplayName,
  formatStaffAuthor,
  getStoredDriveDirectory,
  saveDriveDirectory,
  GoogleDriveDirectory,
  EventItem,
  PastPaperItem,
  StaffUser
} from "@/lib/staff-store"
import { storeHardCopyFile, downloadPastPaperFile } from "@/lib/file-storage"

export default function StaffPortalPage() {
  const [staff, setStaff] = useState<StaffUser | null>(null)
  const [mounted, setMounted] = useState(false)

  // Login form state
  const [computerNumber, setComputerNumber] = useState("")
  const [email, setEmail] = useState("")
  const [loginError, setLoginError] = useState("")

  // Active tab
  const [activeTab, setActiveTab] = useState<"events" | "past-papers" | "manage">("events")

  // Event form state
  const [eventTitle, setEventTitle] = useState("")
  const [eventCategory, setEventCategory] = useState<EventItem["category"]>("Workshop")
  const [eventDate, setEventDate] = useState("")
  const [eventTime, setEventTime] = useState("")
  const [eventLocation, setEventLocation] = useState("")
  const [eventDescription, setEventDescription] = useState("")
  const [eventSuccess, setEventSuccess] = useState(false)

  // Multiple Past Papers upload state
  const [multipleFiles, setMultipleFiles] = useState<File[]>([])
  const [isUploading, setIsUploading] = useState(false)
  const [uploadProgress, setUploadProgress] = useState(0)
  const [paperSuccessMessage, setPaperSuccessMessage] = useState("")
  const [isDragOver, setIsDragOver] = useState(false)

  // Google Drive Directory state
  const [paperUploadMode, setPaperUploadMode] = useState<"files" | "drive">("files")
  const [driveUrl, setDriveUrl] = useState("")
  const [driveTitle, setDriveTitle] = useState("")
  const [driveDescription, setDriveDescription] = useState("")
  const [currentDriveDir, setCurrentDriveDir] = useState<GoogleDriveDirectory | null>(null)

  // Live collections
  const [events, setEvents] = useState<EventItem[]>([])
  const [pastPapers, setPastPapers] = useState<PastPaperItem[]>([])

  useEffect(() => {
    setMounted(true)
    const session = getStaffSession()
    setStaff(session)
    setEvents(getStoredEvents())
    setPastPapers(getStoredPastPapers())
    setCurrentDriveDir(getStoredDriveDirectory())

    const handleEventsUpdate = () => setEvents(getStoredEvents())
    const handlePapersUpdate = () => setPastPapers(getStoredPastPapers())
    const handleStaffUpdate = () => setStaff(getStaffSession())
    const handleDriveUpdate = () => setCurrentDriveDir(getStoredDriveDirectory())

    window.addEventListener("ucs-events-updated", handleEventsUpdate)
    window.addEventListener("ucs-papers-updated", handlePapersUpdate)
    window.addEventListener("ucs-staff-updated", handleStaffUpdate)
    window.addEventListener("ucs-drive-directory-updated", handleDriveUpdate)
    window.addEventListener("storage", handleEventsUpdate)

    return () => {
      window.removeEventListener("ucs-events-updated", handleEventsUpdate)
      window.removeEventListener("ucs-papers-updated", handlePapersUpdate)
      window.removeEventListener("ucs-staff-updated", handleStaffUpdate)
      window.removeEventListener("ucs-drive-directory-updated", handleDriveUpdate)
      window.removeEventListener("storage", handleEventsUpdate)
    }
  }, [])

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault()
    if (!computerNumber.trim() || !email.trim()) {
      setLoginError("Please enter both your staff computer number and email.")
      return
    }

    // STRICT DATABASE VALIDATION
    const authResult = authenticateStaff(computerNumber, email)
    if (!authResult.success || !authResult.staff) {
      setLoginError(authResult.error || "Access Denied: Unauthorized staff credentials.")
      return
    }

    const newStaff: StaffUser = {
      computerNumber: authResult.staff.computerNumber,
      email: authResult.staff.email,
      fullName: authResult.staff.fullName,
      role: `${authResult.staff.role} (${authResult.staff.department})`,
    }
    setStaffSession(newStaff)
    setStaff(newStaff)
    setLoginError("")
  }

  const handleLogout = () => {
    clearStaffSession()
    setStaff(null)
  }

  const handleCreateEvent = (e: React.FormEvent) => {
    e.preventDefault()
    if (!eventTitle.trim() || !eventDate.trim() || !eventLocation.trim() || !eventDescription.trim()) {
      alert("Please fill in the title, date, location, and description.")
      return
    }

    addEvent({
      title: eventTitle.trim(),
      category: eventCategory,
      date: eventDate.trim(),
      time: eventTime.trim() || "14:00 - 16:00",
      location: eventLocation.trim(),
      description: eventDescription.trim(),
      postedBy: getStaffDisplayName(staff),
    })

    setEventTitle("")
    setEventDate("")
    setEventTime("")
    setEventLocation("")
    setEventDescription("")
    setEventSuccess(true)
    setTimeout(() => setEventSuccess(false), 5000)
  }

  const parsePaperFromFileName = (fileName: string) => {
    const baseName = fileName.replace(/\.[^/.]+$/, "").trim()
    
    // Look for course codes like "CSC 2014", "CSC2014", "MAT 1110", "ICT 2110", etc.
    const codeMatch = baseName.match(/\b([A-Za-z]{2,4})\s*(\d{4})\b/i)
    const courseCode = codeMatch ? `${codeMatch[1].toUpperCase()} ${codeMatch[2]}` : "ACADEMIC"
    
    // Look for 4-digit academic year
    const yearMatch = baseName.match(/\b(20[123]\d)\b/)
    const year = yearMatch ? yearMatch[1] : new Date().getFullYear().toString()
    
    // Semester
    let semester = "Semester 1"
    if (/sem(?:ester)?\s*2/i.test(baseName) || /s2\b/i.test(baseName)) {
      semester = "Semester 2"
    } else if (/vacation/i.test(baseName)) {
      semester = "Vacation"
    }

    // Exam type
    let examType = "Final Examination"
    if (/mid[- ]?term/i.test(baseName)) {
      examType = "Mid-Term Test"
    } else if (/test\s*1/i.test(baseName)) {
      examType = "Test 1"
    } else if (/test\s*2/i.test(baseName)) {
      examType = "Test 2"
    } else if (/suppl?ementary/i.test(baseName)) {
      examType = "Supplementary Exam"
    } else if (/quiz/i.test(baseName)) {
      examType = "Quiz"
    }

    // Clean course title
    let cleanTitle = baseName
      .replace(/[_-]+/g, " ")
      .replace(/\s+/g, " ")
      .trim()
    if (!cleanTitle) cleanTitle = "Past Examination Paper"

    return {
      courseCode,
      courseTitle: cleanTitle,
      year,
      semester,
      examType,
    }
  }

  const handleFilesSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      const newFiles = Array.from(e.target.files)
      setMultipleFiles((prev) => {
        const existingNames = new Set(prev.map((f) => f.name))
        const unique = newFiles.filter((f) => !existingNames.has(f.name))
        return [...prev, ...unique]
      })
      e.target.value = ""
    }
  }

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault()
    setIsDragOver(true)
  }

  const handleDragLeave = (e: React.DragEvent) => {
    e.preventDefault()
    setIsDragOver(false)
  }

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault()
    setIsDragOver(false)
    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      const droppedFiles = Array.from(e.dataTransfer.files)
      setMultipleFiles((prev) => {
        const existingNames = new Set(prev.map((f) => f.name))
        const unique = droppedFiles.filter((f) => !existingNames.has(f.name))
        return [...prev, ...unique]
      })
    }
  }

  const handleRemoveOneFile = (index: number) => {
    setMultipleFiles((prev) => prev.filter((_, i) => i !== index))
  }

  const handleClearAllFiles = () => {
    setMultipleFiles([])
  }

  const handleUploadMultiplePastPapers = async (e: React.FormEvent) => {
    e.preventDefault()
    if (multipleFiles.length === 0) {
      alert("Please select at least one past paper file to upload.")
      return
    }

    setIsUploading(true)
    setUploadProgress(0)
    let count = 0

    for (let i = 0; i < multipleFiles.length; i++) {
      const file = multipleFiles[i]
      const sizeInKb = (file.size / 1024).toFixed(1)
      const sizeStr =
        file.size > 1024 * 1024
          ? `${(file.size / (1024 * 1024)).toFixed(2)} MB`
          : `${sizeInKb} KB`

      const parsed = parsePaperFromFileName(file.name)
      const newId = `pp-${Date.now()}-${i}-${Math.random().toString(36).slice(2, 6)}`

      let storedDataUrl = ""
      try {
        const res = await storeHardCopyFile(newId, file, file.name)
        storedDataUrl = res.dataUrl
      } catch (err) {
        console.error("Failed to store file in vault:", err)
      }

      addPastPaper({
        id: newId,
        courseCode: parsed.courseCode,
        courseTitle: parsed.courseTitle,
        year: parsed.year,
        semester: parsed.semester,
        examType: parsed.examType,
        description: "",
        fileUrl: `/papers/${parsed.courseCode.replace(/\s+/g, "_").toLowerCase()}_${parsed.year}.pdf`,
        fileName: file.name,
        fileSize: sizeStr,
        fileType: file.type || "application/pdf",
        fileData: storedDataUrl,
        hasHardCopy: true,
        postedBy: getStaffDisplayName(staff),
      })

      count++
      setUploadProgress(count)
    }

    setIsUploading(false)
    setMultipleFiles([])
    setPaperSuccessMessage(`Successfully published ${count} ${count === 1 ? "past paper" : "past papers"}! They are now live on the main screen.`)
    setTimeout(() => setPaperSuccessMessage(""), 6000)
  }

  const handleSaveDriveLink = (e: React.FormEvent) => {
    e.preventDefault()
    if (!driveUrl.trim()) {
      alert("Please enter a valid Google Drive URL.")
      return
    }

    const cleanUrl = driveUrl.trim()
    const cleanTitle = driveTitle.trim() || "Department Google Drive Past Papers Directory"
    const cleanDesc =
      driveDescription.trim() ||
      "Official cloud repository on Google Drive containing past examination papers, solutions, and departmental study material."

    const dirData: GoogleDriveDirectory = {
      url: cleanUrl,
      title: cleanTitle,
      description: cleanDesc,
      updatedAt: new Date().toISOString(),
      updatedBy: getStaffDisplayName(staff),
    }

    saveDriveDirectory(dirData)

    // Also add to past papers list as an explicit searchable directory entry
    addPastPaper({
      courseCode: "DRIVE",
      courseTitle: cleanTitle,
      year: new Date().getFullYear().toString(),
      semester: "All Semesters",
      examType: "Google Drive Directory",
      description: cleanDesc,
      isDriveLink: true,
      driveUrl: cleanUrl,
      fileName: "Google Drive Directory",
      fileSize: "Cloud Folder",
      fileType: "application/vnd.google-apps.folder",
      hasHardCopy: true,
      postedBy: getStaffDisplayName(staff),
    })

    setPaperSuccessMessage("Google Drive Directory link successfully published! It is now live on the Past Papers screen.")
    setDriveUrl("")
    setDriveTitle("")
    setDriveDescription("")
    setTimeout(() => setPaperSuccessMessage(""), 6000)
  }

  const handleRemoveDriveDir = () => {
    if (confirm("Are you sure you want to remove the Google Drive Directory link?")) {
      saveDriveDirectory(null)
      setCurrentDriveDir(null)
    }
  }

  if (!mounted) return null

  // 1. Staff Login Screen (when staff is not logged in)
  if (!staff) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-background via-muted/30 to-background flex items-center justify-center px-4 py-28">
        <div className="w-full max-w-md space-y-6">
          <div className="text-center space-y-3">
            <div className="mx-auto w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center text-primary border border-primary/20 shadow-inner">
              <Shield className="h-7 w-7" />
            </div>
            <h1 className="text-3xl font-bold tracking-tight font-display">Staff Portal</h1>
          </div>

          <Card className="rounded-3xl border shadow-xl bg-card p-6 sm:p-8 space-y-5">
            <form onSubmit={handleLogin} className="space-y-4">
              {loginError && (
                <div className="p-3.5 text-xs rounded-xl bg-destructive/10 text-destructive border border-destructive/20 font-semibold space-y-1">
                  <p className="flex items-center gap-1.5 font-bold">
                    <Shield className="h-4 w-4 shrink-0 text-destructive" />
                    Authentication Failed
                  </p>
                  <p className="font-normal text-[11px] leading-relaxed">{loginError}</p>
                </div>
              )}

              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-foreground">
                  Staff Computer Number *
                </label>
                <Input
                  placeholder="Enter staff computer number"
                  value={computerNumber}
                  onChange={(e) => setComputerNumber(e.target.value)}
                  className="rounded-xl h-11 font-mono"
                  required
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-foreground">
                  Staff Email Address *
                </label>
                <Input
                  type="email"
                  placeholder="Enter staff email address"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="rounded-xl h-11 font-mono"
                  required
                />
              </div>

              <Button
                type="submit"
                className="w-full rounded-xl h-11 bg-primary hover:bg-primary/90 text-white font-semibold text-sm shadow-md transition-all mt-2"
              >
                Sign In to Staff Portal
              </Button>
            </form>
          </Card>

          <p className="text-center text-xs text-muted-foreground">
            Looking for the student dashboard?{" "}
            <Link href="/dashboard" className="text-primary hover:underline font-semibold">
              Go to Student Dashboard
            </Link>
          </p>
        </div>
      </div>
    )
  }

  // 2. Authenticated Staff Management Portal
  return (
    <div className="min-h-screen bg-background flex flex-col">
      {/* Top Banner */}
      <section className="pt-28 pb-10 bg-gradient-to-br from-primary/10 via-background to-secondary/10 border-b">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="space-y-2">
              <div className="flex items-center gap-2">
                <Badge className="bg-primary text-white text-xs px-3 py-1 rounded-full font-medium inline-flex items-center gap-1.5">
                  <Shield className="h-3.5 w-3.5" />
                  Staff Administration
                </Badge>
                <Badge variant="outline" className="text-xs px-3 py-1 rounded-full">
                  UNZA CS Department
                </Badge>
              </div>
              <h1 className="text-3xl md:text-4xl font-bold tracking-tight font-display">
                Welcome, {staff.fullName || "Staff Member"}
              </h1>
              <p className="text-xs md:text-sm text-muted-foreground flex flex-wrap items-center gap-x-4 gap-y-1">
                <span>Computer Number: <strong className="text-foreground font-mono">{staff.computerNumber}</strong></span>
                <span>•</span>
                <span>Email: <strong className="text-foreground">{staff.email}</strong></span>
              </p>
            </div>

            <div className="flex items-center gap-3 flex-wrap">
              <Button asChild variant="outline" size="sm" className="rounded-full text-xs">
                <Link href="/events" target="_blank" className="flex items-center gap-1.5">
                  <Calendar className="h-3.5 w-3.5 text-primary" />
                  View Events Screen
                  <ExternalLink className="h-3 w-3" />
                </Link>
              </Button>
              <Button asChild variant="outline" size="sm" className="rounded-full text-xs">
                <Link href="/past-papers" target="_blank" className="flex items-center gap-1.5">
                  <FileText className="h-3.5 w-3.5 text-primary" />
                  View Past Papers Screen
                  <ExternalLink className="h-3 w-3" />
                </Link>
              </Button>
              <Button
                variant="outline"
                size="sm"
                onClick={handleLogout}
                className="rounded-full border-destructive/30 text-destructive hover:bg-destructive/10 text-xs flex items-center gap-1.5"
              >
                <LogOut className="h-3.5 w-3.5" />
                Sign Out Staff
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content Area */}
      <section className="py-10 flex-1">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-8">
          {/* Navigation Tabs */}
          <div className="flex flex-wrap items-center gap-2 p-1.5 rounded-2xl bg-muted/60 border w-fit">
            <Button
              variant={activeTab === "events" ? "default" : "ghost"}
              size="sm"
              onClick={() => setActiveTab("events")}
              className="rounded-xl text-xs font-semibold flex items-center gap-2"
            >
              <Calendar className="h-4 w-4" />
              Post Upcoming Events
            </Button>
            <Button
              variant={activeTab === "past-papers" ? "default" : "ghost"}
              size="sm"
              onClick={() => setActiveTab("past-papers")}
              className="rounded-xl text-xs font-semibold flex items-center gap-2"
            >
              <FileText className="h-4 w-4" />
              Post Past Papers
            </Button>
            <Button
              variant={activeTab === "manage" ? "default" : "ghost"}
              size="sm"
              onClick={() => setActiveTab("manage")}
              className="rounded-xl text-xs font-semibold flex items-center gap-2"
            >
              <GraduationCap className="h-4 w-4" />
              Live Posts ({events.length} Events, {pastPapers.length} Papers)
            </Button>
          </div>

          {/* TAB 1: POST UPCOMING EVENTS */}
          {activeTab === "events" && (
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              <div className="lg:col-span-2 space-y-6">
                <Card className="rounded-3xl border shadow-sm p-6 sm:p-8 space-y-6">
                  <div>
                    <h3 className="text-xl font-bold font-display flex items-center gap-2">
                      <PlusCircle className="h-5 w-5 text-primary" />
                      Post a New Upcoming Event
                    </h3>
                    <p className="text-xs text-muted-foreground mt-1">
                      Published events will immediately display on the main <strong className="text-foreground">/events</strong> screen and on student dashboard widgets.
                    </p>
                  </div>

                  {eventSuccess && (
                    <div className="p-4 rounded-2xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-600 dark:text-emerald-400 text-xs flex items-center gap-2">
                      <CheckCircle2 className="h-4 w-4 shrink-0" />
                      <span>Event successfully published! It is now live on the main <Link href="/events" className="underline font-bold">Events screen</Link>.</span>
                    </div>
                  )}

                  <form onSubmit={handleCreateEvent} className="space-y-4">
                    <div className="space-y-1.5">
                      <label className="text-xs font-semibold">Event Title *</label>
                      <Input
                        placeholder="e.g. AI & Machine Learning Workshop 2026"
                        value={eventTitle}
                        onChange={(e) => setEventTitle(e.target.value)}
                        className="rounded-xl"
                        required
                      />
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="space-y-1.5">
                        <label className="text-xs font-semibold">Event Category</label>
                        <Select
                          value={eventCategory}
                          onValueChange={(val) => setEventCategory(val as EventItem["category"])}
                        >
                          <SelectTrigger className="rounded-xl">
                            <SelectValue placeholder="Select Category" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="Workshop">Workshop</SelectItem>
                            <SelectItem value="Hackathon">Hackathon</SelectItem>
                            <SelectItem value="Seminar">Seminar</SelectItem>
                            <SelectItem value="Meetup">Meetup</SelectItem>
                            <SelectItem value="Competition">Competition</SelectItem>
                            <SelectItem value="General">General</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>

                      <div className="space-y-1.5">
                        <label className="text-xs font-semibold">Event Date *</label>
                        <Input
                          placeholder="e.g. Dec 15, 2026 or Friday, 28 Nov"
                          value={eventDate}
                          onChange={(e) => setEventDate(e.target.value)}
                          className="rounded-xl"
                          required
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="space-y-1.5">
                        <label className="text-xs font-semibold">Time</label>
                        <Input
                          placeholder="e.g. 14:00 - 16:30"
                          value={eventTime}
                          onChange={(e) => setEventTime(e.target.value)}
                          className="rounded-xl"
                        />
                      </div>

                      <div className="space-y-1.5">
                        <label className="text-xs font-semibold">Venue / Location *</label>
                        <Input
                          placeholder="e.g. CS Lab 2, Great East Road Campus"
                          value={eventLocation}
                          onChange={(e) => setEventLocation(e.target.value)}
                          className="rounded-xl"
                          required
                        />
                      </div>
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-xs font-semibold">Full Event Description *</label>
                      <Textarea
                        placeholder="Describe the agenda, who should attend, prerequisites, and what students will gain..."
                        rows={4}
                        value={eventDescription}
                        onChange={(e: React.ChangeEvent<HTMLTextAreaElement>) => setEventDescription(e.target.value)}
                        className="rounded-xl"
                        required
                      />
                    </div>

                    <Button
                      type="submit"
                      className="rounded-full bg-primary hover:bg-primary/90 text-white font-semibold px-8 shadow-md"
                    >
                      Publish Event to Main Screen
                    </Button>
                  </form>
                </Card>
              </div>

              {/* Sidebar Quick View */}
              <div className="space-y-6">
                <Card className="rounded-3xl border bg-card shadow-sm p-6 space-y-4">
                  <div className="flex items-center justify-between">
                    <h4 className="font-bold text-sm">Active Events ({events.length})</h4>
                    <Button asChild variant="ghost" size="sm" className="text-xs h-7 text-primary">
                      <Link href="/events">View Live</Link>
                    </Button>
                  </div>
                  <div className="space-y-3 max-h-[500px] overflow-y-auto pr-1">
                    {events.map((evt) => (
                      <div
                        key={evt.id}
                        className="p-3.5 rounded-2xl bg-muted/40 border border-border/60 space-y-2 text-xs"
                      >
                        <div className="flex items-center justify-between">
                          <Badge variant="secondary" className="text-[10px] font-medium">
                            {evt.category}
                          </Badge>
                          <Button
                            variant="ghost"
                            size="icon"
                            onClick={() => deleteEvent(evt.id)}
                            className="h-6 w-6 text-muted-foreground hover:text-destructive"
                            title="Delete Event"
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                          </Button>
                        </div>
                        <p className="font-bold text-foreground text-sm leading-tight">{evt.title}</p>
                        <div className="text-muted-foreground text-[11px] space-y-0.5">
                          <p className="flex items-center gap-1">
                            <Clock className="h-3 w-3 text-primary" /> {evt.date} • {evt.time}
                          </p>
                          <p className="flex items-center gap-1">
                            <MapPin className="h-3 w-3 text-primary" /> {evt.location}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </Card>
              </div>
            </div>
          )}

          {/* TAB 2: POST PAST PAPERS */}
          {activeTab === "past-papers" && (
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              <div className="lg:col-span-2 space-y-6">
                <Card className="rounded-3xl border shadow-sm p-6 sm:p-8 space-y-6">
                  <div>
                    <h3 className="text-xl font-bold font-display flex items-center gap-2">
                      <PlusCircle className="h-5 w-5 text-primary" />
                      Upload Multiple Past Papers
                    </h3>
                    <p className="text-xs text-muted-foreground mt-1">
                      Select or drag &amp; drop multiple past examination papers at once. They will immediately appear on the main <strong className="text-foreground">/past-papers</strong> screen for students to browse and download.
                    </p>
                  </div>

                  {paperSuccessMessage && (
                    <div className="p-4 rounded-2xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-600 dark:text-emerald-400 text-xs flex items-center gap-2">
                      <CheckCircle2 className="h-4 w-4 shrink-0" />
                      <span>{paperSuccessMessage} <Link href="/past-papers" className="underline font-bold">View on Past Papers screen</Link>.</span>
                    </div>
                  )}

                  {/* Mode Selector: Direct Multiple Files vs Google Drive Directory Link */}
                  <div className="flex items-center gap-2 p-1.5 rounded-2xl bg-muted/60 border w-fit">
                    <button
                      type="button"
                      onClick={() => setPaperUploadMode("files")}
                      className={`px-4 py-2 rounded-xl text-xs font-semibold transition-all flex items-center gap-2 ${
                        paperUploadMode === "files"
                          ? "bg-card text-foreground shadow-sm border border-border"
                          : "text-muted-foreground hover:text-foreground"
                      }`}
                    >
                      <UploadCloud className="h-4 w-4 text-primary" />
                      <span>Upload Files (Multiple)</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setPaperUploadMode("drive")}
                      className={`px-4 py-2 rounded-xl text-xs font-semibold transition-all flex items-center gap-2 ${
                        paperUploadMode === "drive"
                          ? "bg-card text-foreground shadow-sm border border-border"
                          : "text-muted-foreground hover:text-foreground"
                      }`}
                    >
                      <ExternalLink className="h-4 w-4 text-blue-500" />
                      <span>Google Drive Directory Link</span>
                    </button>
                  </div>

                  {paperUploadMode === "files" ? (
                    <form onSubmit={handleUploadMultiplePastPapers} className="space-y-6">
                      {/* Multi-file Drag & Drop Area */}
                      <label
                        onDragOver={handleDragOver}
                        onDragLeave={handleDragLeave}
                        onDrop={handleDrop}
                        className={`border-2 border-dashed transition-all rounded-3xl p-8 sm:p-10 flex flex-col items-center justify-center gap-3 cursor-pointer text-center group ${
                          isDragOver
                            ? "border-primary bg-primary/10 scale-[1.01]"
                            : "border-border/80 hover:border-primary/60 hover:bg-muted/30"
                        }`}
                      >
                        <input
                          type="file"
                          multiple
                          accept=".pdf,.doc,.docx,.png,.jpg,.jpeg"
                          onChange={handleFilesSelect}
                          className="hidden"
                        />
                        <div className="w-16 h-16 rounded-3xl bg-muted/70 group-hover:bg-primary/10 flex items-center justify-center text-muted-foreground group-hover:text-primary transition-all shadow-inner">
                          <UploadCloud className="h-8 w-8" />
                        </div>
                        <div className="space-y-1">
                          <p className="text-sm font-bold text-foreground">
                            Click to select multiple past papers or drag &amp; drop them here
                          </p>
                          <p className="text-xs text-muted-foreground max-w-md">
                            Select one or multiple PDF files, exam documents, or scanned papers at once.
                          </p>
                        </div>
                        <div className="flex flex-wrap items-center justify-center gap-2 pt-2">
                          <Badge variant="outline" className="text-[11px] bg-primary/5 text-primary border-primary/20">
                            Multiple Files Supported
                          </Badge>
                          <Badge variant="outline" className="text-[11px]">PDF Documents</Badge>
                          <Badge variant="outline" className="text-[11px]">Word (.docx / .doc)</Badge>
                          <Badge variant="outline" className="text-[11px]">Scanned Images</Badge>
                        </div>
                      </label>

                      {/* Queue of Selected Files */}
                      {multipleFiles.length > 0 && (
                        <div className="space-y-3 pt-2">
                          <div className="flex items-center justify-between">
                            <h4 className="text-xs font-bold text-foreground flex items-center gap-2">
                              <span>Selected Papers Ready to Upload</span>
                              <Badge className="rounded-full px-2 py-0 text-[10px] bg-primary text-white">
                                {multipleFiles.length}
                              </Badge>
                            </h4>
                            <Button
                              type="button"
                              variant="ghost"
                              size="sm"
                              onClick={handleClearAllFiles}
                              className="text-[11px] h-7 text-muted-foreground hover:text-destructive"
                            >
                              Clear All
                            </Button>
                          </div>

                          <div className="space-y-2 max-h-[360px] overflow-y-auto pr-1">
                            {multipleFiles.map((file, idx) => {
                              const parsed = parsePaperFromFileName(file.name)
                              const sizeInKb = (file.size / 1024).toFixed(1)
                              const sizeStr =
                                file.size > 1024 * 1024
                                  ? `${(file.size / (1024 * 1024)).toFixed(2)} MB`
                                  : `${sizeInKb} KB`

                              return (
                                <div
                                  key={`${file.name}-${idx}`}
                                  className="p-3.5 rounded-2xl bg-muted/40 border border-border/70 flex items-center justify-between gap-3 text-xs"
                                >
                                  <div className="flex items-center gap-3 overflow-hidden min-w-0">
                                    <div className="w-9 h-9 rounded-xl bg-primary/10 flex items-center justify-center text-primary shrink-0">
                                      <FileUp className="h-4 w-4" />
                                    </div>
                                    <div className="space-y-0.5 truncate">
                                      <p className="font-bold text-foreground truncate">{file.name}</p>
                                      <div className="flex flex-wrap items-center gap-2 text-[10px] text-muted-foreground">
                                        <span className="font-mono">{sizeStr}</span>
                                        <span>•</span>
                                        <Badge variant="outline" className="text-[9px] py-0 px-1 font-mono text-primary border-primary/30">
                                          {parsed.courseCode}
                                        </Badge>
                                        <Badge variant="outline" className="text-[9px] py-0 px-1">
                                          {parsed.year}
                                        </Badge>
                                        <Badge variant="secondary" className="text-[9px] py-0 px-1">
                                          {parsed.examType}
                                        </Badge>
                                      </div>
                                    </div>
                                  </div>
                                  <Button
                                    type="button"
                                    variant="ghost"
                                    size="icon"
                                    onClick={() => handleRemoveOneFile(idx)}
                                    className="h-7 w-7 text-muted-foreground hover:text-destructive shrink-0"
                                    title="Remove this file"
                                  >
                                    <X className="h-3.5 w-3.5" />
                                  </Button>
                                </div>
                              )
                            })}
                          </div>

                          <Button
                            type="submit"
                            disabled={isUploading}
                            className="rounded-full bg-primary hover:bg-primary/90 text-white font-semibold px-8 py-2.5 shadow-md flex items-center gap-2 mt-4"
                          >
                            <UploadCloud className="h-4 w-4" />
                            {isUploading
                              ? `Uploading ${uploadProgress} of ${multipleFiles.length}...`
                              : `Publish All ${multipleFiles.length} Past Papers to Main Screen`}
                          </Button>
                        </div>
                      )}
                    </form>
                  ) : (
                    <form onSubmit={handleSaveDriveLink} className="space-y-5">
                      <div className="p-4 rounded-2xl bg-blue-500/10 border border-blue-500/20 text-xs text-blue-700 dark:text-blue-300 space-y-1">
                        <p className="font-bold flex items-center gap-1.5">
                          <ExternalLink className="h-3.5 w-3.5" />
                          Google Drive Past Papers Directory Exception
                        </p>
                        <p className="text-[11px] leading-relaxed text-blue-900/80 dark:text-blue-200/80">
                          Provide your department or course Google Drive directory URL. It will be featured at the top of the main Past Papers screen and accessible to all students.
                        </p>
                      </div>

                      <div className="space-y-1.5">
                        <label className="text-xs font-semibold text-foreground">
                          Google Drive Folder / Directory Link *
                        </label>
                        <Input
                          type="url"
                          placeholder="https://drive.google.com/drive/folders/..."
                          value={driveUrl}
                          onChange={(e) => setDriveUrl(e.target.value)}
                          className="rounded-xl font-mono text-xs"
                          required
                        />
                      </div>

                      <div className="space-y-1.5">
                        <label className="text-xs font-semibold text-foreground">
                          Directory Title (Optional)
                        </label>
                        <Input
                          placeholder="e.g. UNZA CS Department Past Papers Google Drive Repository"
                          value={driveTitle}
                          onChange={(e) => setDriveTitle(e.target.value)}
                          className="rounded-xl text-xs"
                        />
                      </div>

                      <div className="space-y-1.5">
                        <label className="text-xs font-semibold text-foreground">
                          Directory Description or Instructions (Optional)
                        </label>
                        <Textarea
                          placeholder="e.g. Access all years of past examination papers, solutions, tests, and marking schemes across all semesters directly on Google Drive."
                          rows={3}
                          value={driveDescription}
                          onChange={(e: React.ChangeEvent<HTMLTextAreaElement>) => setDriveDescription(e.target.value)}
                          className="rounded-xl text-xs"
                        />
                      </div>

                      {currentDriveDir && (
                        <div className="p-4 rounded-2xl bg-muted/40 border border-border/80 flex items-center justify-between gap-3 text-xs">
                          <div className="space-y-0.5 min-w-0">
                            <span className="text-[10px] uppercase font-bold text-blue-600 dark:text-blue-400">Currently Active Link</span>
                            <p className="font-bold text-foreground truncate">{currentDriveDir.title || "Past Papers Drive Archive"}</p>
                            <a
                              href={currentDriveDir.url}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="text-[11px] text-primary hover:underline truncate block font-mono"
                            >
                              {currentDriveDir.url}
                            </a>
                          </div>
                          <Button
                            type="button"
                            variant="ghost"
                            size="sm"
                            onClick={handleRemoveDriveDir}
                            className="text-destructive hover:bg-destructive/10 text-xs shrink-0"
                          >
                            Remove
                          </Button>
                        </div>
                      )}

                      <Button
                        type="submit"
                        className="rounded-full bg-blue-600 hover:bg-blue-700 text-white font-semibold px-8 py-2.5 shadow-md flex items-center gap-2"
                      >
                        <ExternalLink className="h-4 w-4" />
                        Publish Google Drive Directory to Main Screen
                      </Button>
                    </form>
                  )}
                </Card>
              </div>

              {/* Sidebar Quick View */}
              <div className="space-y-6">
                <Card className="rounded-3xl border bg-card shadow-sm p-6 space-y-4">
                  <div className="flex items-center justify-between">
                    <h4 className="font-bold text-sm">Active Papers ({pastPapers.length})</h4>
                    <Button asChild variant="ghost" size="sm" className="text-xs h-7 text-primary">
                      <Link href="/past-papers">View Live</Link>
                    </Button>
                  </div>
                  <div className="space-y-3 max-h-[500px] overflow-y-auto pr-1">
                    {pastPapers.map((paper) => (
                      <div
                        key={paper.id}
                        className="p-3.5 rounded-2xl bg-muted/40 border border-border/60 space-y-2 text-xs"
                      >
                        <div className="flex items-center justify-between">
                          <span className="font-mono font-bold text-primary">{paper.courseCode}</span>
                          <Button
                            variant="ghost"
                            size="icon"
                            onClick={() => deletePastPaper(paper.id)}
                            className="h-6 w-6 text-muted-foreground hover:text-destructive"
                            title="Delete Past Paper"
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                          </Button>
                        </div>
                        <p className="font-bold text-foreground leading-tight">{paper.courseTitle}</p>
                        <div className="flex flex-wrap gap-1.5 text-[10px]">
                          <Badge variant="outline">{paper.year}</Badge>
                          <Badge variant="secondary">{paper.examType}</Badge>
                          {paper.fileSize && (
                            <Badge variant="outline" className="bg-primary/5 text-primary">
                              {paper.fileSize}
                            </Badge>
                          )}
                        </div>
                        <Button
                          type="button"
                          variant="outline"
                          size="sm"
                          onClick={() => downloadPastPaperFile(paper)}
                          className="w-full rounded-xl text-[11px] h-7 flex items-center justify-center gap-1.5 mt-1"
                        >
                          <Download className="h-3 w-3 text-primary" />
                          Test Download
                        </Button>
                      </div>
                    ))}
                  </div>
                </Card>
              </div>
            </div>
          )}

          {/* TAB 3: MANAGE POSTED ITEMS */}
          {activeTab === "manage" && (
            <div className="space-y-8">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {/* Events list */}
                <Card className="rounded-3xl border bg-card shadow-sm p-6 space-y-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="font-bold text-lg flex items-center gap-2">
                        <Calendar className="h-5 w-5 text-primary" />
                        Posted Events ({events.length})
                      </h3>
                      <p className="text-xs text-muted-foreground">Displaying on the Events screen</p>
                    </div>
                    <Button asChild size="sm" variant="outline" className="rounded-full text-xs">
                      <Link href="/events">View Page</Link>
                    </Button>
                  </div>

                  <div className="space-y-3">
                    {events.length === 0 ? (
                      <p className="text-xs text-muted-foreground py-6 text-center">No events posted yet.</p>
                    ) : (
                      events.map((evt) => (
                        <div
                          key={evt.id}
                          className="p-4 rounded-2xl bg-muted/30 border border-border/60 flex items-start justify-between gap-4"
                        >
                          <div className="space-y-1 text-xs">
                            <div className="flex items-center gap-2">
                              <Badge className="text-[10px]">{evt.category}</Badge>
                              <span className="text-muted-foreground font-mono">{evt.date}</span>
                            </div>
                            <h4 className="font-bold text-sm text-foreground">{evt.title}</h4>
                            <p className="text-muted-foreground text-[11px] whitespace-pre-wrap break-words">{evt.description}</p>
                            <p className="text-[10px] text-muted-foreground pt-1">Location: {evt.location} • {evt.time}</p>
                          </div>
                          <Button
                            variant="outline"
                            size="icon"
                            onClick={() => deleteEvent(evt.id)}
                            className="rounded-full text-destructive hover:bg-destructive/10 shrink-0"
                            title="Remove Event"
                          >
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </div>
                      ))
                    )}
                  </div>
                </Card>

                {/* Past papers list */}
                <Card className="rounded-3xl border bg-card shadow-sm p-6 space-y-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="font-bold text-lg flex items-center gap-2">
                        <FileText className="h-5 w-5 text-primary" />
                        Posted Past Papers ({pastPapers.length})
                      </h3>
                      <p className="text-xs text-muted-foreground">Displaying on the Past Papers screen</p>
                    </div>
                    <Button asChild size="sm" variant="outline" className="rounded-full text-xs">
                      <Link href="/past-papers">View Page</Link>
                    </Button>
                  </div>

                  <div className="space-y-3">
                    {pastPapers.length === 0 ? (
                      <p className="text-xs text-muted-foreground py-6 text-center">No past papers posted yet.</p>
                    ) : (
                      pastPapers.map((paper) => (
                        <div
                          key={paper.id}
                          className="p-4 rounded-2xl bg-muted/30 border border-border/60 flex items-start justify-between gap-4"
                        >
                          <div className="space-y-1 text-xs">
                            <div className="flex items-center gap-2">
                              <span className="font-mono font-bold text-primary">{paper.courseCode}</span>
                              <Badge variant="outline" className="text-[10px]">{paper.year}</Badge>
                              <Badge variant="secondary" className="text-[10px]">{paper.examType}</Badge>
                            </div>
                            <h4 className="font-bold text-sm text-foreground">{paper.courseTitle}</h4>
                            <p className="text-muted-foreground text-[11px] line-clamp-2">{paper.description}</p>
                            <p className="text-[10px] text-muted-foreground pt-1">Semester: {paper.semester}</p>
                          </div>
                          <Button
                            variant="outline"
                            size="icon"
                            onClick={() => deletePastPaper(paper.id)}
                            className="rounded-full text-destructive hover:bg-destructive/10 shrink-0"
                            title="Remove Past Paper"
                          >
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </div>
                      ))
                    )}
                  </div>
                </Card>
              </div>
            </div>
          )}
        </div>
      </section>
    </div>
  )
}
