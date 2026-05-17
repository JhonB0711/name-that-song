import {
	View,
	Text,
	TextInput,
	Pressable,
	Animated,
	Easing,
} from "react-native"
import { useEffect, useRef, useState } from "react"

import { Ionicons } from "@expo/vector-icons"

import { saveScoreToFile } from "../utils/scoreLogger"

import { useGameStore } from "../store/useGameStore"

const GameOverScreen = ({
	score,
	handleRestart,
	handleQuit,
	finalMultiplier,
	maxStreak,
	correctAnswers,
	difficulty,
}) => {
	const { selectedGenre, roundTime } = useGameStore()

	const [playerName, setPlayerName] = useState("")
	const [saved, setSaved] = useState(false)
	const [skipped, setSkipped] = useState(false)

	//  Animations refs.
	const fadeAnim = useRef(new Animated.Value(0)).current
	const scaleAnim = useRef(new Animated.Value(0.85)).current
	const pulseAnim = useRef(new Animated.Value(1)).current

	// Handles saves score button
	const handleSaveScore = async () => {
		if (!playerName.trim()) return

		const totalQuestions = 10

		const accuracy =
			totalQuestions > 0
				? Math.round((correctAnswers / totalQuestions) * 100)
				: 0

		await saveScoreToFile({
			name: playerName,
			score,
			total: 10,
			genre: selectedGenre,
			time: roundTime,
			maxStreak,
			finalMultiplier,
			correctAnswers,
			accuracy,
			difficulty,
		})

		setSaved(true)
	}

	// Handles skipped save button.
	const handleSkippedSave = () => {
		setSkipped(true)
		setSaved(false)
	}

	// Initial and Looping effect animations.
	useEffect(() => {
		// Entrance animation.
		Animated.parallel([
			Animated.timing(fadeAnim, {
				toValue: 1,
				duration: 700,
				useNativeDriver: true,
				easing: Easing.out(Easing.ease),
			}),
			Animated.spring(scaleAnim, {
				toValue: 1,
				useNativeDriver: true,
				friction: 5,
			}),
		]).start()

		// Looping Pulse (Game Over and Score text).
		Animated.loop(
			Animated.sequence([
				Animated.timing(pulseAnim, {
					toValue: 1.08,
					duration: 800,
					useNativeDriver: true,
				}),
				Animated.timing(pulseAnim, {
					toValue: 1,
					duration: 800,
					useNativeDriver: true,
				}),
			]),
		).start()
	}, [])

	return (
		<Animated.View
			style={{
				opacity: fadeAnim,
				transform: [{ scale: scaleAnim }],
			}}
			className='flex-1 items-center justify-center bg-black'>
			{/* Display Game Over */}
			<Animated.Text
				style={{ transform: [{ scale: pulseAnim }] }}
				className='text-red-400 text-5xl mb-6 text-center w-full'>
				Game Over.
			</Animated.Text>

			{/* Display Score */}
			<Animated.Text
				style={{ transform: [{ scale: pulseAnim }] }}
				className='text-white text-4xl my-6 text-center w-62'>
				Your Score: {score}
			</Animated.Text>

			{/* Name Input */}
			{!saved && !skipped && (
				<View className='items-center my-4 w-full'>
					<Text className='text-gray-300 text-center text-sm font-mono w-full'>
						Enter your name to save your score:
					</Text>
					<TextInput
						placeholder='Enter your name'
						placeholderTextColor='#aaa'
						value={playerName}
						onChangeText={setPlayerName}
						className='bg-gray-200 w-80 px-3 text-2xl rounded my-4 capitalize tracking-widest'
						style={{ textAlign: "center", paddingVertical: "16" }}
					/>
				</View>
			)}

			{/* Save Button and Skip Save Score */}
			{!saved && !skipped && (
				<View className='items-center'>
					<Pressable
						onPress={handleSaveScore}
						className='bg-green-500 py-3 rounded mt-1 w-60 flex-row items-center justify-center gap-4 px-4'>
						<Ionicons
							name='save'
							size={24}
							color='green'
							className='items-center'
						/>
						<Text className='text-white tracking-widest text-center font-extrabold font-mono'>
							Save Score
						</Text>
					</Pressable>
					<Pressable
						onPress={handleSkippedSave}
						className='bg-gray-700 py-4 rounded mt-6 w-60 flex-row items-center justify-center gap-4 px-4'>
						<Ionicons
							name='stop-circle'
							size={24}
							className='items-center'
						/>
						<Text className='text-white tracking-widest text-center font-mono font-extrabold'>
							Skip Saving
						</Text>
					</Pressable>
				</View>
			)}

			{/* Play again and Quit Buttons */}
			{(saved || skipped) && (
				<View className='items-center'>
					<Pressable
						onPress={handleRestart}
						className='bg-gray-700 py-4 rounded mt-4 w-52 flex-row items-center justify-center gap-4 px-4'>
						<Ionicons
							name='play-back'
							size={24}
							color='black'
							className='items-center'
						/>
						<Text className='text-white tracking-widest text-center font-extrabold'>
							Play Again
						</Text>
					</Pressable>

					<Pressable
						onPress={handleQuit}
						className='bg-red-300 py-4 rounded mt-6 w-52 flex-row items-center justify-center gap-4 px-4'>
						<Ionicons
							name='exit'
							size={24}
							color='black'
							className='items-center'
						/>
						<Text className='font-extrabold tracking-widest text-center'>
							Quit
						</Text>
					</Pressable>
					{saved && !skipped && (
						<Text className='text-white text-center text-xl font-mono mt-10'>
							Score Successfully Saved!
						</Text>
					)}
				</View>
			)}
		</Animated.View>
	)
}

export default GameOverScreen
