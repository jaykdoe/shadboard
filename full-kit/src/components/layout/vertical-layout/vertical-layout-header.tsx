"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useParams } from "next/navigation";
import { Loader2, LogOut, PanelLeft, PanelLeftOpen, PanelRight, PanelRightOpen, Save, Settings2 } from "lucide-react";



import type { LeftToolbarState } from "@/components/ui/resizable-sidebar/resizable-sidebar";
import type { DictionaryType } from "@/lib/get-dictionary";
import type { LocaleType } from "@/types";



import { ensureLocalizedPathname } from "@/lib/i18n";



import { Button } from "@/components/ui/button";
import { SidebarTrigger } from "@/components/ui/sidebar-resizable";
import { LanguageDropdown } from "@/components/language-dropdown";
import { FullscreenToggle } from "@/components/layout/full-screen-toggle";
import { NotificationDropdown } from "@/components/layout/notification-dropdown";
import { UserDropdown } from "@/components/layout/user-dropdown";
import { ModeDropdown } from "@/components/mode-dropdown";
import { ToggleMobileSidebar } from "../toggle-mobile-sidebar";


interface HeaderProps {
  dictionary: DictionaryType
  leftToolbarState: LeftToolbarState
  isRightToolbarOpen: boolean
  onToggleLeftToolbar: () => void
  onToggleRightToolbar: () => void
  onSave: () => void
}

export function VerticalLayoutHeader({
  dictionary,
  leftToolbarState,
  isRightToolbarOpen,
  onToggleLeftToolbar,
  onToggleRightToolbar,
}: {
  dictionary: DictionaryType
  leftToolbarState: LeftToolbarState
  isRightToolbarOpen: boolean
  onToggleLeftToolbar: () => void
  onToggleRightToolbar: () => void
}) {
  const params = useParams()

  const locale = params.lang as LocaleType

  const [sidebarState, setSidebarState] =
    React.useState<LeftToolbarState>("closed")

 const toggleLeftToolbar = () => {
    setLeftToolbarState((prevState) => {
      switch (prevState) {
        case "expanded":
          return "icons";
        case "icons":
          return "closed";
        case "closed":
          return "icons";
        default:
          return "expanded";
      }
    });
  };

  return (
    <header className="sticky top-0 z-50 w-full bg-background border-b border-sidebar-border">
      <div className="container flex h-14 justify-between items-center gap-4">
        <div className="absolute left-4 top-2">
          <Link
            href={ensureLocalizedPathname("/", locale)}
            className="w-fit flex text-foreground font-black p-2 pb-0 mb-2"
            onClick={() => isMobile && setOpenMobile(!openMobile)}
          >
            <Image
              src="/images/icons/shadboard.svg"
              alt=""
              height={24}
              width={24}
              className="dark:invert"
            />
            <span>Shadboard</span>
          </Link>
        </div>
        <ToggleMobileSidebar />
        <div className="grow flex justify-end gap-2">
          <SidebarTrigger className="hidden lg:flex lg:me-auto" />
          {/* <Button
            variant="ghost"
            size="icon"
            onClick={onToggleLeftToolbar}
            aria-label="Toggle Left Toolbar"
          >
            {leftToolbarState === "closed" ? <PanelLeft /> : <PanelLeftOpen />}
          </Button> */}
          <div>
            <button onClick={toggleLeftToolbar}>Toggle Sidebar</button>
            {sidebarState === "closed" && (
              <div className="sidebar-closed w-0">{/* Sidebar content */}</div>
            )}
            {sidebarState === "icons" && (
              <div className="sidebar-icons w-4">{/* Sidebar content */}</div>
            )}
            {sidebarState === "expanded" && (
              <div className="sidebar-expanded w-64">{/* Sidebar content */}</div>
            )}
          </div>
          <NotificationDropdown dictionary={dictionary} />
          <FullscreenToggle />
          <ModeDropdown dictionary={dictionary} />
          <LanguageDropdown dictionary={dictionary} />
          <UserDropdown dictionary={dictionary} locale={locale} />
          <Button
            variant="ghost"
            size="icon"
            onClick={onToggleRightToolbar}
            aria-label="Toggle Right Toolbar"
          >
            {isRightToolbarOpen ? <PanelRightOpen /> : <PanelRight />}
          </Button>
        </div>
      </div>
    </header>
  )
}
