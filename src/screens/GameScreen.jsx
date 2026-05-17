import { View, Text, Pressable, Image, Animated, Easing } from "react-native"
import { useEffect, useRef, useState } from "react"

import { useAudioPlayer } from "expo-audio"
import { Ionicons } from "@expo/vector-icons"

import useGameHook from "../hook/useGameHook"

import { useGameStore } from "../store/useGameStore"

import { getEstimatedBPM, getRotationDuration } from "../utils/genreUtils"

import StartGameScreen from "../components/StartGameScreen"
import SplashScreen from "../components/SplashScreen"
import BlinkingText from "../components/BlinkingText"
import SongInfo from "../components/SongInfo"
import GameOverScreen from "../components/GameOverScreen"
import QuitGameModal from "../components/QuitGameModal"
import SongOptions from "../components/SongOptions"
import PlayPauseButton from "../components/PlayPauseButton"

const GameScreen = () => {
	const {
		currentSong,
		score,
		gameOver,
		checkAnswer,
		resetGame,
		loadGame,
		isPaused,
		setIsPaused,
		endGame,
		gameActive,
		showEndConfirm,
		cancelEndGame,
		confirmEndGame,
		setIsPlayingAudio,
		multiplier,
		correctAnswers,
		maxStreak,
		streak,
		finalStats,
	} = useGameHook()

	const { roundTime, setRoundTime, audioMode, difficulty } = useGameStore()

	const player = useAudioPlayer()

	const timeoutRef = useRef(null)
	const intervalRef = useRef(null)
	const answerTimeoutRef = useRef(null)
	const iconScale = useRef(new Animated.Value(1)).current
	const iconRotate = useRef(new Animated.Value(0)).current

	const transitionLock = useRef(false)
	const animatedTime = useRef(new Animated.Value(roundTime)).current

	const [timeLeft, setTimeLeft] = useState(roundTime)
	const [selected, setSelected] = useState(null)
	const [showSplash, setShowSplash] = useState(true)

	const rotateInterpolate = iconRotate.interpolate({
		inputRange: [0, 1],
		outputRange: ["0deg", "360deg"],
	})

	const animatedWidth = animatedTime.interpolate({
		inputRange: [0, roundTime],
		outputRange: ["0%", "100%"],
		extrapolate: "clamp",
	})

	// Title icon animation.
	useEffect(() => {
		if (isPaused || showEndConfirm) {
			iconScale.stopAnimation()
			iconRotate.stopAnimation((v) => iconRotate.setValue(v))
			return
		}

		const bpm = getEstimatedBPM(currentSong, difficulty)
		const duration = getRotationDuration(bpm)

		// RESET
		iconRotate.setValue(0)
		iconScale.setValue(1)

		// PULSE (unchanged vibe)
		const pulseAnim = Animated.loop(
			Animated.sequence([
				Animated.timing(iconScale, {
					toValue: 1.15,
					duration: 600,
					useNativeDriver: true,
					easing: Easing.inOut(Easing.ease),
				}),
				Animated.timing(iconScale, {
					toValue: 1,
					duration: 600,
					useNativeDriver: true,
				}),
			]),
		)

		// BPM-based rotation
		const rotateAnim = Animated.loop(
			Animated.timing(iconRotate, {
				toValue: 1,
				duration,
				useNativeDriver: true,
				easing: Easing.linear,
			}),
		)

		pulseAnim.start()
		rotateAnim.start()

		return () => {
			pulseAnim.stop()
			rotateAnim.stop()
		}
	}, [isPaused, currentSong, showEndConfirm])

	// Audio Effect
	useEffect(() => {
		if (!currentSong?.preview) return
		if (!gameActive || gameOver || isPaused || showEndConfirm) return

		let cancelled = false
		let loopInterval = null

		const play = async () => {
			try {
				if (cancelled) return

				await player.pause()

				await player.replace({ uri: currentSong.preview })
				await player.seekTo(0)
				await player.play()

				setIsPlayingAudio(true)

				// PREVIEW MODE (play once)
				if (audioMode === "preview") {
					timeoutRef.current = setTimeout(() => {
						if (cancelled) return
						player.pause()
						setIsPlayingAudio(false)
					}, roundTime * 1000)
				}

				// LOOP MODE (keep looping)
				if (audioMode === "loop") {
					loopInterval = setInterval(async () => {
						if (cancelled) return

						try {
							await player.seekTo(0)
							await player.play()
						} catch (err) {
							console.log("Loop error:", err)
						}
					}, roundTime * 1000)
				}
			} catch (err) {
				console.log("Audio error:", err)
			}
		}

		play()

		return () => {
			cancelled = true

			if (timeoutRef.current) {
				clearTimeout(timeoutRef.current)
				timeoutRef.current = null
			}

			if (loopInterval) {
				clearInterval(loopInterval)
				loopInterval = null
			}

			player.pause()
			setIsPlayingAudio(false)
		}
	}, [
		currentSong?.preview,
		gameActive,
		gameOver,
		isPaused,
		showEndConfirm,
		audioMode,
	])

	// Timer Effect
	useEffect(() => {
	if (
		!currentSong ||
		isPaused ||
		!gameActive ||
		gameOver ||
		showEndConfirm
	)
		return

	// RESET
	animatedTime.setValue(roundTime)
	setTimeLeft(roundTime)
	setSelected(null)
	transitionLock.current = false

	// Animate countdown smoothly
	const timerAnim = Animated.timing(animatedTime, {
		toValue: 0,
		duration: roundTime * 1000,
		useNativeDriver: false,
		easing: Easing.linear,
	})

	timerAnim.start(({ finished }) => {
		if (!finished) return

		// When timer ends
		if (audioMode !== "loop" && !transitionLock.current) {
			handleAnswer(null)
		}
	})

	// Sync animated value → timeLeft state
	const listener = animatedTime.addListener(({ value }) => {
		setTimeLeft(Math.ceil(value))
	})

	return () => {
		animatedTime.stopAnimation()
		animatedTime.removeListener(listener)
	}
}, [currentSong, isPaused, showEndConfirm, audioMode])

	useEffect(() => {
		const listener = animatedTime.addListener(({ value }) => {
			setTimeLeft(Math.round(value))
		})

		return () => {
			animatedTime.removeListener(listener)
		}
	}, [])

	// Answer handler with balanced timing and no flicker.
	const handleAnswer = (answer) => {
		if (transitionLock.current) return
		transitionLock.current = true

		// Clear all timers immediately to prevent overlap
		if (intervalRef.current) {
			clearInterval(intervalRef.current)
			intervalRef.current = null
		}

		if (answerTimeoutRef.current) {
			clearTimeout(answerTimeoutRef.current)
			answerTimeoutRef.current = null
		}

		if (timeoutRef.current) {
			clearTimeout(timeoutRef.current)
			timeoutRef.current = null
		}

		setSelected(answer)

		try {
			player.pause()
		} catch {}

		// Delay answer processing slightly for better UX and to ensure audio has stopped.
		answerTimeoutRef.current = setTimeout(() => {
			checkAnswer(answer, timeLeft)
		}, 1500)
	}

	// Restart Game in Game Over button.
	const handleRestart = async () => {
		try {
			await player.pause()

			if (timeoutRef.current) clearTimeout(timeoutRef.current)
			if (intervalRef.current) clearInterval(intervalRef.current)
			if (answerTimeoutRef.current) clearTimeout(answerTimeoutRef.current)

			timeoutRef.current = null
			intervalRef.current = null
			answerTimeoutRef.current = null

			transitionLock.current = false

			setTimeLeft(30)
			setSelected(null)

			resetGame()

			setTimeout(() => loadGame(), 300)
		} catch (err) {
			console.log("Restart error:", err)
		}
	}

	// Quit Game in Game Over button
	const handleQuit = async () => {
		try {
			player.pause()

			if (timeoutRef.current) clearTimeout(timeoutRef.current)
			if (intervalRef.current) clearInterval(intervalRef.current)
			if (answerTimeoutRef.current) clearTimeout(answerTimeoutRef.current)

			timeoutRef.current = null
			intervalRef.current = null
			answerTimeoutRef.current = null

			setSelected(null)
			setTimeLeft(30)

			setIsPlayingAudio(false)
			setIsPaused(false)

			resetGame()
		} catch (e) {
			console.log("Quit error:", e)
		}
	}

	// Splash Screen
	if (showSplash) {
		return <SplashScreen onFinish={() => setShowSplash(false)} />
	}

	// Start Game Screen
	if (!currentSong) {
		return <StartGameScreen onStart={() => loadGame()} />
	}

	// Game Over Modal
	if (gameOver) {
		return (
			<GameOverScreen
				score={score}
				handleQuit={handleQuit}
				handleRestart={handleRestart}
				finalMultiplier={finalStats.multiplier}
				maxStreak={finalStats.maxStreak}
				correctAnswers={finalStats.correctAnswers}
				difficulty={difficulty}
			/>
		)
	}

	return (
		<View className='relative flex-1 items-center justify-center bg-black px-4'>
			<View className='flex-row items-center mb-4 gap-2'>
				<Animated.View
					style={{
						transform: [
							{ scale: iconScale },
							{ rotate: rotateInterpolate },
						],
					}}>
					<Ionicons name='headset' size={24} color='yellow' />
				</Animated.View>
				<Text className='text-white text-2xl font-bold text-center font-mono tracking-widest'>
					Name That Song
				</Text>
			</View>

			{/* Song Info */}
			<SongInfo currentSong={currentSong} />

			{/* Score text */}
			<View className='flex-row justify-between absolute top-20 w-full'>
				<Text className='text-blue-300 text-center w-48 text-sm'>
					<Ionicons name='trophy-outline' size={16} color='blue' />{" "}
					Score: {String(score).padStart(2, "0")}
				</Text>
				<Text className='text-red-400 text-sm w-45'>
					<Ionicons name='flash' size={16} color='red' /> Streak:{" "}
					{streak} x{multiplier.toFixed(1)}
				</Text>
			</View>

			{/* Timer */}
			{!isPaused ? (
				<View className='flex-row items-center mt-6'>
					{audioMode === "loop" && timeLeft === 0 ? (
						<Ionicons
							name='repeat'
							size={32}
							color='#e155a8'
							className='mb-1'
						/>
					) : (
						<Ionicons
							name='time'
							size={32}
							color='#a3e635'
							className='mb-1 '
						/>
					)}

					<Text
						className={`text-white text-center text-xl ${audioMode === "loop" && timeLeft === 0 ? "w-45" : "w-20"}`}>
						{audioMode === "loop" && timeLeft === 0
							? "In Loop Mode"
							: String(timeLeft).padStart(2, "0") + " sec"}
					</Text>
				</View>
			) : (
				<View className='flex-row items-center mt-6'>
					<Ionicons
						name='time'
						size={32}
						color='red'
						className='mb-1 '
					/>
					<BlinkingText>
						{String(timeLeft).padStart(2, "0")} sec
					</BlinkingText>
				</View>
			)}

			{/* Timer Bar */}
			<View
				className={`w-full h-7  rounded ${isPaused ? "bg-gray-700/50" : audioMode === "loop" && timeLeft === 0 ? "bg-red-400" : "bg-amber-200"} mt-2`}>
				<Animated.View
					className={`h-5 my-1  ${isPaused ? "bg-red-500/50" : "bg-green-500"} rounded`}
					style={{ width: animatedWidth }}
				/>
			</View>

			{/* Play/Pause Button */}
			<PlayPauseButton
				isPaused={isPaused}
				setIsPaused={setIsPaused}
				endGame={endGame}
			/>

			{/* Song Options */}
			<SongOptions
				options={currentSong.options}
				answer={currentSong.answer}
				handleAnswer={handleAnswer}
				selected={selected}
				isPaused={isPaused}
				showEndConfirm={showEndConfirm}
			/>

			{/* Quit Game Modal */}
			{showEndConfirm && (
				<QuitGameModal
					cancelEndGame={cancelEndGame}
					confirmEndGame={confirmEndGame}
				/>
			)}
		</View>
	)
}

export default GameScreen
