import { View, Text, Animated, Easing } from "react-native"
import { useEffect, useRef } from "react"

const SplashScreen = ({ onFinish }) => {
	const scale = useRef(new Animated.Value(0.6)).current
	const opacity = useRef(new Animated.Value(0)).current
	const iconScale = useRef(new Animated.Value(1)).current
	const iconRotate = useRef(new Animated.Value(0)).current

	const rotate = iconRotate.interpolate({
		inputRange: [0, 1],
		outputRange: ["0deg", "360deg"],
	})

	// Animation sequence
	useEffect(() => {
		// Main intro (unchanged feel, slightly tighter)
		Animated.sequence([
			Animated.parallel([
				Animated.timing(opacity, {
					toValue: 1,
					duration: 2000,
					useNativeDriver: true,
				}),
				Animated.spring(scale, {
					toValue: 1,
					useNativeDriver: true,
					friction: 10,
				}),
			]),

			Animated.delay(1800),

			Animated.timing(opacity, {
				toValue: 0,
				duration: 2500,
				useNativeDriver: true,
			}),
		]).start(() => {
			onFinish?.()
		})

		// Subtle icon pulse
		Animated.loop(
			Animated.sequence([
				Animated.timing(iconScale, {
					toValue: 1.15,
					duration: 700,
					useNativeDriver: true,
				}),
				Animated.timing(iconScale, {
					toValue: 1,
					duration: 700,
					useNativeDriver: true,
				}),
			]),
		).start()

		// Slow rotation
		Animated.loop(
			Animated.timing(iconRotate, {
				toValue: 1,
				duration: 6000,
				useNativeDriver: true,
				easing: Easing.linear,
			}),
		).start()
	}, [])

	return (
		<View className='flex-1 bg-black items-center justify-center'>
			<Animated.View
				style={{
					opacity,
					transform: [{ scale }],
				}}
				className='items-center'>
				<Animated.Text
					style={{
						transform: [{ scale: iconScale }, { rotate }],
					}}
					className='text-white text-6xl py-6 font-bold'>
					🎧
				</Animated.Text>

				<Text className='text-white text-3xl font-bold mt-6 font-mono tracking-widest'>
					Name That Song
				</Text>

				<Text className='text-gray-500 text-lg mt-2 px-10'>
					Music Guess Game
				</Text>
			</Animated.View>
		</View>
	)
}

export default SplashScreen
