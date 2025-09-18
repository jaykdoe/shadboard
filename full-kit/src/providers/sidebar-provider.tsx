// import { ThemeProvider } from "next-themes";
import { cookies } from "next/headers";
import type { DictionaryType } from "@/lib/get-dictionary"

import { AppSidebarInset } from "../components/ui/resizable-sidebar/app-sidebar-inset";

import { AppSidebar } from "../components/ui/resizable-sidebar/resizable-sidebar";
import { SidebarProvider } from "../components/ui/sidebar-resizable";


type SidebarProvidersProps = {
	children: React.ReactNode;
	dictionary: DictionaryType;
};

export async function SidebarProviders({ children, dictionary }: SidebarProvidersProps) {
	const cookieStore = await cookies();

	const sidebarState = cookieStore.get("sidebar:state")?.value;
	//* get sidebar width from cookie
	const sidebarWidth = cookieStore.get("sidebar:width")?.value;

	let defaultOpen = true;

	if (sidebarState) {
		defaultOpen = sidebarState === "true";
	}

	return (
		// <ThemeProvider
		// 	enableSystem
		// 	attribute="class"
		// 	defaultTheme="dark"
		// 	disableTransitionOnChange
		// >
			<SidebarProvider defaultOpen={defaultOpen} defaultWidth={sidebarWidth}>
				<AppSidebar dictionary={dictionary}>
					{/* <AppSidebarInset> */}
						{children}
					{/* </AppSidebarInset> */}
				</AppSidebar>
			</SidebarProvider>
		// </ThemeProvider>
	);
}
