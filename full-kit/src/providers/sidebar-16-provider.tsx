import { cookies } from "next/headers";
import type { DictionaryType } from "@/lib/get-dictionary"
import { AppSidebar } from "@/components/ui/sidebar16/app-sidebar"
import { SiteHeader } from "@/components/ui/sidebar16/site-header"
import { SidebarInset, SidebarProvider } from "@/components/ui/sidebar"
// import { ThemeProvider } from "next-themes";
// import { AppSidebarInset } from "../components/ui/resizable-sidebar/app-sidebar-inset";
// import { AppSidebar, LeftToolbarState } from "../components/ui/resizable-sidebar/resizable-sidebar";
// import { SidebarProvider } from "../components/ui/sidebar-resizable";
// import { VisibilityState } from "@/lib/types";


type SidebarProvidersProps = {
    children: React.ReactNode;
    dictionary: DictionaryType;
};

export async function SidebarStandardProvider({ children, dictionary }: SidebarProvidersProps) {
    const cookieStore = await cookies();

    const sidebarState = cookieStore.get("sidebar:state")?.value;
    //* get sidebar width from cookie
    const sidebarWidth = cookieStore.get("sidebar:width")?.value;

    let defaultOpen = true;

    if (sidebarState) {
        defaultOpen = sidebarState === "true";
    }

  return (
    <div className="[--header-height:calc(theme(spacing.14))]">
      <SidebarProvider className="flex flex-col">
        <SiteHeader />
        <div className="flex flex-1">
          <AppSidebar />
          <SidebarInset>

                        {children}

          </SidebarInset>
        </div>
      </SidebarProvider>
    </div>
  )
}
