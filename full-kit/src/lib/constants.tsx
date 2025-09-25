export const ENTER_DELAY = 100
export const LEAVE_DELAY = 100
export const PROXIMITY_THRESHOLD = 50

export const DEFAULT_LOCALE = "en-US"
export const SUPPORTED_LOCALES = ["en-US", "ar"]

export const DEFAULT_LAYOUT = "vertical"
export const LAYOUTS = ["vertical", "horizontal"] as const

export const SIDEBAR_WIDTH = 240
export const SIDEBAR_WIDTH_ICON = 64

export const SIDEBAR_MIN_WIDTH = 128
export const SIDEBAR_MAX_WIDTH = 512

export const FOOTER_HEIGHT = 32
export const HEADER_HEIGHT = 48

export const AUTO_COLLAPSE_WIDTH = 768

export const RESIZE_DEBOUNCE_DELAY = 100

// sidebar variants
export type SidebarVariant = "default" | "floating" | "inset"

// sidebar collapsible states
export type SidebarCollapsible = "offcanvas" | "icon" | "none"

// sidebar positions
export type SidebarPosition = "left" | "right"

// sidebar behavior states
export type SidebarBehavior = "sticky" | "static"

// sidebar visibility states
export type VisibilityState = "show" | "hide" | "hover" | "proximity"

// sidebar layout offsets
export type LayoutOffset =
  | "sideLeft"
  | "main"
  | "sideRight"
  | "detail"
  | "console"

// breakpoints
export const BREAKPOINTS = {
  sm: 640,
  md: 768,
  lg: 1024,
  xl: 1280,
  "2xl": 1536,
}

// z-index values
export const Z_INDEX = {
  header: 1000,
  footer: 1000,
  sidebar: 900,
  modal: 1100,
  popover: 1200,
  toast: 1300,
}

// transition durations
export const TRANSITION_DURATION = {
  short: 150,
  medium: 300,
  long: 500,
}

// transition easing
export const TRANSITION_EASING = {
  in: "cubic-bezier(0.4, 0, 1, 1)",
  out: "cubic-bezier(0.0, 0, 0.2, 1)",
  inOut: "cubic-bezier(0.4, 0, 0.2, 1)",
}

// shadows
export const SHADOWS = {
  sm: "0 1px 2px rgba(0, 0, 0, 0.05)",
  md: "0 4px 6px rgba(0, 0, 0, 0.1)",
  lg: "0 10px 15px rgba(0, 0, 0, 0.15)",
  xl: "0 20px 25px rgba(0, 0, 0, 0.2)",
}
export const SHADOWS_INSET = {
  sm: "inset 0 1px 2px rgba(0, 0, 0, 0.05)",
  md: "inset 0 4px 6px rgba(0, 0, 0, 0.1)",
  lg: "inset 0 10px 15px rgba(0, 0, 0, 0.15)",
  xl: "inset 0 20px 25px rgba(0, 0, 0, 0.2)",
}

// border radius
export const BORDER_RADIUS = {
  sm: "4px",
  md: "8px",
  lg: "12px",
  xl: "16px",
}
export const BORDER_RADIUS_ROUNDED = {
  sm: "9999px",
  md: "9999px",
  lg: "9999px",
  xl: "9999px",
}

// border widths
export const BORDER_WIDTH = {
  thin: "1px",
  thick: "2px",
  thicker: "4px",
  thickest: "8px",
}

// spacing units
export const SPACING = {
  xs: "4px",
  sm: "8px",
  md: "16px",
  lg: "24px",
  xl: "32px",
  "2xl": "40px",
  "3xl": "48px",
}
export const SPACING_HALF = {
  xs: "2px",
  sm: "4px",
  md: "8px",
  lg: "12px",
  xl: "16px",
  "2xl": "20px",
  "3xl": "24px",
}

