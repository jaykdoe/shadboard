import { useState, useReducer, useCallback } from 'react';
import { FileItem, FileManagerState, FileAction } from '../types';
import { sampleFiles } from '../utils/fileUtils';

type FileManagerActions = {
  setFiles: (files: FileItem[]) => void;
  setSelectedFiles: (ids: string[]) => void;
  setViewMode: (mode: 'list' | 'grid' | 'tree') => void;
  setCurrentPath: (path: string[]) => void;
  setSearchQuery: (query: string) => void;
  setActiveFile: (file: FileItem | null) => void;
  setUploadProgress: (progress: number) => void;
  setUploadingFile: (filename: string) => void;
  setNewFolderName: (name: string) => void;
  setNewFileName: (name: string) => void;
  toggleModal: (modal: keyof FileManagerState['modals'], value: boolean) => void;
  toggleSelection: (id: string) => void;
  toggleSelectAll: (fileIds: string[]) => void;
};

const initialState: FileManagerState = {
  files: sampleFiles,
  selectedFiles: [],
  viewMode: 'list',
  currentPath: ['Home'],
  searchQuery: '',
  activeFile: null,
  uploadProgress: 0,
  uploadingFile: '',
  newFolderName: '',
  newFileName: '',
  modals: {
    upload: false,
    newFolder: false,
    rename: false,
    delete: false,
    move: false,
    preview: false,
  },
};

function fileManagerReducer(state: FileManagerState, action: FileAction): FileManagerState {
  switch (action.type) {
    case 'SET_FILES':
      return { ...state, files: action.payload };
    case 'SET_SELECTED_FILES':
      return { ...state, selectedFiles: action.payload };
    case 'SET_VIEW_MODE':
      return { ...state, viewMode: action.payload };
    case 'SET_CURRENT_PATH':
      return { ...state, currentPath: action.payload, selectedFiles: [] };
    case 'SET_SEARCH_QUERY':
      return { ...state, searchQuery: action.payload };
    case 'SET_ACTIVE_FILE':
      return { ...state, activeFile: action.payload };
    case 'SET_UPLOAD_PROGRESS':
      return { ...state, uploadProgress: action.payload };
    case 'SET_UPLOADING_FILE':
      return { ...state, uploadingFile: action.payload };
    case 'SET_NEW_FOLDER_NAME':
      return { ...state, newFolderName: action.payload };
    case 'SET_NEW_FILE_NAME':
      return { ...state, newFileName: action.payload };
    case 'TOGGLE_MODAL':
      return {
        ...state,
        modals: {
          ...state.modals,
          [action.modal]: action.value,
        },
      };
    default:
      return state;
  }
}

export const useFileManager = (): [FileManagerState, FileManagerActions] => {
  const [state, dispatch] = useReducer(fileManagerReducer, initialState);

  const toggleSelection = useCallback((id: string) => {
    dispatch({
      type: 'SET_SELECTED_FILES',
      payload: state.selectedFiles.includes(id)
        ? state.selectedFiles.filter((fileId) => fileId !== id)
        : [...state.selectedFiles, id],
    });
  }, [state.selectedFiles]);

  const toggleSelectAll = useCallback((fileIds: string[]) => {
    dispatch({
      type: 'SET_SELECTED_FILES',
      payload: state.selectedFiles.length === fileIds.length ? [] : [...fileIds],
    });
  }, [state.selectedFiles.length]);

  const actions: FileManagerActions = {
    setFiles: (files) => dispatch({ type: 'SET_FILES', payload: files }),
    setSelectedFiles: (ids) => dispatch({ type: 'SET_SELECTED_FILES', payload: ids }),
    setViewMode: (mode) => dispatch({ type: 'SET_VIEW_MODE', payload: mode }),
    setCurrentPath: (path) => dispatch({ type: 'SET_CURRENT_PATH', payload: path }),
    setSearchQuery: (query) => dispatch({ type: 'SET_SEARCH_QUERY', payload: query }),
    setActiveFile: (file) => dispatch({ type: 'SET_ACTIVE_FILE', payload: file }),
    setUploadProgress: (progress) => dispatch({ type: 'SET_UPLOAD_PROGRESS', payload: progress }),
    setUploadingFile: (filename) => dispatch({ type: 'SET_UPLOADING_FILE', payload: filename }),
    setNewFolderName: (name) => dispatch({ type: 'SET_NEW_FOLDER_NAME', payload: name }),
    setNewFileName: (name) => dispatch({ type: 'SET_NEW_FILE_NAME', payload: name }),
    toggleModal: (modal, value) => dispatch({ type: 'TOGGLE_MODAL', modal, value }),
    toggleSelection,
    toggleSelectAll,
  };

  return [state, actions];
};
