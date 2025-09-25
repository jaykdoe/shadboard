import * as Ai from "react-icons/ai"
import * as Bs from "react-icons/bs"
import * as Bi from "react-icons/bi"
import * as Ci from "react-icons/ci"
import * as Cg from "react-icons/cg"
import * as Di from "react-icons/di"
import * as Fi from "react-icons/fi"
import * as Fc from "react-icons/fc"
import * as Fa from "react-icons/fa"
import * as Fa6 from "react-icons/fa6"
import * as Gi from "react-icons/gi"
import * as Go from "react-icons/go"
import * as Gr from "react-icons/gr"
import * as Hi from "react-icons/hi"
import * as Hi2 from "react-icons/hi2"
import * as Im from "react-icons/im"
import * as Lia from "react-icons/lia"
import * as Io from "react-icons/io"
import * as Io5 from "react-icons/io5"
import * as Lu from "react-icons/lu"
import * as Md from "react-icons/md"
import * as Pi from "react-icons/pi"
import * as Rx from "react-icons/rx"
import * as Ri from "react-icons/ri"
import * as Si from "react-icons/si"
import * as Sl from "react-icons/sl"
import * as Tb from "react-icons/tb"
import * as Tfi from "react-icons/tfi"
import * as Ti from "react-icons/ti"
import * as Vsc from "react-icons/vsc"
import * as Wi from "react-icons/wi"
// // import getIconComponent from "./IconSelector"

// type BookmarkPreviewProps = {
//   bookmarkData: {
//     style: {
//       iconColor: string
//       iconStroke: number
//       iconStrokeColor: string
//       iconStrokeTransparency: number
//       backgroundColor: string
//       backgroundTransparency: number
//       borderRadius: {
//         topLeft: number
//         topRight: number
//         bottomLeft: number
//         bottomRight: number
//       }
//       border: {
//         width: number
//         style: string
//         transparency: number
//         color: string
//       }
//       outline: {
//         width: number
//         style: string
//         transparency: number
//         color: string
//       }
//     }
//     icon: string
//     title: string
//   }
// }

// export default function BookmarkPreview({ bookmarkData }: BookmarkPreviewProps) {
//   const { style, icon, title } = bookmarkData
//   const IconComponent = getIconComponent(icon)

//   const previewStyle = {
//     backgroundColor: `rgba(${Number.parseInt(style.backgroundColor.slice(1, 3), 16)}, ${Number.parseInt(style.backgroundColor.slice(3, 5), 16)}, ${Number.parseInt(style.backgroundColor.slice(5, 7), 16)}, ${1 - style.backgroundTransparency})`,
//     borderRadius: `${style.borderRadius.topLeft}px ${style.borderRadius.topRight}px ${style.borderRadius.bottomRight}px ${style.borderRadius.bottomLeft}px`,
//     border: `${style.border.width}px ${style.border.style} rgba(${Number.parseInt(style.border.color.slice(1, 3), 16)}, ${Number.parseInt(style.border.color.slice(3, 5), 16)}, ${Number.parseInt(style.border.color.slice(5, 7), 16)}, ${1 - style.border.transparency})`,
//     outline: `${style.outline.width}px ${style.outline.style} rgba(${Number.parseInt(style.outline.color.slice(1, 3), 16)}, ${Number.parseInt(style.outline.color.slice(3, 5), 16)}, ${Number.parseInt(style.outline.color.slice(5, 7), 16)}, ${1 - style.outline.transparency})`,
//     padding: "16px",
//     display: "flex",
//     alignItems: "center",
//     gap: "8px",
//     width: "100%",
//     height: "100%",
//   }

//   const iconStyle = {
//     color: style.iconColor,
//     stroke: `rgba(${Number.parseInt(style.iconStrokeColor.slice(1, 3), 16)}, ${Number.parseInt(style.iconStrokeColor.slice(3, 5), 16)}, ${Number.parseInt(style.iconStrokeColor.slice(5, 7), 16)}, ${1 - style.iconStrokeTransparency})`,
//     strokeWidth: `${style.iconStroke}px`,
//   }

//   return (
//       <section className="bookmark-preview w-[300px] h-[300px] bg-primary border-2 border-secondary rounded-lg">
//     <div className="preview mx-auto" style={previewStyle}>
//       {IconComponent && <IconComponent style={iconStyle} size={300} />}
//       <span>{title}</span>
//     </div>
//     </section>
//   )
// }