export const SPACING_QUARTER = {
  xs: "1px",
  sm: "2px",
  md: "4px",
  lg: "6px",
  xl: "8px",
  "2xl": "10px",
  "3xl": "12px",
}

// font sizes
export const FONT_SIZES = {
  xs: "12px",
  sm: "14px",
  md: "16px",
  lg: "20px",
  xl: "24px",
  "2xl": "30px",
  "3xl": "36px",
  "4xl": "48px",
  "5xl": "60px",
  "6xl": "72px",
}

// font weights
export const FONT_WEIGHTS = {
  light: 300,
  normal: 400,
  medium: 500,
  semibold: 600,
  bold: 700,
  extrabold: 800,
  black: 900,
}

// line heights
export const LINE_HEIGHTS = {
  none: 1,
  tight: 1.25,
  snug: 1.375,
  normal: 1.5,
  relaxed: 1.625,
  loose: 2,
}

// letter spacings
export const LETTER_SPACINGS = {
  tighter: "-0.05em",
  tight: "-0.025em",
  normal: "0em",
  wide: "0.025em",
  wider: "0.05em",
  widest: "0.1em",
}

// z-index values
export const ZINDEX = {
  hide: -1,
  auto: "auto",
  base: 0,
  docked: 10,
  dropdown: 1000,
  sticky: 1100,
  banner: 1200,
  overlay: 1300,
  modal: 1400,
  popover: 1500,
  tooltip: 1600,
}

// transition properties
export const TRANSITION_PROPERTIES = {
  all: "all",
  colors: "background-color, border-color, color, fill, stroke",
  opacity: "opacity",
  transform: "transform",
  shadow: "box-shadow",
  filter: "filter",
  backdropFilter: "backdrop-filter",
}

// animation durations
export const ANIMATION_DURATIONS = {
  fastest: 75,
  fast: 150,
  normal: 300,
  slow: 500,
  slowest: 1000,
}

// animation easings
export const ANIMATION_EASINGS = {
  in: "cubic-bezier(0.4, 0, 1, 1)",
  out: "cubic-bezier(0.0, 0, 0.2, 1)",
  inOut: "cubic-bezier(0.4, 0, 0.2, 1)",
}

// viewport breakpoints
export const VIEWPORT_BREAKPOINTS = {
  xs: 0,
  sm: 640,
  md: 768,
  lg: 1024,
  xl: 1280,
  "2xl": 1536,
}

// max content width
export const MAX_CONTENT_WIDTH = 1200

// default content padding
export const DEFAULT_CONTENT_PADDING = 16

// default border color
export const DEFAULT_BORDER_COLOR = "rgba(0, 0, 0, 0.1)"

// default background color
export const DEFAULT_BACKGROUND_COLOR = "#ffffff"

// default foreground color
export const DEFAULT_FOREGROUND_COLOR = "#000000"

// default accent color
export const DEFAULT_ACCENT_COLOR = "#3b82f6"

// default hover color
export const DEFAULT_HOVER_COLOR = "rgba(0, 0, 0, 0.05)"

// default active color
export const DEFAULT_ACTIVE_COLOR = "rgba(0, 0, 0, 0.1)"

// default disabled color
export const DEFAULT_DISABLED_COLOR = "rgba(0, 0, 0, 0.3)"

// default shadow color
export const DEFAULT_SHADOW_COLOR = "rgba(0, 0, 0, 0.1)"

// default focus ring color
export const DEFAULT_FOCUS_RING_COLOR = "#3b82f6"

// default focus ring width
export const DEFAULT_FOCUS_RING_WIDTH = 2

// default toast duration
export const DEFAULT_TOAST_DURATION = 3000

// default toast position
export const DEFAULT_TOAST_POSITION = "top-right"

// default modal animation
export const DEFAULT_MODAL_ANIMATION = "fade-in"

// default popover animation
export const DEFAULT_POPOVER_ANIMATION = "fade-in"

// default tooltip animation
export const DEFAULT_TOOLTIP_ANIMATION = "fade-in"

