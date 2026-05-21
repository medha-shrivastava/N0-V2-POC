import type { StateCreator } from "zustand";

export interface UISlice {
  sidebarCollapsed: boolean;
  activeTheme: "light" | "dark";
}

export const createUISlice: StateCreator<UISlice> = () => ({
  sidebarCollapsed: false,
  activeTheme: "light",
});

