import { create } from "zustand";
import { createAuthSlice, type AuthSlice } from "./slices/auth.slice";
import { createEditorSlice, type EditorSlice } from "./slices/editor.slice";
import { createGenerationSlice, type GenerationSlice } from "./slices/generation.slice";
import { createUISlice, type UISlice } from "./slices/ui.slice";

type AppStore = UISlice & AuthSlice & GenerationSlice & EditorSlice;

export const useAppStore = create<AppStore>()((...a) => ({
  ...createUISlice(...a),
  ...createAuthSlice(...a),
  ...createGenerationSlice(...a),
  ...createEditorSlice(...a),
}));

export const selectors = {
  sidebarCollapsed: (s: AppStore) => s.sidebarCollapsed,
  activeTheme: (s: AppStore) => s.activeTheme,
  activeWorkspaceId: (s: AppStore) => s.activeWorkspaceId,
  activeProjectId: (s: AppStore) => s.activeProjectId,
};

