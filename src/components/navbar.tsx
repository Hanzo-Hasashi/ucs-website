"use client"

import * as React from "react"
import Link from "next/link"
import { useRouter, usePathname } from "next/navigation"
import { cn } from "@/lib/utils"
import { MoonIcon, SunIcon, Menu, LogOut } from 'lucide-react'
import { useTheme } from "next-themes"
import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet"

export function Navbar() {
  const { setTheme } = useTheme()
  const router = useRouter()
  const pathname = usePathname()
  const isLandingPage = pathname === "/"

  const [isScrolled, setIsScrolled] = React.useState(false)
  const [isOpen, setIsOpen] = React.useState(false)
  const [isLoggedIn, setIsLoggedIn] = React.useState(false)

  // Check auth state on mount and on storage changes
  React.useEffect(() => {
    const checkAuth = () => {
      try {
        const stored = localStorage.getItem("ucs_current_user")
        setIsLoggedIn(!!stored)
      } catch {
        setIsLoggedIn(false)
      }
    }
    checkAuth()
    window.addEventListener("storage", checkAuth)
    return () => window.removeEventListener("storage", checkAuth)
  }, [])

  React.useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50)
    }
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  const handleLogout = () => {
    try {
      localStorage.removeItem("ucs_current_user")
    } catch {}
    setIsLoggedIn(false)
    setIsOpen(false)
    router.push("/")
  }

  // Navigation items for pages other than the landing page
  const navItems = [
    { name: "Home", href: "/" },
    { name: "Dashboard", href: "/dashboard" },
    { name: "Events", href: "/events" },
    { name: "Donate", href: "/donate" },
    { name: "Staff", href: "/staff" },
  ]

  return (
    <nav
      className={cn(
        "fixed top-0 z-50 w-full transition-all duration-300",
        isScrolled
          ? "bg-background/80 backdrop-blur-lg border-b"
          : "bg-transparent"
      )}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          <div className="flex items-center">
            <Link href="/" className="flex items-center space-x-2">
              <span className="text-xl font-bold font-display">UNZA CS Society</span>
            </Link>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:block">
            <div className="ml-10 flex items-center space-x-4">
              {!isLandingPage && (
                <>
                  {navItems.map((item) => (
                    <Link
                      key={item.name}
                      href={item.href}
                      className="px-3 py-2 text-sm font-medium hover:text-primary font-sans"
                    >
                      {item.name}
                    </Link>
                  ))}

                  {isLoggedIn ? (
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={handleLogout}
                      className="rounded-full border-primary/40 text-primary hover:bg-primary/10 text-xs px-4 font-semibold shadow-sm flex items-center gap-1.5"
                    >
                      <LogOut className="h-3.5 w-3.5" />
                      Logout
                    </Button>
                  ) : (
                    <Link href="/join">
                      <Button size="sm" className="rounded-full bg-primary hover:bg-primary/90 text-white text-xs px-4 font-semibold shadow-sm">
                        Login
                      </Button>
                    </Link>
                  )}
                </>
              )}

              {isLandingPage && !isLoggedIn && (
                <Link href="/join">
                  <Button size="sm" className="rounded-full bg-primary hover:bg-primary/90 text-white text-xs px-4 font-semibold shadow-sm">
                    Login
                  </Button>
                </Link>
              )}

              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="ghost" size="icon">
                    <SunIcon className="h-5 w-5 rotate-0 scale-100 transition-all dark:-rotate-90 dark:scale-0" />
                    <MoonIcon className="absolute h-5 w-5 rotate-90 scale-0 transition-all dark:rotate-0 dark:scale-100" />
                    <span className="sr-only">Toggle theme</span>
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end">
                  <DropdownMenuItem onClick={() => setTheme("light")}>
                    Light
                  </DropdownMenuItem>
                  <DropdownMenuItem onClick={() => setTheme("dark")}>
                    Dark
                  </DropdownMenuItem>
                  <DropdownMenuItem onClick={() => setTheme("system")}>
                    System
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
          </div>

          {/* Mobile Navigation */}
          <div className="flex md:hidden items-center space-x-2">
            {isLandingPage ? (
              !isLoggedIn && (
                <Link href="/join">
                  <Button size="sm" className="rounded-full bg-primary hover:bg-primary/90 text-white text-xs px-3 font-semibold shadow-sm">
                    Login
                  </Button>
                </Link>
              )
            ) : (
              <Sheet open={isOpen} onOpenChange={setIsOpen}>
                <SheetTrigger asChild>
                  <Button variant="ghost" size="icon">
                    <Menu className="h-6 w-6" />
                    <span className="sr-only">Open menu</span>
                  </Button>
                </SheetTrigger>
                <SheetContent>
                  <div className="flex flex-col space-y-4 mt-4">
                    {navItems.map((item) => (
                      <Link
                        key={item.name}
                        href={item.href}
                        onClick={() => setIsOpen(false)}
                        className="px-3 py-2 text-sm font-medium hover:text-primary"
                      >
                        {item.name}
                      </Link>
                    ))}

                    {isLoggedIn ? (
                      <button
                        onClick={handleLogout}
                        className="px-3 py-2 text-sm font-semibold text-destructive hover:text-destructive/80 flex items-center gap-2 text-left"
                      >
                        <LogOut className="h-4 w-4" />
                        Logout
                      </button>
                    ) : (
                      <Link
                        href="/join"
                        onClick={() => setIsOpen(false)}
                        className="px-3 py-2 text-sm font-semibold text-primary hover:text-primary/80"
                      >
                        Login
                      </Link>
                    )}
                  </div>
                </SheetContent>
              </Sheet>
            )}
          </div>
        </div>
      </div>
    </nav>
  )
}