// import { ThemeProvider } from "next-themes";
import { cookies } from "next/headers";
import type { DictionaryType } from "@/lib/get-dictionary"

import { AppSidebarInset } from "../components/ui/resizable-sidebar/app-sidebar-inset";

import { AppSidebar, RightToolbarState } from "../components/ui/resizable-right-sidebar/resizable-sidebar";
import { SidebarProvider } from "../components/ui/sidebar-resizable";
import { VisibilityState } from "@/lib/types";


type SidebarRightProvidersProps = {
	children: React.ReactNode;
	dictionary: DictionaryType;
};

export async function SidebarRightProvider({ children, dictionary }: SidebarRightProvidersProps) {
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
				<AppSidebar
				dictionary={dictionary}
				state={"closed"}
				// onSetState={function (state: LeftToolbarState): void { throw new Error("Function not implemented."); } }
				// headerVisibility={"show"}
				// onHeaderVisibilityChange={function (value: VisibilityState): void {	throw new Error("Function not implemented."); } }
				// footerVisibility={"show"}
				// onFooterVisibilityChange={function (value: VisibilityState): void {	throw new Error("Function not implemented."); } }
				>
					{/* <AppSidebarInset> */}
						{children}
					{/* </AppSidebarInset> */}
				</AppSidebar>
			</SidebarProvider>
		// </ThemeProvider>
	);
}
