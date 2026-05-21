import type { StateCreator } from "zustand";

export interface EditorSlice {
  openFiles: string[];
  activeFileIndex: number;
  unsavedChanges: boolean;
  editorLayout: "single" | "split";
}

export const createEditorSlice: StateCreator<EditorSlice> = () => ({
  openFiles: [],
  activeFileIndex: 0,
  unsavedChanges: false,
  editorLayout: "single",
});