// default z-index for modals
export const DEFAULT_MODAL_Z_INDEX = 1400

// default z-index for popovers
export const DEFAULT_POPOVER_Z_INDEX = 1500

// default z-index for tooltips
export const DEFAULT_TOOLTIP_Z_INDEX = 1600

// default sidebar width
export const DEFAULT_SIDEBAR_WIDTH = 240

// default sidebar min width
export const DEFAULT_SIDEBAR_MIN_WIDTH = 64

// default sidebar max width
export const DEFAULT_SIDEBAR_MAX_WIDTH = 512

// default header height
export const DEFAULT_HEADER_HEIGHT = 56

// default footer height
export const DEFAULT_FOOTER_HEIGHT = 56

// default transition duration for sidebar
export const DEFAULT_SIDEBAR_TRANSITION_DURATION = 300

// default transition easing for sidebar
export const DEFAULT_SIDEBAR_TRANSITION_EASING = "cubic-bezier(0.4, 0, 0.2, 1)"

// default overlay background color
export const DEFAULT_OVERLAY_BACKGROUND_COLOR = "rgba(0, 0, 0, 0.5)"

// default overlay z-index
export const DEFAULT_OVERLAY_Z_INDEX = 1300

// default drag handle size
export const DEFAULT_DRAG_HANDLE_SIZE = 8

// default drag handle color
export const DEFAULT_DRAG_HANDLE_COLOR = "rgba(0, 0, 0, 0.1)"

// default drag handle hover color
export const DEFAULT_DRAG_HANDLE_HOVER_COLOR = "rgba(0, 0, 0, 0.2)"

// default drag handle active color
export const DEFAULT_DRAG_HANDLE_ACTIVE_COLOR = "rgba(0, 0, 0, 0.3)"

// default resizable sidebar snap points
export const DEFAULT_SIDEBAR_SNAP_POINTS = [64, 128, 240, 320, 480]

// default resizable sidebar snap threshold
export const DEFAULT_SIDEBAR_SNAP_THRESHOLD = 16

// default resizable sidebar debounce delay
export const DEFAULT_SIDEBAR_DEBOUNCE_DELAY = 100

// default resizable sidebar persist key
export const DEFAULT_SIDEBAR_PERSIST_KEY = "sidebar-width"

// default resizable sidebar storage type
export const DEFAULT_SIDEBAR_STORAGE_TYPE = "localStorage"

// default resizable sidebar collapse threshold
export const DEFAULT_SIDEBAR_COLLAPSE_THRESHOLD = 128

// default resizable sidebar expand threshold
export const DEFAULT_SIDEBAR_EXPAND_THRESHOLD = 160

// default resizable sidebar auto collapse width
export const DEFAULT_SIDEBAR_AUTO_COLLAPSE_WIDTH = 768

// default resizable sidebar auto expand width
export const DEFAULT_SIDEBAR_AUTO_EXPAND_WIDTH = 800

// default resizable sidebar behavior
export const DEFAULT_SIDEBAR_BEHAVIOR = "sticky"

// default resizable sidebar position
export const DEFAULT_SIDEBAR_POSITION = "left"

// default resizable sidebar variant
export const DEFAULT_SIDEBAR_VARIANT = "default"

// default resizable sidebar collapsible
export const DEFAULT_SIDEBAR_COLLAPSIBLE = "offcanvas"

// default resizable sidebar visibility
export const DEFAULT_SIDEBAR_VISIBILITY = "show"

// default resizable header visibility
export const DEFAULT_HEADER_VISIBILITY = "show"

// default resizable footer visibility
export const DEFAULT_FOOTER_VISIBILITY = "show"

// default resizable layout offset
export const DEFAULT_LAYOUT_OFFSET = "main"

// default resizable layout offsets
export const LAYOUT_OFFSETS = [
  "sideLeft",
  "main",
  "sideRight",
  "detail",
  "console",
] as const
