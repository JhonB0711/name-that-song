import { View, Text, Animated, Easing } from "react-native"
import { useEffect, useRef, useState } from "react"

import { useGameStore } from "../store/useGameStore"

const LoadingScreen = () => {
	const { loadedCount, totalCount } = useGameStore()

	const fadeAnim = useRef(new Animated.Value(0)).current
	const scaleAnim = useRef(new Animated.Value(0.9)).current

	const [dotCount, setDotCount] = useState(0)
	const [messageIndex, setMessageIndex] = useState(0)

	// Waveform bars
	const bars = useRef(
		Array.from({ length: 5 }).map(() => new Animated.Value(10)),
	).current

	// Dynamic messages when loading
	const messages = [
		"Loading Songs",
		"Fetching Tracks",
		"Tuning Beats",
		"Preparing Game",
		"Mixing Playlist",
	]

	useEffect(() => {
		// Intro animation
		Animated.parallel([
			Animated.timing(fadeAnim, {
				toValue: 1,
				duration: 800,
				useNativeDriver: true,
				easing: Easing.out(Easing.ease),
			}),
			Animated.spring(scaleAnim, {
				toValue: 1,
				friction: 4,
				useNativeDriver: true,
			}),
		]).start()

		// Dot animation
		const dotInterval = setInterval(() => {
			setDotCount((prev) => (prev + 1) % 4)
		}, 400)

		// Message rotation
		const messageInterval = setInterval(() => {
			setMessageIndex((prev) => (prev + 1) % messages.length)
		}, 2000)

		// Wave animation loop
		const animateBars = () => {
			const animations = bars.map((bar, i) =>
				Animated.sequence([
					Animated.timing(bar, {
						toValue: 40 + Math.random() * 40,
						duration: 200 + i * 80,
						useNativeDriver: false,
					}),
					Animated.timing(bar, {
						toValue: 10,
						duration: 200 + i * 80,
						useNativeDriver: false,
					}),
				]),
			)

			Animated.stagger(100, animations).start(() => animateBars())
		}

		animateBars()

		return () => {
			clearInterval(dotInterval)
			clearInterval(messageInterval)
		}
	}, [])

	const dots = ".".repeat(dotCount)

	// Progress %
	const progress =
		totalCount > 0 ? Math.floor((loadedCount / totalCount) * 100) : 0

	return (
		<View className='flex-1 items-center justify-center bg-black'>
			<Animated.View
				style={{
					opacity: fadeAnim,
					transform: [{ scale: scaleAnim }],
				}}
				className='items-center'>
				{/* Waveform */}
				<View className='flex-row items-end gap-1 h-16'>
					{bars.map((bar, i) => (
						<Animated.View
							key={i}
							style={{
								height: bar,
								width: 6,
								backgroundColor: "#a3e635",
								borderRadius: 4,
							}}
						/>
					))}
				</View>

				{/* Dynamic Loading Text */}
				<Text className='text-white text-center text-xl mt-8 w-80 tracking-widest font-extrabold'>
					{messages[messageIndex]}
					{dots}
				</Text>

				{/* Progress Text */}
				<Text className='text-gray-400 text-sm mt-2 font-mono w-full'>
					{loadedCount} / {totalCount} Songs/Tracks
				</Text>

				{/* Progress Bar */}
				<View className='w-60 h-2 bg-gray-700 rounded mt-2 overflow-hidden'>
					<View
						style={{ width: `${progress}%` }}
						className='h-full bg-green-400'
					/>
				</View>

				{/* Progress Bar, Text and Completed  */}
				<Text className='text-gray-400 text-xs mt-1 w-80 text-center'>
					{progress}% completed
				</Text>
			</Animated.View>
		</View>
	)
}

export default LoadingScreen
