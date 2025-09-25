// import { useState } from 'react';
// import { FileItem, FileType } from '../types';
// import { Icons } from '@/components/cult/components/icons';
// import { Tree } from "@/components/cuicui/ui/cuicui/application-ui/tree/recursive-tree/recursive-tree";
// // import { FileItem } from "../types"
// // import { FileItem as FileItemComponent } from "./FileItem"
// // import { FileItem as FileItemType, FileType } from "../types"

// interface FileTreeProps {
//   files: FileItem[];
//   selectedFiles: string[];
//   onSelect: (id: string) => void;
//   onSelectAll: (fileIds: string[]) => void;
//   onAction: (action: string, file: FileItem) => void;
// }

// interface TreeNodeProps {
//   item: FileItem;
//   level?: number;
//   selectedFiles: string[];
//   onSelect: (id: string) => void;
//   onAction: (action: string, file: FileItem) => void;
// }

// const getFileIcon = (type: FileType) => {
//   switch (type) {
//     case 'folder':
//       return (
//         <svg
//           className="w-4 h-4 mr-2 flex-shrink-0"
//           fill="none"
//           stroke="currentColor"
//           viewBox="0 0 24 24"
//           xmlns="http://www.w3.org/2000/svg"
//         >
//           <path
//             strokeLinecap="round"
//             strokeLinejoin="round"
//             strokeWidth={2}
//             d="M3 7v10a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2h-6l-2-2H5a2 2 0 00-2 2z"
//           />
//         </svg>
//       );
//     case 'pdf':
//       return <span className="text-red-500 font-bold mr-2">PDF</span>;
//     case 'image':
//       return (
//         <svg
//           className="w-4 h-4 mr-2 flex-shrink-0"
//           fill="none"
//           stroke="currentColor"
//           viewBox="0 0 24 24"
//           xmlns="http://www.w3.org/2000/svg"
//         >
//           <path
//             strokeLinecap="round"
//             strokeLinejoin="round"
//             strokeWidth={2}
//             d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"
//           />
//         </svg>
//       );
//     case 'document':
//       return (
//         <svg
//           className="w-4 h-4 mr-2 flex-shrink-0"
//           fill="none"
//           stroke="currentColor"
//           viewBox="0 0 24 24"
//           xmlns="http://www.w3.org/2000/svg"
//         >
//           <path
//             strokeLinecap="round"
//             strokeLinejoin="round"
//             strokeWidth={2}
//             d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
//           />
//         </svg>
//       );
//     case 'code':
//       return (
//         <svg
//           className="w-4 h-4 mr-2 flex-shrink-0"
//           fill="none"
//           stroke="currentColor"
//           viewBox="0 0 24 24"
//           xmlns="http://www.w3.org/2000/svg"
//         >
//           <path
//             strokeLinecap="round"
//             strokeLinejoin="round"
//             strokeWidth={2}
//             d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4"
//           />
//         </svg>
//       );
//     default:
//       return (
//         <svg
//           className="w-4 h-4 mr-2 flex-shrink-0"
//           fill="none"
//           stroke="currentColor"
//           viewBox="0 0 24 24"
//           xmlns="http://www.w3.org/2000/svg"
//         >
//           <path
//             strokeLinecap="round"
//             strokeLinejoin="round"
//             strokeWidth={2}
//             d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
//           />
//         </svg>
//       );
//   }
// };

// const TreeNode = ({ item, level = 0, selectedFiles, onSelect, onAction }: TreeNodeProps) => {
//   const [isExpanded, setIsExpanded] = useState(false);
//   const hasChildren = item.type === 'folder' && item.items && item.items > 0;
//   const isSelected = selectedFiles.includes(item.id);

//   const toggleExpand = (e: React.MouseEvent) => {
//     e.stopPropagation();
//     if (hasChildren) {
//       setIsExpanded(!isExpanded);
//     }
//   };

//   const handleSelect = () => {
//     onSelect(item.id);
//   };

//   // Calculate padding based on level
//   const paddingLeft = level * 16 + 8; // 16px per level + 8px base

//   return (
//     <div className="w-full">
//       <div
//         className={`flex items-center py-1 px-2 rounded-md cursor-pointer hover:bg-gray-100 dark:hover:bg-gray-800 ${
//           isSelected ? 'bg-blue-100 dark:bg-blue-900' : ''
//         }`}
//         style={{ paddingLeft: `${paddingLeft}px` }}
//         onClick={handleSelect}
//       >
//         {hasChildren && (
//           <button
//             onClick={toggleExpand}
//             className="w-4 h-4 flex items-center justify-center mr-1 text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200"
//           >
//             {isExpanded ? '▼' : '▶'}
//           </button>
//         )}
//         {!hasChildren && <div className="w-4 h-4 mr-1" />} {/* Spacer for alignment */}
//         {getFileIcon(item.type)}
//         <span className="truncate">{item.name}</span>
//       </div>
//       {hasChildren && isExpanded && (
//         <div className="ml-4">
//           {/* In a real implementation, you would map through the children here */}
//           {/* For now, we're just showing a placeholder */}
//           {item.items && item.items > 0 && (
//             <div className="text-sm text-gray-500 italic py-1 px-2">
//               {item.items} item{item.items !== 1 ? 's' : ''}
//             </div>
//           )}
//         </div>
//       )}
//     </div>
//   );
// };

// export function FileTree({ item, files, selectedFiles, onSelect, onSelectAll, onAction }: FileTreeProps) {
//   const [isExpanded, setIsExpanded] = useState(false);
//   const hasChildren = item.type === 'folder' && item.items && item.items > 0;
//   const isSelected = selectedFiles.includes(item.id);

//   const toggleExpand = (e: React.MouseEvent) => {
//     e.stopPropagation();
//     if (hasChildren) {
//       setIsExpanded(!isExpanded);
//     }
//   };

//   return (
//     <div className="w-full h-full overflow-y-auto p-2">
//       <div className="text-sm font-medium text-gray-500 dark:text-gray-400 px-2 py-1">
//         EXPLORER
//       </div>
//       <div>
//         <div className="w-72 rounded-xl bg-neutral-400/10 p-4">
//           <Tree contentTree="Root">
//             {files.map((file) => (
//               <Tree contentTree={file.name} key={file.id}>
//                  {hasChildren && (
//               (file.items && file.items.map((item) => (
//               <Tree contentTree={item.name} key={item.id} depth={2}>
//               </Tree>
//               )))
//               )}
//               </Tree>
//             ))}

//           </Tree>
//         </div>
//       </div>
//       <div className="mt-1">
//         {files.map((file) => (
//           <TreeNode
//             key={file.id}
//             item={file}
//             selectedFiles={selectedFiles}
//             onSelect={onSelect}
//             onAction={onAction}
//           />
//         ))}
//       </div>
//     </div>
//   );
// }

// export default FileTree;