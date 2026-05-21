import type { StateCreator } from "zustand";

export interface AuthSlice {
  activeWorkspaceId: string | null;
  activeProjectId: string | null;
}

export const createAuthSlice: StateCreator<AuthSlice> = () => ({
  activeWorkspaceId: "ws_1",
  activeProjectId: null,
});

