import type { DictionaryType } from "@/lib/get-dictionary"
import type { DirectionType, LocaleType } from "@/types"
import type { Session } from "next-auth"
import type { ReactNode } from "react"

import { SettingsProvider } from "@/contexts/settings-context"
// import { SidebarProvider } from "@/components/ui/sidebar"
import { DirectionProvider } from "./direction-provider"
import { ModeProvider } from "./mode-provider"
import { NextAuthProvider } from "./next-auth-provider"
import { SidebarProviders as SidebarProvider } from "./sidebar-provider"
import { ThemeProvider } from "./theme-provider"

export function Providers({
  session,
  locale,
  direction,
  children,
  dictionary,
}: Readonly<{
  session: Session | null
  locale: LocaleType
  direction: DirectionType
  children: ReactNode
  dictionary: DictionaryType
}>) {
  return (
    <SettingsProvider locale={locale}>
      <ModeProvider>
        <ThemeProvider>
          <SidebarProvider dictionary={dictionary}>
            <DirectionProvider direction={direction}>
              <NextAuthProvider session={session}>
                {/* <SidebarProvider> */}
                  {children}
                {/* </SidebarProvider> */}
              </NextAuthProvider>
            </DirectionProvider>
          </SidebarProvider>
        </ThemeProvider>
      </ModeProvider>
    </SettingsProvider>
  )
}
