import React, { useEffect, useRef, useState } from "react"
import { usePathname, useRouter } from "next/navigation"
import { useTheme } from "next-themes"

import type { LeftToolbarState } from "@/components/ui/resizable-sidebar/resizable-sidebar"
import type { DictionaryType } from "@/lib/get-dictionary"
import type { VisibilityState } from "@/lib/types"
import type { UserType } from "@/types"

import { userData } from "../../../data/user"

import { ENTER_DELAY, LEAVE_DELAY, PROXIMITY_THRESHOLD } from "@/lib/constants"
import { cn } from "@/lib/utils"

import { toast } from "@/hooks/use-toast"
import { AppSidebar } from "@/components/ui/resizable-sidebar/resizable-sidebar"
import { Footer } from "@/components/layout/footer"
import { VerticalLayoutHeader } from "@/components/layout/vertical-layout/vertical-layout-header"
// import AnimatedSidebar from "@/components/ui/animated-sidebar/page"

interface VerticalLayoutProps {
  children: React.ReactNode
  dictionary: DictionaryType
}

export function VerticalLayout({ children, dictionary }: VerticalLayoutProps) {
  const router = useRouter()
  const pathname = usePathname()
  const { id, username } = userData

  const [isClient, setIsClient] = useState(false)
  const [isInitialized, setIsInitialized] = useState(false)

  const [leftToolbarState, setLeftToolbarState] =
    useState<LeftToolbarState>("icons")
  const [isRightToolbarOpen, setIsRightToolbarOpen] = useState<boolean>(true)
  const [sidebarState, setSidebarState] = useState<LeftToolbarState>("closed")

  const [headerVisibility, setHeaderVisibility] =
    useState<VisibilityState>("show")
  const [footerVisibility, setFooterVisibility] =
    useState<VisibilityState>("show")

  const [isHeaderShown, setIsHeaderShown] = useState<boolean>(true)
  const [isFooterShown, setIsFooterShown] = useState<boolean>(true)

  const headerRef = useRef<HTMLDivElement>(null)
  const footerRef = useRef<HTMLDivElement>(null)
  const headerTimeoutRef = useRef<NodeJS.Timeout | null>(null)
  const footerTimeoutRef = useRef<NodeJS.Timeout | null>(null)

  const onToggleLeftToolbar = () => {
    setLeftToolbarState((prevState) => {
      switch (prevState) {
        case "expanded":
          return "icons"
        case "icons":
          return "closed"
        case "closed":
          return "icons"
        default:
          return "expanded"
      }
    })
  }
  const onToggleRightToolbar = () => setIsRightToolbarOpen((prev) => !prev)

  useEffect(() => {
    setIsClient(true)
  }, [])

  useEffect(() => {
    if (!id || !isClient) return

    const performInitialLoad = async () => {
      let userToLoad: UserType = 0 as unknown as UserType

      if (id) {
        try {
          if (userData?.id) {
            userToLoad = userData as unknown as UserType
            toast({
              title: `Welcome back, ${userToLoad.name}!`,
              description: "You are now logged in.",
            })
          } else {
            toast({
              title: `Error!`,
              description: "We could not find your user data.",
            })
          }
        } catch (error) {
          toast({
            title: "Load Failed",
            description: (error as Error).message,
            variant: "destructive",
          })
        }
      }

      const savedLeftState = localStorage.getItem("dashboardLeftToolbarState")
      const defaultLeftState = "icons"
      const leftToolbarState =
        savedLeftState !== null ? JSON.parse(savedLeftState) : defaultLeftState

      setIsInitialized(true)
    }

    performInitialLoad()
  }, [id, isClient])

  useEffect(() => {
    setIsHeaderShown(headerVisibility === "show")
    setIsFooterShown(footerVisibility === "show")
  }, [headerVisibility, footerVisibility])

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (headerVisibility === "proximity") {
      if (e.clientY < PROXIMITY_THRESHOLD) {
        if (headerTimeoutRef.current) clearTimeout(headerTimeoutRef.current)
        headerTimeoutRef.current = setTimeout(
          () => setIsHeaderShown(true),
          ENTER_DELAY
        )
      } else {
        if (headerTimeoutRef.current) clearTimeout(headerTimeoutRef.current)
        headerTimeoutRef.current = setTimeout(
          () => setIsHeaderShown(false),
          LEAVE_DELAY
        )
      }
    }
    if (footerVisibility === "proximity") {
      if (window.innerHeight - e.clientY < PROXIMITY_THRESHOLD) {
        if (footerTimeoutRef.current) clearTimeout(footerTimeoutRef.current)
        footerTimeoutRef.current = setTimeout(
          () => setIsFooterShown(true),
          ENTER_DELAY
        )
      } else {
        if (footerTimeoutRef.current) clearTimeout(footerTimeoutRef.current)
        footerTimeoutRef.current = setTimeout(
          () => setIsFooterShown(false),
          LEAVE_DELAY
        )
      }
    }
  }

  const handleHeaderMouseEnter = () => {
    if (headerVisibility === "hover") {
      if (headerTimeoutRef.current) clearTimeout(headerTimeoutRef.current)
      headerTimeoutRef.current = setTimeout(
        () => setIsHeaderShown(true),
        ENTER_DELAY
      )
    }
  }

  const handleHeaderMouseLeave = () => {
    if (headerVisibility === "hover") {
      if (headerTimeoutRef.current) clearTimeout(headerTimeoutRef.current)
      headerTimeoutRef.current = setTimeout(
        () => setIsHeaderShown(false),
        LEAVE_DELAY
      )
    }
  }

  const handleFooterMouseEnter = () => {
    if (footerVisibility === "hover") {
      if (footerTimeoutRef.current) clearTimeout(footerTimeoutRef.current)
      footerTimeoutRef.current = setTimeout(
        () => setIsFooterShown(true),
        ENTER_DELAY
      )
    }
  }

  const handleFooterMouseLeave = () => {
    if (footerVisibility === "hover") {
      if (footerTimeoutRef.current) clearTimeout(footerTimeoutRef.current)
      footerTimeoutRef.current = setTimeout(
        () => setIsFooterShown(false),
        LEAVE_DELAY
      )
    }
  }
  return (
    <>
      <AppSidebar
        className={cn(
          "absolute z-40 flex h-screen flex-col bg-background transition-all duration-300",
          leftToolbarState === "expanded" && "w-64",
          leftToolbarState === "icons" && "w-14",
          leftToolbarState === "closed" && "w-0"
        )}
        sidebarState={sidebarState}
        setSidebarState={setSidebarState}
        dictionary={dictionary}
        state={leftToolbarState}
        onSetState={setLeftToolbarState}
        headerVisibility={headerVisibility}
        onHeaderVisibilityChange={setHeaderVisibility}
        footerVisibility={footerVisibility}
        onFooterVisibilityChange={setFooterVisibility}
      />
      <div className="w-full" onMouseMove={handleMouseMove}>
        <div
          ref={headerRef}
          onMouseEnter={handleHeaderMouseEnter}
          onMouseLeave={handleHeaderMouseLeave}
          className={cn(
            "transition-all duration-300 ease-in-out",
            isHeaderShown
              ? "opacity-100 translate-y-0"
              : "opacity-0 -translate-y-full",
            headerVisibility !== "show" && "absolute top-0 left-0 right-0 z-20"
          )}
        >
          <VerticalLayoutHeader
            dictionary={dictionary}
            leftToolbarState={leftToolbarState}
            isRightToolbarOpen={isRightToolbarOpen}
            onToggleLeftToolbar={onToggleLeftToolbar}
            onToggleRightToolbar={onToggleRightToolbar}
          />
        </div>

        <main
          className={cn(
            "flex-1 overflow-y-auto pt-6 md:pt-0",
            isRightToolbarOpen && "md:pr-0",
            leftToolbarState === "expanded" && "md:pl-64",
            leftToolbarState === "icons" && "md:pl-12",
            leftToolbarState === "collapsed" && "md:pl-12",
            isHeaderShown && "md:pt-0",
            !isHeaderShown && "md:pt-0",
            isFooterShown && "md:pb-4",
            !isFooterShown && "md:pb-4"
          )}
        >
          {children}
        </main>
        <div
          ref={footerRef}
          onMouseEnter={handleFooterMouseEnter}
          onMouseLeave={handleFooterMouseLeave}
          className={cn(
            "transition-all duration-300 ease-in-out",
            isFooterShown
              ? "opacity-100 translate-y-0"
              : "opacity-0 translate-y-full",
            footerVisibility !== "show" &&
              "absolute bottom-0 left-0 right-0 z-20"
          )}
        >
          <Footer
            ref={footerRef}
            visibility={footerVisibility}
            className={cn(
              "fixed bottom-0 z-40 flex h-16 w-full flex-col items-center justify-center gap-2 bg-background p-2 text-muted-foreground transition-all duration-300",
              isFooterShown && "opacity-100",
              !isFooterShown && "opacity-0"
            )}
          />
        </div>
      </div>
    </>
  )
}
