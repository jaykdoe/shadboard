import * as Ai from "react-icons/ai"
import * as Bi from "react-icons/bi"
import * as Bs from "react-icons/bs"
import * as Cg from "react-icons/cg"
import * as Ci from "react-icons/ci"
import * as Di from "react-icons/di"
import * as Fa from "react-icons/fa"
import * as Fa6 from "react-icons/fa6"
import * as Fc from "react-icons/fc"
import * as Fi from "react-icons/fi"
import * as Gi from "react-icons/gi"
import * as Go from "react-icons/go"
import * as Gr from "react-icons/gr"
import * as Hi from "react-icons/hi"
import * as Hi2 from "react-icons/hi2"
import * as Im from "react-icons/im"
import * as Io from "react-icons/io"
import * as Io5 from "react-icons/io5"
import * as Lia from "react-icons/lia"
import * as Lib from "react-icons/lib"
import * as Lu from "react-icons/lu"
import * as Md from "react-icons/md"
import * as Pi from "react-icons/pi"
import * as Ri from "react-icons/ri"
import * as Rx from "react-icons/rx"
import * as Si from "react-icons/si"
import * as Sl from "react-icons/sl"
import * as Tb from "react-icons/tb"
import * as Tfi from "react-icons/tfi"
import * as Ti from "react-icons/ti"
import * as Vsc from "react-icons/vsc"
import * as Wi from "react-icons/wi"
// import AllIcons from "./utils/AllIcons"
import DynamicIcon from "@/components/dynamic/dynamic-icon-alt"

type BookmarkPreviewProps = {
    bookmarkData: {
    url: string
    title: string
    description: string
    category: string
    tags: string[]
    iconFamily: string
    icon: string
    style: {
      iconColor: string
      iconStroke: number
      iconStrokeColor: string
      iconStrokeTransparency: number
      backgroundColor: string
      backgroundTransparency: number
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
    }
  }
}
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
//     iconFamily: string
//     icon: string
//     title: string
//   }
// }

export default function BookmarkPreview({ bookmarkData }: BookmarkPreviewProps) {
    if (!bookmarkData) {
      return null; // or return a default value, e.g. <div>No bookmark data available</div>
    }
  
// export default function BookmarkPreview({ bookmarkData }: BookmarkPreviewProps) {
  const { style, icon, title } = bookmarkData
  const IconComponent = getIconComponent(icon)

  const previewStyle = {
    backgroundColor: `rgba(${Number.parseInt(style.backgroundColor.slice(1, 3), 16)}, ${Number.parseInt(style.backgroundColor.slice(3, 5), 16)}, ${Number.parseInt(style.backgroundColor.slice(5, 7), 16)}, ${1 - style.backgroundTransparency})`,
    borderRadius: `${style.borderRadius.topLeft}px ${style.borderRadius.topRight}px ${style.borderRadius.bottomRight}px ${style.borderRadius.bottomLeft}px`,
    border: `${style.border.width}px ${style.border.style} rgba(${Number.parseInt(style.border.color.slice(1, 3), 16)}, ${Number.parseInt(style.border.color.slice(3, 5), 16)}, ${Number.parseInt(style.border.color.slice(5, 7), 16)}, ${1 - style.border.transparency})`,
    outline: `${style.outline.width}px ${style.outline.style} rgba(${Number.parseInt(style.outline.color.slice(1, 3), 16)}, ${Number.parseInt(style.outline.color.slice(3, 5), 16)}, ${Number.parseInt(style.outline.color.slice(5, 7), 16)}, ${1 - style.outline.transparency})`,
    padding: "16px",
    display: "flex",
    alignItems: "center",
    gap: "8px",
  }

  const iconStyle = {
    color: style.iconColor,
    stroke: `rgba(${Number.parseInt(style.iconStrokeColor.slice(1, 3), 16)}, ${Number.parseInt(style.iconStrokeColor.slice(3, 5), 16)}, ${Number.parseInt(style.iconStrokeColor.slice(5, 7), 16)}, ${1 - style.iconStrokeTransparency})`,
    strokeWidth: `${style.iconStroke}px`,
  }

  return (
    <div style={previewStyle}>
      {/* {IconComponent && <IconComponent style={iconStyle} size={24} />} */}
      {IconComponent && <DynamicIcon iconFamily={icon} icon={icon} style={iconStyle} width={300} height={300} />}
      <span>{title}</span>
    </div>
  )
}

function getIconComponent(iconName: string) {
  const iconSet = iconName.substring(0, 2).toLowerCase()
  switch (iconSet) {
    case "ai":
      return Ai[iconName as keyof typeof Ai]
    case "bi":
      return Bi[iconName as keyof typeof Bi]
    case "bs":
      return Bs[iconName as keyof typeof Bs]
      case "cg":
      return Cg[iconName as keyof typeof Cg]
    case "ci":
      return Ci[iconName as keyof typeof Ci]
    case "di":
      return Di[iconName as keyof typeof Di]
    case "fa":
      return Fa[iconName as keyof typeof Fa]
    case "fa6":
      return Fa6[iconName as keyof typeof Fa6]
    case "fc":
      return Fc[iconName as keyof typeof Fc]
    case "fi":
      return Fi[iconName as keyof typeof Fi]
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
    case "io":
      return Io[iconName as keyof typeof Io]
    case "io5":
      return Io5[iconName as keyof typeof Io5]
    case "lia":
      return Lia[iconName as keyof typeof Lia]
    case "lib":
      return Lib[iconName as keyof typeof Lib]
    case "lu":
      return Lu[iconName as keyof typeof Lu]
    case "md":
      return Md[iconName as keyof typeof Md]
    case "pi":
      return Pi[iconName as keyof typeof Pi]
    case "ri":
      return Ri[iconName as keyof typeof Ri]
    case "rx":
      return Rx[iconName as keyof typeof Rx]
    case "si":
      return Si[iconName as keyof typeof Si]
    case "sl":
      return Sl[iconName as keyof typeof Sl]
    case "tb":
      return Tb[iconName as keyof typeof Tb]
    case "rfi":
      return Tfi[iconName as keyof typeof Tfi]
    case "ti":
      return Ti[iconName as keyof typeof Ti]
    case "vsc":
      return Vsc[iconName as keyof typeof Vsc]
    case "wi":
      return Wi[iconName as keyof typeof Wi]
    default:
      return null
  }
}

