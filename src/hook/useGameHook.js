import { useState, useRef } from "react"

import { searchTracks } from "../api/music"

import { useGameStore } from "../store/useGameStore"

import { GENRES } from "../constants/genres"

import {
	isStrictGenreMatch,
	normalize,
	filterByDifficulty,
} from "../utils/genreUtils"

const useGameHook = () => {
	// Pull selected genre and loading state from game store.
	const {
		selectedGenre,
		loading,
		setLoading,
		setSelectedGenre,
		difficulty,
		setLoadedCount,
		setTotalCount,
		roundTime,
	} = useGameStore()

	const [questions, setQuestions] = useState([])
	const [index, setIndex] = useState(0)
	const [score, setScore] = useState(0)
	const [gameOver, setGameOver] = useState(false)
	const [sessionId, setSessionId] = useState(0)
	const [isPlayingAudio, setIsPlayingAudio] = useState(false)
	const [isPaused, setIsPaused] = useState(false)
	const [gameActive, setGameActive] = useState(false)
	const [showEndConfirm, setShowEndConfirm] = useState(false)
	const [streak, setStreak] = useState(0)
	const [correctAnswers, setCorrectAnswers] = useState(0)
	const [maxStreak, setMaxStreak] = useState(0)
	const [multiplier, setMultiplier] = useState(1)

	const currentSong = questions[index]

	const transitionRef = useRef(false)
	const sessionSongIds = useRef(new Set())

	// Memory helper to avoid repeats across games (resets on app restart).
	const usedSongIds = useRef(new Map())

	const statsRef = useRef({
		streak: 0,
		maxStreak: 0,
		multiplier: 1,
		correctAnswers: 0,
	})

	// Shuffle helper.
	const shuffle = (arr) => {
		const a = [...arr]
		for (let i = a.length - 1; i > 0; i--) {
			const j = (Math.random() * (i + 1)) | 0
			;[a[i], a[j]] = [a[j], a[i]]
		}
		return a
	}

	// Game loader. Fetches songs, builds question set, and resets state.
	const loadGame = async () => {
		setLoading(true)
		sessionSongIds.current.clear()

		try {
			const songs = await searchTracks(GENRES)

			//if (!songs?.length) return

			const pool = []
			const seenArtists = new Set()
			const artistCount = {}
			setTotalCount(songs.length)
			setLoadedCount(0)

			// Build pool of songs matching criteria.
			for (let i = 0; i < songs.length; i++) {
				const s = songs[i]

				// update progress every 20 items (smooth + performant)
				if (i % 10 === 0) {
					setLoadedCount(i + 1)
					await new Promise((r) => setTimeout(r, 5))
				}

				// Continue if missing critical data.
				if (!s.artist || !s.preview || !s.name) continue

				// Continue if genre doesn't match selected genre (unless "all" is selected).
				if (
					selectedGenre !== "all" &&
					!isStrictGenreMatch(s.genre, selectedGenre, difficulty)
				)
					continue

				// Continue if song has already been used in a previous game.
				const cooldown = usedSongIds.current.get(s.id)
				if (cooldown && cooldown > 0) continue

				if (sessionSongIds.current.has(s.id)) continue

				// Max 2 songs per artist (FIXED)
				const count = artistCount[s.artist] || 0
				if (count >= 2) continue

				artistCount[s.artist] = count + 1

				// Only track artist after passing limit
				if (seenArtists.has(s.artist)) continue
				seenArtists.add(s.artist)

				pool.push(s)

				// Pool size limit
				if (pool.length === 10000) break
			}

			const filteredPool = filterByDifficulty(
				pool,
				difficulty,
				selectedGenre,
			)

			const finalPool = filteredPool.length >= 10 ? filteredPool : pool

			// Ensure have enough songs to build a question set.
			if (finalPool.length < 10) {
				console.log("Not enough songs after difficulty filter")
				return
			}

			// Shuffle pool to ensure randomness in question generation.
			const shuffled = shuffle(finalPool)

			// Build question set of 10 songs (Song name options).
			const generated = []

			// Build question set of 10 songs (Song name options).
			for (let i = 0; i < 10; i++) {
				const song = shuffled[i]
				if (!song) continue

				// Mark song as used to avoid repeats in future games within the same app session.
				usedSongIds.current.set(song.id, 3)

				// Mark used within THIS game session
				sessionSongIds.current.add(song.id)

				// Build pool of potential wrong answers (song names from the shuffled pool, excluding the correct answer).
				const titlePool = shuffled
					.map((s) => s.name)
					.filter((t) => t && t !== song.name)

				// Remove duplicates from the wrong answer pool.
				const uniqueWrong = [...new Set(titlePool)]

				// Select 3 random wrong answers.
				const wrong = shuffle(uniqueWrong).slice(0, 3)

				// Combine correct answer with wrong answers and shuffle options.
				const options = shuffle([...new Set([...wrong, song.name])])

				// Build question object and add to generated questions array.
				generated.push({
					...song,
					title: song.name,
					options,
					answer: song.name,
				})
			}

			setQuestions(generated)
			setIndex(0)
			setScore(0)
			setGameOver(false)
			setGameActive(true)
			setSessionId((p) => p + 1)
		} finally {
			setLoading(false)
		}
	}

	// Next question helper. Advances index or ends game if at the end of the question set.
	const nextQuestion = () => {
		if (index + 1 >= questions.length) setGameOver(true)
		else setIndex((p) => p + 1)
	}

	// Check answer helper. Validates the user's answer and advances to the next question.
	const checkAnswer = (answer, timeLeftParam = 0) => {
		if (!currentSong) return
		if (transitionRef.current) return

		transitionRef.current = true
		setIsPlayingAudio(false)

		if (answer === currentSong.answer) {
			const base = 1
			const newStreak = statsRef.current.streak + 1

			statsRef.current.streak = newStreak
			statsRef.current.correctAnswers += 1
			statsRef.current.maxStreak = Math.max(
				statsRef.current.maxStreak,
				newStreak,
			)

			// Streak multiplier
			const streakBase = 1 + Math.floor(newStreak / 3)

			let difficultyMultiplier = 1
			if (difficulty === "medium") difficultyMultiplier = 1.2
			if (difficulty === "hard") difficultyMultiplier = 1.5

			const streakMultiplier = streakBase * difficultyMultiplier

			statsRef.current.multiplier = streakMultiplier

			setStreak(newStreak)
			setCorrectAnswers(statsRef.current.correctAnswers)
			setMaxStreak(statsRef.current.maxStreak)
			setMultiplier(streakMultiplier)

			// Difficulty-scaled speed bonus
			let speedMultiplier = 1
			if (difficulty === "medium") speedMultiplier = 1.3
			if (difficulty === "hard") speedMultiplier = 1.6

			const speedBonus = Math.max(
				0,
				(timeLeftParam / 10) * speedMultiplier,
			)

			// Difficulty score bonus
			let difficultyBonus = 1
			if (difficulty === "medium") difficultyBonus = 1.5
			if (difficulty === "hard") difficultyBonus = 2

			// Round time bonus
			let roundTimeMultiplier = 1
			if (roundTime === 20) roundTimeMultiplier = 1.2
			if (roundTime === 10) roundTimeMultiplier = 1.5

			const finalScore = Math.round(
				base *
					streakMultiplier *
					difficultyBonus *
					roundTimeMultiplier +
					speedBonus,
			)

			setScore((prev) => prev + finalScore)
		} else {
			// Reset streak on wrong answer.
			setStreak(0)
			setMultiplier(1)
		}

		setTimeout(() => {
			nextQuestion()
			transitionRef.current = false
		}, 800)
	}

	// End game helper. Triggers end game confirmation modal.
	const endGame = () => {
		setShowEndConfirm(true)
		setIsPaused(false)
		setGameActive(false)
		setIsPlayingAudio(false)
	}

	// Cancel end game helper. Closes confirmation modal and resumes game.
	const cancelEndGame = () => {
		setShowEndConfirm(false)
		setGameActive(true)
	}

	// Confirm end game helper. Resets game state and closes confirmation modal.
	const confirmEndGame = () => {
		setQuestions([])
		setIndex(0)
		setScore(0)
		setGameOver(true)
		setIsPaused(false)
		setGameActive(false)
		setShowEndConfirm(false)
		setIsPlayingAudio(false)
		setLoadedCount(0)
		setTotalCount(0)

		usedSongIds.current.clear()
	}

	// Reset game helper. Resets all game state.
	const resetGame = () => {
		setQuestions([])
		setIndex(0)
		setScore(0)
		setGameOver(false)
		setLoading(false)
		setIsPaused(false)
		setGameActive(false)
		setShowEndConfirm(false)
		setSessionId((p) => p + 1)
		setIsPlayingAudio(false)
		setLoadedCount(0)
		setTotalCount(0)

		statsRef.current = {
			streak: 0,
			maxStreak: 0,
			multiplier: 1,
			correctAnswers: 0,
		}

		// Clear used song IDs to allow repeats in future games after 3 game app session.
		usedSongIds.current.forEach((value, key) => {
			const next = value - 1

			if (next <= 0) {
				usedSongIds.current.delete(key)
			} else {
				usedSongIds.current.set(key, next)
			}
		})
	}

	return {
		currentSong,
		score,
		gameOver,
		loading,
		questions,
		loadGame,
		checkAnswer,
		resetGame,
		isPaused,
		setIsPaused,
		gameActive,
		endGame,
		cancelEndGame,
		confirmEndGame,
		showEndConfirm,
		isPlayingAudio,
		setIsPlayingAudio,
		streak,
		multiplier,
		correctAnswers,
		maxStreak,
		finalStats: statsRef.current,
	}
}

export default useGameHook
