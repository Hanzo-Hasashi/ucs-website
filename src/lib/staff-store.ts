export interface EventItem {
  id: string
  title: string
  date: string
  time: string
  location: string
  category: "Workshop" | "Hackathon" | "Seminar" | "Meetup" | "Competition" | "General"
  description: string
  fileName?: string
  fileSize?: string
  fileType?: string
  fileData?: string
  hasHardCopy?: boolean
  postedBy?: string
  createdAt?: string
}

export interface PastPaperItem {
  id: string
  courseCode: string
  courseTitle: string
  year: string
  semester: string
  examType: string
  description?: string
  fileUrl?: string
  fileName?: string
  fileSize?: string
  fileType?: string
  fileData?: string
  hasHardCopy?: boolean
  isDriveLink?: boolean
  driveUrl?: string
  postedBy?: string
  createdAt?: string
}

export interface StaffUser {
  computerNumber: string
  email: string
  fullName?: string
  role?: string
}




const EVENTS_KEY = "ucs_events"
const PAST_PAPERS_KEY = "ucs_past_papers"
const STAFF_KEY = "ucs_current_staff"

const DEFAULT_FAKE_EVENT_IDS = new Set(["evt-1", "evt-2", "evt-3"])

export function getStoredEvents(): EventItem[] {
  if (typeof window === "undefined") return []
  try {
    const raw = localStorage.getItem(EVENTS_KEY)
    if (!raw) {
      return []
    }
    const parsed = JSON.parse(raw)
    if (!Array.isArray(parsed)) return []
    let hasMigration = false
    const migrated: EventItem[] = []
    for (const item of parsed as EventItem[]) {
      // Strip out the auto-inserted fake/demo events
      if (
        DEFAULT_FAKE_EVENT_IDS.has(item.id) ||
        item.postedBy === "Staff / Department Administrator"
      ) {
        hasMigration = true
        continue
      }
      if (item.postedBy) {
        const formatted = formatStaffAuthor(item.postedBy)
        if (formatted !== item.postedBy) {
          hasMigration = true
          migrated.push({ ...item, postedBy: formatted })
          continue
        }
      }
      migrated.push(item)
    }
    if (hasMigration) {
      localStorage.setItem(EVENTS_KEY, JSON.stringify(migrated))
    }
    return migrated
  } catch {
    return []
  }
}

export function saveEvents(events: EventItem[]) {
  if (typeof window === "undefined") return
  try {
    localStorage.setItem(EVENTS_KEY, JSON.stringify(events))
    window.dispatchEvent(new Event("ucs-events-updated"))
  } catch (err) {
    console.error("Failed to save events:", err)
  }
}

