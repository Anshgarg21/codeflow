import { create } from "zustand";
import type { Trace } from "../types/trace";
import { bubbleSortTrace } from "../data/bubbleSortTrace";

type PlayerState = {
    trace: Trace
    stepIndex: number
    next: () => void
    previous: () => void
    goTo: (index: number) => void
}

export const usePlayerStore = create<PlayerState>((set) => ({
    trace: bubbleSortTrace,
    stepIndex: 0,
    next: () =>
        set((state) => ({
            stepIndex: Math.min(state.stepIndex + 1, state.trace.steps.length - 1),
        })),
    previous: () =>
        set((state) => ({
            stepIndex: Math.max(state.stepIndex - 1, 0),
        })),

    goTo: (index) =>
        set((state) => ({
            stepIndex: Math.max(0, Math.min(index, state.trace.steps.length - 1)),
        })),
}))