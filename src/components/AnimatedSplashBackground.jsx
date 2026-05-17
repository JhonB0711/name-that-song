import { View, Text, Animated } from "react-native"
import { useEffect, useRef } from "react"

export default function AnimatedSplashBackground({ isPlaying }) {
	const notes = useRef(
		Array.from({ length: 6 }, () => new Animated.Value(0))
	).current

	const pulse = useRef(new Animated.Value(0)).current // 🔥 beat pulse

	// 🎵 FLOATING NOTES
	useEffect(() => {
		const speed = isPlaying ? 2500 : 6000

		notes.forEach((anim, index) => {
			const loop = () => {
				anim.setValue(0)

				Animated.sequence([
					Animated.delay(index * 250),
					Animated.timing(anim, {
						toValue: 1,
						duration: speed,
						useNativeDriver: true,
					}),
				]).start(() => loop())
			}

			loop()
		})
	}, [isPlaying])

	// 🔥 BEAT PULSE LOOP
	useEffect(() => {
		const beatSpeed = isPlaying ? 600 : 1400 // fast when playing

		const loop = () => {
			Animated.sequence([
				Animated.timing(pulse, {
					toValue: 1,
					duration: beatSpeed,
					useNativeDriver: true,
				}),
				Animated.timing(pulse, {
					toValue: 0,
					duration: beatSpeed,
					useNativeDriver: true,
				}),
			]).start(() => loop())
		}

		loop()
	}, [isPlaying])

	const renderNote = (anim, x, y, symbol, color) => (
		<Animated.View
			style={{
				position: "absolute",
				left: x,
				top: y,

				opacity: anim.interpolate({
					inputRange: [0, 1],
					outputRange: [0.2, 0.9],
				}),

				transform: [
					{
						translateY: anim.interpolate({
							inputRange: [0, 1],
							outputRange: [0, isPlaying ? -300 : -100],
						}),
					},
					{
						scale: Animated.multiply(
							anim.interpolate({
								inputRange: [0, 1],
								outputRange: [0.8, 1.3],
							}),
							pulse.interpolate({
								inputRange: [0, 1],
								outputRange: [1, isPlaying ? 1.25 : 1.05], // 🔥 BEAT EFFECT
							}),
						),
					},
				],
			}}
		>
			<Text style={{ fontSize: 200, color }}>{symbol}</Text>
		</Animated.View>
	)

	return (
		<View className="absolute inset-0 bg-black">
			{renderNote(notes[0], 40, 120, "♪", "#22c55e")}
			{renderNote(notes[1], 180, 250, "♫", "#e700fc")}
			{renderNote(notes[2], 90, 420, "♬", "#fcca00")}
			{renderNote(notes[3], 250, 180, "♩", "#a3e635")}
			{renderNote(notes[4], 140, 600, "♪", "#00fcf0")}
			{renderNote(notes[5], 200, 600, "♫", "#fc6900")}
		</View>
	)
}