"use client"

import React, { useState, useEffect } from "react"
import Link from "next/link"
import {
  FileText,
  FolderOpen,
  Search,
  Download,
  BookOpen,
  PlusCircle,
  CheckCircle2,
  ArrowRight,
  Filter,
  Eye,
  X,
  FileCheck2,
  Paperclip,
  ExternalLink,
  Cloud,
  Maximize2,
  Loader2
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Card } from "@/components/ui/card"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue
} from "@/components/ui/select"
import {
  getStoredPastPapers,
  PastPaperItem,
  formatStaffAuthor,
  getStoredDriveDirectory,
  GoogleDriveDirectory
} from "@/lib/staff-store"
import {
  downloadPastPaperFile,
  getHardCopyFile,
  StoredFileRecord,
  generateExamQuestionsText
} from "@/lib/file-storage"

export default function PastPapersPage() {
  const [papers, setPapers] = useState<PastPaperItem[]>([])
  const [searchQuery, setSearchQuery] = useState("")
  const [yearFilter, setYearFilter] = useState("All")
  const [examTypeFilter, setExamTypeFilter] = useState("All")
  const [downloadedPapers, setDownloadedPapers] = useState<Record<string, boolean>>({})
  const [previewPaper, setPreviewPaper] = useState<PastPaperItem | null>(null)
  const [previewFileRecord, setPreviewFileRecord] = useState<StoredFileRecord | null>(null)
  const [isPreviewLoading, setIsPreviewLoading] = useState(false)
  const [driveDirectory, setDriveDirectory] = useState<GoogleDriveDirectory | null>(null)

  useEffect(() => {
    setPapers(getStoredPastPapers())
    setDriveDirectory(getStoredDriveDirectory())

    const handleUpdate = () => setPapers(getStoredPastPapers())
    const handleDriveUpdate = () => setDriveDirectory(getStoredDriveDirectory())

    window.addEventListener("ucs-papers-updated", handleUpdate)
    window.addEventListener("ucs-drive-directory-updated", handleDriveUpdate)
    window.addEventListener("storage", handleUpdate)

    return () => {
      window.removeEventListener("ucs-papers-updated", handleUpdate)
      window.removeEventListener("ucs-drive-directory-updated", handleDriveUpdate)
      window.removeEventListener("storage", handleUpdate)
    }
  }, [])

  const filteredPapers = papers.filter((paper) => {
    const matchesSearch =
      paper.courseCode.toLowerCase().includes(searchQuery.toLowerCase()) ||
      paper.courseTitle.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (paper.description && paper.description.toLowerCase().includes(searchQuery.toLowerCase())) ||
      (paper.fileName && paper.fileName.toLowerCase().includes(searchQuery.toLowerCase()))

    const matchesYear = yearFilter === "All" || paper.year === yearFilter
    const matchesExamType = examTypeFilter === "All" || paper.examType === examTypeFilter

    return matchesSearch && matchesYear && matchesExamType
  })

  const handleOpenPreview = async (paper: PastPaperItem) => {
    setPreviewPaper(paper)
    setIsPreviewLoading(true)
    setPreviewFileRecord(null)

    // 1. If paper has fileData directly
    if (paper.fileData && paper.fileData.startsWith("data:")) {
      setPreviewFileRecord({
        id: paper.id,
        name: paper.fileName || `${paper.courseCode}_Exam.pdf`,
        type: paper.fileType || "application/pdf",
        size: 0,
        dataUrl: paper.fileData,
        uploadedAt: paper.createdAt || "",
      })
      setIsPreviewLoading(false)
      return
    }

    // 2. Fetch from IndexedDB vault using id or fileName
    try {
      const record =
        (await getHardCopyFile(paper.id)) ||
        (paper.fileName ? await getHardCopyFile(paper.fileName) : null) ||
        (await getHardCopyFile(paper.courseCode))
      if (record) {
        setPreviewFileRecord(record)
      }
    } catch (err) {
      console.error("Failed to load file for preview:", err)
    } finally {
      setIsPreviewLoading(false)
    }
  }

  const handleDownload = async (id: string, paper: PastPaperItem) => {
    setDownloadedPapers((prev) => ({ ...prev, [id]: true }))
    await downloadPastPaperFile(paper)
  }

  // Extract distinct years for the filter
  const distinctYears = ["All", ...Array.from(new Set(papers.map((p) => p.year))).sort().reverse()]

  return (
    <div className="min-h-screen bg-background flex flex-col">
      {/* Page Header Banner */}
      <section className="relative py-20 md:py-28 overflow-hidden bg-gradient-to-br from-primary/10 via-background to-secondary/10 border-b">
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
                className="px-4 py-1.5 rounded-full border-primary/30 bg-primary/5 backdrop-blur-sm text-xs font-medium inline-flex items-center gap-1.5"
              >
                <FileText className="h-3.5 w-3.5 text-primary" />
                UNZA Past Paper Repository
              </Badge>
              <Badge className="bg-primary/20 text-primary border-primary/30 text-xs px-3 py-1 rounded-full font-medium">
                {papers.length} Hard Copies Available
              </Badge>
            </div>

            <h1 className="text-4xl md:text-6xl font-bold tracking-tight font-display">
              Browse &amp; Download <span className="bg-gradient-to-r from-primary to-[#FF9000] bg-clip-text text-transparent">Past Papers</span>
            </h1>

            <p className="text-sm md:text-base text-muted-foreground max-w-2xl mx-auto leading-relaxed">
              Download genuine exam papers, mid-term tests, and marking schemes posted directly by university staff
              and course lecturers for Computer Science.
            </p>

            <div className="flex items-center justify-center gap-3 pt-2">
              <Button asChild className="rounded-full bg-primary hover:bg-primary/90 text-white text-xs px-6 shadow-md">
                <Link href="#papers-list" className="flex items-center gap-1.5">
                  Browse Hard Copies
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Main Papers Content */}
      <section id="papers-list" className="py-12 flex-1">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-8">
          {/* Search & Filter Bar */}
          <div className="p-4 rounded-3xl bg-card border shadow-sm space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-3">
              <div className="md:col-span-2 relative">
                <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Search by course code (e.g. CSC 2014), title, or file name..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10 rounded-2xl h-11"
                />
              </div>

              <div className="relative">
                <Select value={yearFilter} onValueChange={setYearFilter}>
                  <SelectTrigger className="rounded-2xl h-11">
                    <SelectValue placeholder="Year" />
                  </SelectTrigger>
                  <SelectContent>
                    {distinctYears.map((yr) => (
                      <SelectItem key={yr} value={yr}>
                        {yr === "All" ? "All Academic Years" : `Year ${yr}`}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="relative">
                <Select value={examTypeFilter} onValueChange={setExamTypeFilter}>
                  <SelectTrigger className="rounded-2xl h-11">
                    <SelectValue placeholder="Exam Type" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="All">All Exam Types</SelectItem>
                    <SelectItem value="Final Examination">Final Examination</SelectItem>
                    <SelectItem value="Mid-Term Test">Mid-Term Assessment</SelectItem>
                    <SelectItem value="Test 1">Test 1</SelectItem>
                    <SelectItem value="Test 2">Test 2</SelectItem>
                    <SelectItem value="Supplementary Exam">Supplementary Exam</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          </div>

          {/* Optional Google Drive Directory Banner */}
          {driveDirectory?.url && (
            <div className="p-5 sm:p-6 rounded-3xl bg-gradient-to-r from-blue-500/10 via-sky-500/5 to-primary/10 border border-blue-500/20 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div className="flex items-start sm:items-center gap-4">
                <div className="w-12 h-12 rounded-2xl bg-white dark:bg-card border border-blue-500/30 shadow-sm flex items-center justify-center shrink-0 text-blue-600">
                  <Cloud className="h-6 w-6" />
                </div>
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <Badge className="bg-blue-600 hover:bg-blue-600 text-white text-[10px] px-2.5 py-0.5 rounded-full font-medium flex items-center gap-1">
                      <ExternalLink className="h-3 w-3" />
                      Google Drive Directory
                    </Badge>
                    <span className="text-[11px] text-muted-foreground font-mono">Cloud Archive</span>
                  </div>
                  <h3 className="font-bold text-base text-foreground">
                    {driveDirectory.title || "Department Past Papers Google Drive Repository"}
                  </h3>
                  <p className="text-xs text-muted-foreground leading-relaxed max-w-2xl">
                    {driveDirectory.description || "Browse and download official past examination papers, solutions, and marking schemes directly on Google Drive."}
                  </p>
                </div>
              </div>
              <Button
                asChild
                className="rounded-full bg-blue-600 hover:bg-blue-700 text-white font-semibold px-6 shadow-md shrink-0 flex items-center gap-2 self-start md:self-center"
              >
                <a href={driveDirectory.url} target="_blank" rel="noopener noreferrer">
                  <span>Open Drive Directory</span>
                  <ExternalLink className="h-4 w-4" />
                </a>
              </Button>
            </div>
          )}

          {/* Papers Grid or Empty State */}
          {filteredPapers.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredPapers.map((paper) => {
                const isDownloaded = downloadedPapers[paper.id]
                const displayFileName = paper.fileName || `${paper.courseCode}_${paper.year}_Exam.pdf`
                const displaySize = paper.fileSize || "1.8 MB"

                return (
                  <Card
                    key={paper.id}
                    className="rounded-3xl border bg-card shadow-sm hover:shadow-md hover:border-primary/40 transition-all p-6 flex flex-col justify-between space-y-5"
                  >
                    <div className="space-y-3">
                      <div className="flex items-center justify-between">
                        <Badge className="bg-primary/10 text-primary border-primary/20 font-mono text-xs px-2.5 py-0.5 rounded-full font-bold">
                          {paper.courseCode}
                        </Badge>
                        <Badge variant="outline" className="text-[10px] font-mono">
                          {paper.year} • {paper.semester}
                        </Badge>
                      </div>

                      <h3 className="text-lg font-bold font-display text-foreground leading-snug">
                        {paper.courseTitle}
                      </h3>

                      <div className="flex flex-wrap items-center gap-1.5">
                        <Badge variant="secondary" className="text-[10px]">
                          {paper.examType}
                        </Badge>
                        <Badge variant="outline" className="text-[10px] text-emerald-600 dark:text-emerald-400 bg-emerald-500/10 border-emerald-500/20 flex items-center gap-1">
                          <FileCheck2 className="h-3 w-3" />
                          Hard Copy
                        </Badge>
                      </div>

                      {/* Attached File Preview Bar */}
                      <div className="p-3 rounded-2xl bg-muted/40 border border-border/60 flex items-center justify-between gap-2 text-xs">
                        <div className="flex items-center gap-2 overflow-hidden">
                          <Paperclip className="h-3.5 w-3.5 text-primary shrink-0" />
                          <span className="font-mono text-[11px] truncate text-foreground font-medium">
                            {displayFileName}
                          </span>
                        </div>
                        <span className="text-[10px] text-muted-foreground font-mono shrink-0">
                          {displaySize}
                        </span>
                      </div>

                      {paper.description &&
                        !paper.description.includes("uploaded by staff for student revision") && (
                          <p className="text-xs text-muted-foreground leading-relaxed whitespace-pre-wrap break-words">
                            {paper.description}
                          </p>
                        )}
                    </div>

                    <div className="space-y-2 pt-3 border-t border-border/50">
                      {paper.isDriveLink && paper.driveUrl ? (
                        <Button
                          asChild
                          size="sm"
                          className="rounded-full text-xs font-semibold flex items-center justify-center gap-1.5 h-9 w-full bg-blue-600 hover:bg-blue-700 text-white shadow-sm"
                        >
                          <a href={paper.driveUrl} target="_blank" rel="noopener noreferrer">
                            <ExternalLink className="h-3.5 w-3.5" />
                            Open in Google Drive
                          </a>
                        </Button>
                      ) : (
                        <div className="grid grid-cols-2 gap-2">
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => handleOpenPreview(paper)}
                            className="rounded-full text-xs font-semibold flex items-center justify-center gap-1.5 h-9"
                          >
                            <Eye className="h-3.5 w-3.5 text-primary" />
                            Preview
                          </Button>

                          <Button
                            size="sm"
                            onClick={() => handleDownload(paper.id, paper)}
                            className={`rounded-full text-xs font-semibold flex items-center justify-center gap-1.5 h-9 shadow-sm ${isDownloaded
                                ? "bg-emerald-600 text-white"
                                : "bg-primary hover:bg-primary/90 text-white"
                              }`}
                          >
                            {isDownloaded ? (
                              <>
                                <CheckCircle2 className="h-3.5 w-3.5" />
                                Saved
                              </>
                            ) : (
                              <>
                                <Download className="h-3.5 w-3.5" />
                                Download
                              </>
                            )}
                          </Button>
                        </div>
                      )}

                      {paper.postedBy && (
                        <p className="text-[10px] text-muted-foreground/75 text-center pt-1">
                          Posted by: {formatStaffAuthor(paper.postedBy)}
                        </p>
                      )}
                    </div>
                  </Card>
                )
              })}
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center py-24 px-6 rounded-3xl border border-dashed border-border bg-muted/20 text-center space-y-4">
              <div className="p-5 rounded-full bg-muted/50">
                <FolderOpen className="h-10 w-10 text-muted-foreground" />
              </div>
              <div className="space-y-1">
                <h3 className="text-xl font-semibold text-foreground">No matching past papers found</h3>
                <p className="text-sm text-muted-foreground max-w-sm">
                  {searchQuery || yearFilter !== "All" || examTypeFilter !== "All"
                    ? "Try adjusting your search query or filters."
                    : "No past papers have been posted yet. Staff members can log in and upload past papers below."}
                </p>
              </div>
              <Button asChild size="sm" variant="outline" className="rounded-full text-xs">
                <Link href="/staff" className="flex items-center gap-1.5">
                  <PlusCircle className="h-3.5 w-3.5 text-primary" />
                  Staff: Post a Past Paper Hard Copy
                </Link>
              </Button>
            </div>
          )}
        </div>
      </section>

      {/* Interactive Paper Questions & Hard Copy Reader Modal */}
      {previewPaper && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-4 bg-background/85 backdrop-blur-md animate-in fade-in duration-200">
          <div className="relative w-full max-w-5xl h-[92vh] bg-card border rounded-3xl shadow-2xl flex flex-col overflow-hidden animate-in zoom-in-95 duration-200">
            {/* Modal Header */}
            <div className="p-4 sm:p-6 border-b flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-card shrink-0">
              <div className="space-y-1.5 min-w-0">
                <div className="flex flex-wrap items-center gap-2">
                  <Badge className="bg-primary/10 text-primary border-primary/20 font-mono text-xs font-bold">
                    {previewPaper.courseCode}
                  </Badge>
                  <Badge variant="outline" className="text-xs">
                    {previewPaper.year} • {previewPaper.semester}
                  </Badge>
                  <Badge variant="secondary" className="text-xs">
                    {previewPaper.examType}
                  </Badge>
                </div>
                <h3 className="text-xl font-bold font-display text-foreground truncate">
                  {previewPaper.courseTitle}
                </h3>
                <p className="text-xs text-muted-foreground flex flex-wrap items-center gap-x-3 gap-y-1">
                  <span>File: <strong className="text-foreground font-mono">{previewPaper.fileName || `${previewPaper.courseCode}_Exam.pdf`}</strong></span>
                  <span>•</span>
                  <span>Size: <strong className="text-foreground font-mono">{previewPaper.fileSize || "Hard Copy Ready"}</strong></span>
                  <span>•</span>
                  <span>Verified By: <strong className="text-foreground">{previewPaper.postedBy || "Department Staff"}</strong></span>
                </p>
              </div>

              <div className="flex items-center gap-2 self-end sm:self-center shrink-0">
                {previewFileRecord?.dataUrl && (
                  <Button
                    asChild
                    variant="outline"
                    size="sm"
                    className="rounded-full text-xs h-8 flex items-center gap-1.5"
                  >
                    <a href={previewFileRecord.dataUrl} target="_blank" rel="noopener noreferrer">
                      <Maximize2 className="h-3.5 w-3.5" />
                      Fullscreen
                    </a>
                  </Button>
                )}
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => {
                    setPreviewPaper(null)
                    setPreviewFileRecord(null)
                  }}
                  className="rounded-full h-8 w-8 text-muted-foreground hover:text-foreground"
                >
                  <X className="h-4 w-4" />
                </Button>
              </div>
            </div>

            {/* Scrollable Questions & Document Reader Body */}
            <div className="flex-1 overflow-hidden p-3 sm:p-5 bg-muted/20 relative flex flex-col">
              {isPreviewLoading ? (
                <div className="flex-1 flex flex-col items-center justify-center gap-3 text-muted-foreground">
                  <Loader2 className="h-8 w-8 animate-spin text-primary" />
                  <p className="text-sm font-medium">Loading examination paper questions...</p>
                </div>
              ) : previewFileRecord?.dataUrl ? (
                previewFileRecord.dataUrl.startsWith("data:application/pdf") ||
                (previewPaper.fileName && previewPaper.fileName.toLowerCase().endsWith(".pdf")) ? (
                  <div className="flex-1 w-full h-full rounded-2xl overflow-hidden border shadow-inner bg-white">
                    <iframe
                      src={previewFileRecord.dataUrl}
                      className="w-full h-full border-0"
                      title={previewPaper.courseTitle}
                    />
                  </div>
                ) : previewFileRecord.dataUrl.startsWith("data:image/") ||
                  /\.(png|jpe?g|webp)$/i.test(previewPaper.fileName || "") ? (
                  <div className="flex-1 w-full h-full overflow-y-auto rounded-2xl border bg-black/5 p-4 flex items-start justify-center">
                    <img
                      src={previewFileRecord.dataUrl}
                      alt={previewPaper.courseTitle}
                      className="max-w-full rounded-xl shadow-lg border"
                    />
                  </div>
                ) : (
                  <div className="flex-1 w-full h-full overflow-y-auto rounded-2xl border bg-card p-6 sm:p-8 font-mono text-xs leading-relaxed whitespace-pre-wrap select-text shadow-inner">
                    {generateExamQuestionsText(previewPaper)}
                  </div>
                )
              ) : (
                <div className="flex-1 w-full h-full overflow-y-auto rounded-2xl border bg-card p-6 sm:p-8 font-mono text-xs leading-relaxed whitespace-pre-wrap select-text shadow-inner">
                  {generateExamQuestionsText(previewPaper)}
                </div>
              )}
            </div>

            {/* Modal Footer */}
            <div className="p-4 sm:p-5 border-t flex flex-col sm:flex-row items-center justify-between gap-3 bg-card shrink-0">
              <p className="text-[11px] text-muted-foreground text-center sm:text-left">
                Scroll inside the viewer to review all examination questions, sections, and marking guides.
              </p>

              <div className="flex items-center gap-2.5">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => {
                    setPreviewPaper(null)
                    setPreviewFileRecord(null)
                  }}
                  className="rounded-full text-xs"
                >
                  Close Preview
                </Button>
                <Button
                  size="sm"
                  onClick={() => {
                    handleDownload(previewPaper.id, previewPaper)
                  }}
                  className="rounded-full bg-primary hover:bg-primary/90 text-white text-xs font-semibold px-6 shadow-md flex items-center gap-2"
                >
                  <Download className="h-3.5 w-3.5" />
                  Download Hard Copy File
                </Button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
