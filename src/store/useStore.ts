import { create } from 'zustand';
import { persist } from 'zustand/middleware';

interface AppState {
    activeFileId: number | null;
    selectedFolderId: number | null;  // Currently selected folder
    editingItemId: number | null;  // ID of item being edited
    editingItemType: 'file' | 'folder' | null;  // Type of item being edited
    expandedFolderIds: number[];
    isSidebarOpen: boolean;
    sidebarWidth: number;
    searchHighlightQuery: string | null;
    setActiveFileId: (id: number | null) => void;
    setSelectedFolderId: (id: number | null) => void;
    setEditingItem: (id: number | null, type: 'file' | 'folder' | null) => void;
    toggleFolder: (id: number) => void;
    setSidebarOpen: (isOpen: boolean) => void;
    setSidebarWidth: (width: number) => void;
    setSearchHighlightQuery: (q: string | null) => void;
}

export const useStore = create<AppState>()(persist((set) => ({
    activeFileId: null,
    selectedFolderId: null,
    editingItemId: null,
    editingItemType: null,
    expandedFolderIds: [],
    isSidebarOpen: true,
    sidebarWidth: Number(localStorage.getItem('sidebarWidth')) || 280,
    searchHighlightQuery: null,

    setActiveFileId: (id) => set({ activeFileId: id }),

    setSelectedFolderId: (id) => set({ selectedFolderId: id }),

    setEditingItem: (id, type) => set({ editingItemId: id, editingItemType: type }),

    toggleFolder: (id) =>
        set((state) => ({
            expandedFolderIds: state.expandedFolderIds.includes(id)
                ? state.expandedFolderIds.filter((fid) => fid !== id)
                : [...state.expandedFolderIds, id],
        })),

    setSidebarOpen: (isOpen) => set({ isSidebarOpen: isOpen }),

    setSidebarWidth: (width) => {
        localStorage.setItem('sidebarWidth', String(width));
        set({ sidebarWidth: width });
    },

    setSearchHighlightQuery: (q) => set({ searchHighlightQuery: q }),
}), {
    // リロード(タブ休止からの復帰・HMR 等)後も開いていたノートとフォルダ状態を復元する
    name: 'localnote-ui-state',
    partialize: (state) => ({
        activeFileId: state.activeFileId,
        selectedFolderId: state.selectedFolderId,
        expandedFolderIds: state.expandedFolderIds,
    }),
}));
