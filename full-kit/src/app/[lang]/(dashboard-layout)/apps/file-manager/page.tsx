"use client"

import { useState, useCallback } from "react"
import { Tabs, TabsContent } from "@/components/ui/tabs"
import { Card, CardContent, CardHeader } from "@/components/ui/card"
import { useFileManager } from "./hooks/useFileManager"
import { filterFiles } from "./utils/fileUtils"
import ComplexTree from "./components/complex-tree"
import { 
  Breadcrumbs, 
  Toolbar, 
  EmptyState, 
  FileTable, 
  FileGrid,
  FileTree,
  UploadModal,
  NewFolderModal,
  RenameModal,
  DeleteModal,
  PreviewModal
} from "./components"

export default function FileManager() {
  const [
    state,
    {
      setFiles,
      setSelectedFiles,
      setViewMode,
      setCurrentPath,
      setSearchQuery,
      setActiveFile,
      setUploadProgress,
      setUploadingFile,
      setNewFolderName,
      setNewFileName,
      toggleModal,
      toggleSelection,
      toggleSelectAll,
    }
  ] = useFileManager()
  
  const {
    files,
    selectedFiles,
    viewMode,
    currentPath,
    searchQuery,
    activeFile,
    uploadProgress,
    uploadingFile,
    newFolderName,
    newFileName,
    modals
  } = state

  // Filter files based on current path and search query
  const filteredFiles = filterFiles(files, currentPath, searchQuery)

  // Handle folder navigation
  const navigateToFolder = useCallback((folder: any) => {
    if (folder.type === "folder") {
      setCurrentPath([...folder.path, folder.name])
      setSelectedFiles([])
    }
  }, [setCurrentPath, setSelectedFiles])

  // Handle breadcrumb navigation
  const navigateToBreadcrumb = useCallback((index: number) => {
    setCurrentPath(currentPath.slice(0, index + 1))
    setSelectedFiles([])
  }, [currentPath, setCurrentPath, setSelectedFiles])

  // Handle file actions
  const handleFileAction = useCallback((action: string, file: any) => {
    setActiveFile(file)

    switch (action) {
      case "open":
        if (file.type === "folder") {
          navigateToFolder(file)
        } else {
          toggleModal('preview', true)
        }
        break
      case "rename":
        setNewFileName(file.name)
        toggleModal('rename', true)
        break
      case "move":
        toggleModal('move', true)
        break
      case "delete":
        toggleModal('delete', true)
        break
      case "preview":
        toggleModal('preview', true)
        break
      case "download":
        // Handle download
        console.log("Downloading file:", file.name)
        break
      default:
        break
    }
  }, [navigateToFolder, setActiveFile, setNewFileName, toggleModal])

  // Handle bulk actions
  const handleBulkAction = useCallback((action: string) => {
    switch (action) {
      case "delete":
        toggleModal('delete', true)
        break
      case "move":
        toggleModal('move', true)
        break
      case "download":
        // Handle bulk download
        console.log("Downloading files:", selectedFiles)
        break
      default:
        break
    }
  }, [selectedFiles, toggleModal])

  // Simulate file upload
  const handleFileUpload = useCallback((file: File) => {
    const fileName = file.name
    setUploadingFile(fileName)
    setUploadProgress(0)

    const interval = setInterval(() => {
      setUploadProgress((prev: number) => {
        if (prev >= 100) {
          clearInterval(interval)

          // Add the new file to the list
          const newFile = {
            id: Date.now().toString(),
            name: fileName,
            type: fileName.endsWith(".pdf")
              ? "pdf"
              : fileName.endsWith(".jpg") || fileName.endsWith(".png")
                ? "image"
                : fileName.endsWith(".docx") || fileName.endsWith(".txt")
                  ? "document"
                  : fileName.endsWith(".js") || fileName.endsWith(".ts")
                    ? "code"
                    : "other",
            size: "1.2 MB",
            modified: new Date(),
            path: [...currentPath],
          }

          setFiles((prev: any) => [...prev, newFile])
          toggleModal('upload', false)
          setUploadingFile("")
          return 0
        }
        return prev + 10
      })
    }, 300)
  }, [currentPath, setFiles, setUploadingFile, setUploadProgress, toggleModal])

  // Create new folder
  const createNewFolder = useCallback(() => {
    if (newFolderName.trim() === "") return

    const newFolder = {
      id: Date.now().toString(),
      name: newFolderName,
      type: "folder" as const,
      size: "",
      items: 0,
      modified: new Date(),
      path: [...currentPath],
    }

    setFiles((prev: any) => [...prev, newFolder])
    setNewFolderName("")
    toggleModal('newFolder', false)
  }, [currentPath, newFolderName, setFiles, setNewFolderName, toggleModal])

  // Rename file/folder
  const renameFile = useCallback(() => {
    if (!activeFile || newFileName.trim() === "") return

    setFiles((prev: any) => 
      prev.map((file: any) => 
        file.id === activeFile.id ? { ...file, name: newFileName } : file
      )
    )

    toggleModal('rename', false)
    setActiveFile(null)
  }, [activeFile, newFileName, setFiles, setActiveFile, toggleModal])

  // Delete file/folder
  const deleteFiles = useCallback(() => {
    if (selectedFiles.length > 0) {
      setFiles((prev: any) => prev.filter((file: any) => !selectedFiles.includes(file.id)))
      setSelectedFiles([])
    } else if (activeFile) {
      setFiles((prev: any) => prev.filter((file: any) => file.id !== activeFile.id))
      setActiveFile(null)
    }

    toggleModal('delete', false)
  }, [activeFile, selectedFiles, setFiles, setSelectedFiles, setActiveFile, toggleModal])

  // Handle file selection
  const handleSelect = useCallback((id: string) => {
    toggleSelection(id)
  }, [toggleSelection])

  // Handle select all
  const handleSelectAll = useCallback((fileIds: string[]) => {
    toggleSelectAll(fileIds)
  }, [toggleSelectAll])

  return (
    <Card className="w-full max-w-6xl mx-auto shadow-md">
      <CardHeader className="p-4 border-b">
        <Breadcrumbs currentPath={currentPath} onNavigate={navigateToBreadcrumb} />
      </CardHeader>

      <Toolbar
        searchQuery={searchQuery}
        viewMode={viewMode}
        selectedCount={selectedFiles.length}
        onSearchChange={setSearchQuery}
        onViewModeChange={setViewMode}
        onNewFolder={() => toggleModal('newFolder', true)}
        onUpload={() => toggleModal('upload', true)}
        onDeselect={() => setSelectedFiles([])}
        onBulkAction={handleBulkAction}
      />

      <CardContent className="p-0">
        <Tabs value={viewMode} onValueChange={(value) => setViewMode(value as "list" | "grid" | "tree")}>
          <TabsContent value="list" className="m-0">
            {filteredFiles.length > 0 ? (
              <FileTable
                files={filteredFiles}
                selectedFiles={selectedFiles}
                onSelect={handleSelect}
                onSelectAll={handleSelectAll}
                onAction={handleFileAction}
              />
            ) : (
              <EmptyState
                searchQuery={searchQuery}
                onNewFolder={() => toggleModal('newFolder', true)}
                onUpload={() => toggleModal('upload', true)}
              />
            )}
          </TabsContent>

          <TabsContent value="grid" className="m-0">
            {filteredFiles.length > 0 ? (
              <FileGrid
                files={filteredFiles}
                selectedFiles={selectedFiles}
                onSelect={handleSelect}
                onAction={handleFileAction}
              />
            ) : (
              <EmptyState
                searchQuery={searchQuery}
                onNewFolder={() => toggleModal('newFolder', true)}
                onUpload={() => toggleModal('upload', true)}
              />
            )}
          </TabsContent>
          <TabsContent value="tree" className="m-0">
            {filteredFiles.length > 0 ? (
              <><FileTree
                files={filteredFiles}
                selectedFiles={selectedFiles}
                onSelect={handleSelect}
                onSelectAll={handleSelectAll}
                onAction={handleFileAction} />
                <ComplexTree />
              </>
            ) : (
              <EmptyState
                searchQuery={searchQuery}
                onNewFolder={() => toggleModal('newFolder', true)}
                onUpload={() => toggleModal('upload', true)}
              />
            )}
          </TabsContent>
        </Tabs>
      </CardContent>

      {/* Modals */}
      <UploadModal
        isOpen={modals.upload}
        onClose={() => toggleModal('upload', false)}
        onUpload={handleFileUpload}
        uploadProgress={uploadProgress}
        uploadingFile={uploadingFile}
      />

      <NewFolderModal
        isOpen={modals.newFolder}
        onClose={() => toggleModal('newFolder', false)}
        onSubmit={createNewFolder}
        folderName={newFolderName}
        setFolderName={setNewFolderName}
      />

      <RenameModal
        isOpen={modals.rename}
        onClose={() => toggleModal('rename', false)}
        onSubmit={renameFile}
        fileName={newFileName}
        setFileName={setNewFileName}
        file={activeFile}
      />

      <DeleteModal
        isOpen={modals.delete}
        onClose={() => toggleModal('delete', false)}
        onConfirm={deleteFiles}
        file={activeFile}
        selectedCount={selectedFiles.length}
      />

      <PreviewModal
        isOpen={modals.preview}
        onClose={() => toggleModal('preview', false)}
        file={activeFile}
        onDownload={() => handleFileAction("download", activeFile)}
      />
    </Card>
  )
}