// function getIconComponent(iconName: string) {
//   const iconSet = iconName.substring(0, 2).toLowerCase()
//   switch (iconSet) {
// case "ai":
//       return Ai[iconName as keyof typeof Ai]
// case "bs":
//       return Bs[iconName as keyof typeof Bs]
// case "bi":
//       return Bi[iconName as keyof typeof Bi]
// case "ci":
//       return Ci[iconName as keyof typeof Ci]
// case "cg":
//       return Cg[iconName as keyof typeof Cg]
// case "di":
//       return Di[iconName as keyof typeof Di]
// case "fi":
//       return Fi[iconName as keyof typeof Fi]
// case "fc":
//       return Fc[iconName as keyof typeof Fc]
// case "fa":
//       return Fa[iconName as keyof typeof Fa]
// case "fa6":
//       return Fa6[iconName as keyof typeof Fa6]
// case "gi":
//       return Gi[iconName as keyof typeof Gi]
// case "go":
//       return Go[iconName as keyof typeof Go]
// case "gr":
//       return Gr[iconName as keyof typeof Gr]
// case "hi":
//       return Hi[iconName as keyof typeof Hi]
// case "hi2":
//       return Hi2[iconName as keyof typeof Hi2]
// case "im":
//       return Im[iconName as keyof typeof Im]
// case "lia":
//       return Lia[iconName as keyof typeof Lia]
// case "io":
//       return Io[iconName as keyof typeof Io]
// case "io5":
//       return Io5[iconName as keyof typeof Io5]
// case "lu":
//       return Lu[iconName as keyof typeof Lu]
// case "md":
//       return Md[iconName as keyof typeof Md]
// case "pi":
//       return Pi[iconName as keyof typeof Pi]
// case "rx":
//       return Rx[iconName as keyof typeof Rx]
// case "ri":
//       return Ri[iconName as keyof typeof Ri]
// case "si":
//       return Si[iconName as keyof typeof Si]
// case "sl":
//       return Sl[iconName as keyof typeof Sl]
// case "tb":
//       return Tb[iconName as keyof typeof Tb]
// case "tfi":
//       return Tfi[iconName as keyof typeof Tfi]
// case "ti":
//       return Ti[iconName as keyof typeof Ti]
// case "vsc":
//       return Vsc[iconName as keyof typeof Vsc]
// case "wi":
//       return Wi[iconName as keyof typeof Wi]
//     default:

//       return null
//   }
// }

// import * as Ai from "react-icons/ai"
// import * as Bs from "react-icons/bs"
// import * as Fa from "react-icons/fa"
// import * as Md from "react-icons/md"

type BookmarkPreviewProps = {
  bookmarkData: {
    style: {
      iconColor: string
      iconSize: number
      iconTransparency: number
      iconStroke: number
      iconStrokeColor: string
      iconStrokeTransparency: number
      backgroundColor: string
      backgroundTransparency: number
      backgroundShape: string
      backgroundSize: number
      iconPositionX: number
      iconPositionY: number
      borderRadius: {
        topLeft: number
        topRight: number
        bottomLeft: number
        bottomRight: number
      }
      border: {
        width: number
        style: string
        transparency: number
        color: string
      }
      outline: {
        width: number
        style: string
        transparency: number
        color: string
      }
      gradient: {
        enabled: boolean
        colors: string[]
        type: string
        size: number
      }
      pattern: {
        enabled: boolean
        type: string
        color: string
        transparency: number
        size: number
      }
      filters: {
        blur: number
        brightness: number
        contrast: number
        saturate: number
      }
    }
    icon: string
    title: string
  }
}