export function addEvent(item: Omit<EventItem, "id" | "createdAt">): EventItem {
  const current = getStoredEvents()
  const newEvent: EventItem = {
    ...item,
    postedBy: formatStaffAuthor(item.postedBy),
    id: `evt-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
    createdAt: new Date().toISOString(),
  }
  const updated = [newEvent, ...current]
  saveEvents(updated)
  return newEvent
}

export function deleteEvent(id: string) {
  const current = getStoredEvents()
  const updated = current.filter((e) => e.id !== id)
  saveEvents(updated)
}

const DEFAULT_FAKE_PAPER_IDS = new Set(["pp-1", "pp-2", "pp-3", "pp-4"])

export function getStoredPastPapers(): PastPaperItem[] {
  if (typeof window === "undefined") return []
  try {
    const raw = localStorage.getItem(PAST_PAPERS_KEY)
    if (!raw) {
      return []
    }
    const parsed = JSON.parse(raw)
    if (!Array.isArray(parsed)) return []
    let hasMigration = false
    const migrated: PastPaperItem[] = []
    for (const item of parsed as PastPaperItem[]) {
      // Strip out the auto-inserted fake/demo papers
      if (
        DEFAULT_FAKE_PAPER_IDS.has(item.id) ||
        item.postedBy === "Staff / Department Administrator"
      ) {
        hasMigration = true
        continue
      }
      let updatedItem = item
      if (item.postedBy) {
        const formatted = formatStaffAuthor(item.postedBy)
        if (formatted !== item.postedBy) {
          hasMigration = true
          updatedItem = { ...updatedItem, postedBy: formatted }
        }
      }
      if (
        item.description &&
        /Official past paper \([^)]+\) uploaded by staff for student revision/i.test(item.description)
      ) {
        hasMigration = true
        updatedItem = { ...updatedItem, description: "" }
      }
      migrated.push(updatedItem)
    }
    if (hasMigration) {
      localStorage.setItem(PAST_PAPERS_KEY, JSON.stringify(migrated))
    }
    return migrated
  } catch {
    return []
  }
}

export function savePastPapers(papers: PastPaperItem[]) {
  if (typeof window === "undefined") return
  try {
    localStorage.setItem(PAST_PAPERS_KEY, JSON.stringify(papers))
    window.dispatchEvent(new Event("ucs-papers-updated"))
  } catch (err) {
    console.error("Failed to save past papers:", err)
  }
}

export function addPastPaper(item: Omit<PastPaperItem, "id" | "createdAt"> & { id?: string }): PastPaperItem {
  const current = getStoredPastPapers()
  const paperId = item.id || `pp-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`
  const newPaper: PastPaperItem = {
    ...item,
    id: paperId,
    postedBy: formatStaffAuthor(item.postedBy),
    createdAt: new Date().toISOString(),
  }
  const updated = [newPaper, ...current]
  savePastPapers(updated)
  return newPaper
}

export function deletePastPaper(id: string) {
  const current = getStoredPastPapers()
  const updated = current.filter((p) => p.id !== id)
  savePastPapers(updated)
}

export interface StaffCredential {
  computerNumber: string
  email: string
  fullName: string
  department: string
  role: string
}

/**
 * STRICT AUTHORIZED STAFF DATABASE
 * Only these 6 credentials are permitted to log in to the Staff Portal.
 * Any other credential will be strictly denied.
 */
export const AUTHORIZED_STAFF_DATABASE: StaffCredential[] = [
  {
    computerNumber: "2023021197",
    email: "jimmy.sakala949@cs.unza.zm",
    fullName: "Jimmy Sakala",
    department: "Computer Science",
    role: "Staff Administrator",
  },
  {
    computerNumber: "2023051088",
    email: "lunguabigail4@cs.unza.zm",
    fullName: "Abigail Lungu",
    department: "Computer Science",
    role: "Staff Administrator",
  },
  {
    computerNumber: "2023080126",
    email: "nakakena.saasa@cs.unza.zm",
    fullName: "Nakakena Saasa",
    department: "Computer Science",
    role: "Staff Administrator",
  },
  {
    computerNumber: "2023046254",
    email: "chris.mulemfwe@cs.unza.zm",
    fullName: "Chris Mulemfwe",
    department: "Computer Science",
    role: "Staff Administrator",
  },
  {
    computerNumber: "2023036305",
    email: "daviessaina.kalepa@cs.unza.zm",
    fullName: "Davies Saina Kalepa",
    department: "Computer Science",
    role: "Staff Administrator",
  },
  {
    computerNumber: "2023068789",
    email: "benaiah.kalila@cs.unza.zm",
    fullName: "Benaiah Kalila",
    department: "Computer Science",
    role: "Staff Administrator",
  },
  {
    computerNumber: "2023082170",
    email: "lubasi.sitakamali@cs.unza.zm",
    fullName: "Lubasi Sitakamali",
    department: "Computer Science",
    role: "Staff Administrator",
  },
  {
    computerNumber: "2023070724",
    email: "robert.musomela@cs.unza.zm",
    fullName: "Robert Musomela",
    department: "Computer Science",
    role: "Staff Administrator",
  },
  {
    computerNumber: "2024045065",
    email: "sunganani.lunensu@cs.unza.zm",
    fullName: "Sunganani Lunensu",
    department: "Computer Science",
    role: "Staff Administrator",
  },
  {
    computerNumber: "2024154336",
    email: "raphaelsaasa@cs.unza.zm",
    fullName: "Raphael Saasa",
    department: "Computer Science",
    role: "Staff Administrator",
  },
]

export function authenticateStaff(
  computerNumber: string,
  email: string
): { success: boolean; staff?: StaffCredential; error?: string } {
  const cleanCompNum = computerNumber.trim().toLowerCase()
  const cleanEmail = email.trim().toLowerCase()

  if (!cleanCompNum || !cleanEmail) {
    return {
      success: false,
      error: "Access Denied: Please enter both computer number and email.",
    }
  }

  // Exact match against authorized staff database
  const match = AUTHORIZED_STAFF_DATABASE.find(
    (s) =>
      s.computerNumber.toLowerCase() === cleanCompNum &&
      s.email.toLowerCase() === cleanEmail
  )

  if (!match) {
    // Check if computer number exists but email does not match
    const compNumExists = AUTHORIZED_STAFF_DATABASE.some(
      (s) => s.computerNumber.toLowerCase() === cleanCompNum
    )
    if (compNumExists) {
      return {
        success: false,
        error: "Access Denied: The provided email does not match this staff computer number.",
      }
    }
    return {
      success: false,
      error: "Access Denied: Unauthorized credentials. Only registered department staff are permitted to access this portal.",
    }
  }

  return {
    success: true,
    staff: match,
  }
}

export function getStaffRealName(computerNumberOrAuthor?: string): string | null {
  if (!computerNumberOrAuthor) return null
  const clean = computerNumberOrAuthor.trim()

  // Match "Staff (2023021197)" or similar
  const matchParen = clean.match(/^Staff\s*\(([^)]+)\)$/i)
  const candidate = matchParen ? matchParen[1].trim() : clean

  const match = AUTHORIZED_STAFF_DATABASE.find(
    (s) =>
      s.computerNumber.toLowerCase() === candidate.toLowerCase() ||
      s.email.toLowerCase() === candidate.toLowerCase() ||
      s.fullName.toLowerCase() === candidate.toLowerCase()
  )
  return match ? match.fullName : null
}

export function formatStaffAuthor(postedBy?: string): string {
  if (!postedBy) return "Department Staff"
  const clean = postedBy.trim()

  // Match "Staff (2023021197)" or "Staff (Abc Def)"
  const matchParen = clean.match(/^Staff\s*\(([^)]+)\)$/i)
  if (matchParen) {
    const inner = matchParen[1].trim()
    const realName = getStaffRealName(inner)
    if (realName) {
      return `Staff (${realName})`
    }
    return `Staff (${inner})`
  }

  // If raw computer number, email, or name
  const realName = getStaffRealName(clean)
  if (realName) {
    return `Staff (${realName})`
  }

  return clean
}

export function getStaffDisplayName(staffUser?: StaffUser | null): string {
  if (!staffUser) return "Department Staff"
  if (staffUser.fullName) return `Staff (${staffUser.fullName})`
  const realName = getStaffRealName(staffUser.computerNumber) || getStaffRealName(staffUser.email)
  if (realName) return `Staff (${realName})`
  return "Department Staff"
}

export function getStaffSession(): StaffUser | null {
  if (typeof window === "undefined") return null
  try {
    const raw = localStorage.getItem(STAFF_KEY)
    if (!raw) return null
    const parsed: StaffUser = JSON.parse(raw)
    // Strict database validation: must match one of the authorized credentials!
    const matchedStaff = AUTHORIZED_STAFF_DATABASE.find(
      (s) =>
        s.computerNumber.toLowerCase() === parsed.computerNumber.toLowerCase() &&
        s.email.toLowerCase() === parsed.email.toLowerCase()
    )
    if (!matchedStaff) {
      localStorage.removeItem(STAFF_KEY)
      return null
    }
    return {
      ...parsed,
      fullName: matchedStaff.fullName,
      role: parsed.role || `${matchedStaff.role} (${matchedStaff.department})`,
    }
  } catch {
    return null
  }
}

export function setStaffSession(user: StaffUser) {
  if (typeof window === "undefined") return
  try {
    localStorage.setItem(STAFF_KEY, JSON.stringify(user))
    window.dispatchEvent(new Event("ucs-staff-updated"))
  } catch (err) {
    console.error("Failed to save staff session:", err)
  }
}

export function clearStaffSession() {
  if (typeof window === "undefined") return
  try {
    localStorage.removeItem(STAFF_KEY)
    window.dispatchEvent(new Event("ucs-staff-updated"))
  } catch (err) {
    console.error("Failed to clear staff session:", err)
  }
}

export interface GoogleDriveDirectory {
  url: string
  title?: string
  description?: string
  updatedAt?: string
  updatedBy?: string
}

const DRIVE_DIRECTORY_KEY = "ucs_drive_directory"

export function getStoredDriveDirectory(): GoogleDriveDirectory | null {
  if (typeof window === "undefined") return null
  try {
    const raw = localStorage.getItem(DRIVE_DIRECTORY_KEY)
    if (!raw) return null
    const parsed = JSON.parse(raw)
    return parsed && parsed.url ? parsed : null
  } catch {
    return null
  }
}

export function saveDriveDirectory(dir: GoogleDriveDirectory | null) {
  if (typeof window === "undefined") return
  try {
    if (!dir) {
      localStorage.removeItem(DRIVE_DIRECTORY_KEY)
    } else {
      localStorage.setItem(DRIVE_DIRECTORY_KEY, JSON.stringify(dir))
    }
    window.dispatchEvent(new Event("ucs-drive-directory-updated"))
  } catch (err) {
    console.error("Failed to save drive directory:", err)
  }
}
