import { Text, Animated } from "react-native"
import { useEffect, useRef } from "react"

export default function BlinkingText({ children }) {
	const opacity = useRef(new Animated.Value(1)).current

	useEffect(() => {
		Animated.loop(
			Animated.sequence([
				Animated.timing(opacity, {
					toValue: 0,
					duration: 500,
					useNativeDriver: true,
				}),
				Animated.timing(opacity, {
					toValue: 1,
					duration: 500,
					useNativeDriver: true,
				}),
			])
		).start()
	}, [])

	return (
		<Animated.Text style={{ opacity }} className="text-white text-center text-xl w-20">
			{children}
		</Animated.Text>
	)
}