export default function BookmarkPreview({ bookmarkData }: BookmarkPreviewProps) {
  const { style, icon } = bookmarkData
  const IconComponent = getIconComponent(icon)

  // Calculate background color with transparency
  const bgColorWithTransparency = `rgba(${Number.parseInt(style.backgroundColor.slice(1, 3), 16)}, ${Number.parseInt(style.backgroundColor.slice(3, 5), 16)}, ${Number.parseInt(style.backgroundColor.slice(5, 7), 16)}, ${1 - style.backgroundTransparency})`

  // Calculate icon color with transparency
  const iconColorWithTransparency = `rgba(${Number.parseInt(style.iconColor.slice(1, 3), 16)}, ${Number.parseInt(style.iconColor.slice(3, 5), 16)}, ${Number.parseInt(style.iconColor.slice(5, 7), 16)}, ${1 - style.iconTransparency})`

  // Calculate stroke color with transparency
  const strokeColorWithTransparency = `rgba(${Number.parseInt(style.iconStrokeColor.slice(1, 3), 16)}, ${Number.parseInt(style.iconStrokeColor.slice(3, 5), 16)}, ${Number.parseInt(style.iconStrokeColor.slice(5, 7), 16)}, ${1 - style.iconStrokeTransparency})`

  // Calculate border with transparency
  const borderWithTransparency = `${style.border.width}px ${style.border.style} rgba(${Number.parseInt(style.border.color.slice(1, 3), 16)}, ${Number.parseInt(style.border.color.slice(3, 5), 16)}, ${Number.parseInt(style.border.color.slice(5, 7), 16)}, ${1 - style.border.transparency})`

  // Calculate outline with transparency
  const outlineWithTransparency = `${style.outline.width}px ${style.outline.style} rgba(${Number.parseInt(style.outline.color.slice(1, 3), 16)}, ${Number.parseInt(style.outline.color.slice(3, 5), 16)}, ${Number.parseInt(style.outline.color.slice(5, 7), 16)}, ${1 - style.outline.transparency})`

  // Create gradient background if enabled
  let gradientBackground = bgColorWithTransparency
  if (style.gradient?.enabled && style.gradient.colors?.length > 0) {
    const gradientType = style.gradient.type === "linear" ? "linear-gradient" : "radial-gradient"
    const gradientColors = style.gradient.colors.join(", ")
    gradientBackground = `${gradientType}(${gradientColors})`
  }

  // Apply shape styles
  let shapeStyle = {}
  if (style.backgroundShape === "circle") {
    shapeStyle = { borderRadius: "50%" }
  } else {
    shapeStyle = {
      borderRadius: `${style.borderRadius.topLeft}px ${style.borderRadius.topRight}px ${style.borderRadius.bottomRight}px ${style.borderRadius.bottomLeft}px`,
    }
  }

  // Apply filters
  const filterStyle = `blur(${style.filters?.blur}px) brightness(${style.filters?.brightness}%) contrast(${style.filters?.contrast}%) saturate(${style.filters?.saturate}%)`

  const previewStyle = {
    width: "100%",
    height: "100%",
    backgroundColor: "transparent",
    background: gradientBackground,
    border: borderWithTransparency,
    outline: outlineWithTransparency,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    position: "relative" as const,
    filter: filterStyle,
    ...shapeStyle,
  }

  const iconStyle = {
    color: iconColorWithTransparency,
    stroke: strokeColorWithTransparency,
    strokeWidth: `${style.iconStroke}px`,
    position: "absolute" as const,
    transform: `translate(${style.iconPositionX}%, ${style.iconPositionY}%)`,
    width: `${style.iconSize}%`,
    height: `${style.iconSize}%`,
  }

  // Pattern overlay if enabled
  const patternOverlay = style.pattern?.enabled ? (
    <div
      style={{
        position: "absolute",
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        opacity: 1 - style.pattern.transparency,
        backgroundSize: `${style.pattern.size}px`,
        backgroundImage: `url("data:image/svg+xml,%3Csvg width='20' height='20' viewBox='0 0 20 20' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='${style.pattern.color.replace("#", "%23")}' fillOpacity='0.4' fillRule='evenodd'%3E%3Ccircle cx='3' cy='3' r='3'/%3E%3Ccircle cx='13' cy='13' r='3'/%3E%3C/g%3E%3C/svg%3E")`,
      }}
    />
  ) : null

  return (
    <div className="w-full h-full aspect-square bg-primary no-repeat  dark:bg-zinc-900 rounded-md flex items-center justify-center">
      <div style={previewStyle}>
        {patternOverlay}
        {IconComponent && <IconComponent style={iconStyle} />}
      </div>
    </div>
  )
}

function getIconComponent(iconName: string) {
  const iconSet = iconName.substring(0, 2).toLowerCase()
  switch (iconSet) {
case "ai":
      return Ai[iconName as keyof typeof Ai]
case "bs":
      return Bs[iconName as keyof typeof Bs]
case "bi":
      return Bi[iconName as keyof typeof Bi]
case "ci":
      return Ci[iconName as keyof typeof Ci]
case "cg":
      return Cg[iconName as keyof typeof Cg]
case "di":
      return Di[iconName as keyof typeof Di]
case "fi":
      return Fi[iconName as keyof typeof Fi]
case "fc":
      return Fc[iconName as keyof typeof Fc]
case "fa":
      return Fa[iconName as keyof typeof Fa]
case "fa6":
      return Fa6[iconName as keyof typeof Fa6]
case "gi":
      return Gi[iconName as keyof typeof Gi]
case "go":
      return Go[iconName as keyof typeof Go]
case "gr":
      return Gr[iconName as keyof typeof Gr]
case "hi":
      return Hi[iconName as keyof typeof Hi]
case "hi2":
      return Hi2[iconName as keyof typeof Hi2]
case "im":
      return Im[iconName as keyof typeof Im]
case "lia":
      return Lia[iconName as keyof typeof Lia]
case "io":
      return Io[iconName as keyof typeof Io]
case "io5":
      return Io5[iconName as keyof typeof Io5]
case "lu":
      return Lu[iconName as keyof typeof Lu]
case "md":
      return Md[iconName as keyof typeof Md]
case "pi":
      return Pi[iconName as keyof typeof Pi]
case "rx":
      return Rx[iconName as keyof typeof Rx]
case "ri":
      return Ri[iconName as keyof typeof Ri]
case "si":
      return Si[iconName as keyof typeof Si]
case "sl":
      return Sl[iconName as keyof typeof Sl]
case "tb":
      return Tb[iconName as keyof typeof Tb]
case "tfi":
      return Tfi[iconName as keyof typeof Tfi]
case "ti":
      return Ti[iconName as keyof typeof Ti]
case "vsc":
      return Vsc[iconName as keyof typeof Vsc]
case "wi":
      return Wi[iconName as keyof typeof Wi]
    default:
      return null

// function getIconComponent(iconName: string) {
//   const iconSet = iconName.substring(0, 2).toLowerCase()
//   switch (iconSet) {
//     case "ai":
//       return Ai[iconName as keyof typeof Ai]
//     case "bs":
//       return Bs[iconName as keyof typeof Bs]
//     case "fa":
//       return Fa[iconName as keyof typeof Fa]
//     case "md":
//       return Md[iconName as keyof typeof Md]
//     default:
//       return null
  }
}
