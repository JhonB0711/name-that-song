import { View, Text, Image, Animated, Easing } from "react-native"
import { useEffect, useRef } from "react"

import { Ionicons } from "@expo/vector-icons"

const SongInfo = ({ currentSong }) => {
	const imageAnim = useRef(new Animated.Value(0)).current
	const infoAnim = useRef(new Animated.Value(50)).current
	const opacityAnim = useRef(new Animated.Value(0)).current

	// Animation effect Album art and Song details.
	useEffect(() => {
		// Reset animation values on song change.
		imageAnim.setValue(0)
		infoAnim.setValue(30)
		opacityAnim.setValue(0)

		// Album Art: scale + fade and slight pop on new song.
		Animated.spring(imageAnim, {
			toValue: 1,
			friction: 8,
			useNativeDriver: true,
			transform: [
				{
					scale: imageAnim.interpolate({
						inputRange: [0, 1],
						outputRange: [0.7, 1],
					}),
				},
			],
		}).start()

		// Song details: slide in from right + fade.
		Animated.sequence([
			Animated.delay(200),
			Animated.parallel([
				Animated.timing(infoAnim, {
					toValue: 0,
					duration: 500,
					useNativeDriver: true,
				}),
				Animated.timing(opacityAnim, {
					toValue: 1,
					duration: 500,
					useNativeDriver: true,
				}),
			]),
		]).start()
	}, [currentSong?.id])

	return (
		<View className='flex-row items-center mb-4 gap-4'>
			{/* Album Art */}
			<Animated.Image
				source={{ uri: currentSong.albumArt }}
				className='w-32 h-32 rounded shadow-md shadow-amber-400/40'
				resizeMode='cover'
				style={{
					opacity: opacityAnim,
					transform: [
						{
							scale: imageAnim.interpolate({
								inputRange: [0, 1],
								outputRange: [0.8, 1],
							}),
						},
					],
				}}
			/>

			{/* 📄 Details */}
			<Animated.View
				style={{
					opacity: opacityAnim,
					transform: [{ translateX: infoAnim }],
				}}
				className='flex-1 gap-2 overflow-hidden'>
				<Text className='text-sm capitalize text-blue-300 font-mono'>
					<Ionicons name='mic' size={16} color='red' /> Artist:{" "}
					{currentSong?.artist?.toLowerCase() || "Unknown Artist"}
				</Text>

				<Text className='text-blue-300 text-sm font-mono '>
					<Ionicons name='pricetag' size={16} color='fuchsia' />{" "}
					Genre:{" "}
					{currentSong?.genre?.toUpperCase() || "Unknown Genre"}
				</Text>

				<Text className='text-blue-300 text-sm capitalize font-mono'>
					<Ionicons name='calendar' size={16} color='orange' />{" "}
					Release Date: {currentSong?.year || "Unknown"}
				</Text>
			</Animated.View>
		</View>
	)
}

export default SongInfo
