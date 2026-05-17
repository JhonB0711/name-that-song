import { create } from "zustand"

export const useGameStore = create((set, get) => ({
	selectedGenre: "all",
	setSelectedGenre: (genre) => set({ selectedGenre: genre }),

	loading: false,
	setLoading: (loading) => set({ loading }),

	settingsOpen: false,
	setSettingsOpen: (open) => set({ settingsOpen: open }),

	difficulty: "easy", // "easy" | "medium" | "hard"
	setDifficulty: (difficulty) => set({ difficulty }),

	roundTime: 30, // 30 | 20 | 10 seconds
	setRoundTime: (time) => set({ roundTime: time }),

	audioMode: "preview", // "preview" | "loop"
	setAudioMode: (mode) => set({ audioMode: mode }),

	loadedCount: 0,
	setLoadedCount: (value) => set({ loadedCount: value }),

	totalCount: 0,
	setTotalCount: (value) => set({ totalCount: value }),
}))
