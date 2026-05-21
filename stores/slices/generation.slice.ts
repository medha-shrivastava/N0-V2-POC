import type { StateCreator } from "zustand";

export interface GenerationSlice {
  prompt: string;
  status: "idle" | "running" | "done" | "error";
  streamBuffer: string;
  generatedFiles: string[];
}

export const createGenerationSlice: StateCreator<GenerationSlice> = () => ({
  prompt: "",
  status: "idle",
  streamBuffer: "",
  generatedFiles: [],
});

