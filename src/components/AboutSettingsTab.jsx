import {
	View,
	Text,
	ScrollView,
	Linking,
	Pressable,
	Animated,
} from "react-native"
import { useEffect, useRef } from "react"

const AboutSettingsTab = () => {
	const openLink = (url) => {
		Linking.openURL(url).catch(() =>
			console.log("Failed to open URL:", url),
		)
	}

	// Create multiple animated values (one per section).
	const sections = useRef(
		Array.from({ length: 6 }).map(() => ({
			opacity: new Animated.Value(0),
			translateY: new Animated.Value(20),
		})),
	).current

	const scaleAnim = useRef(new Animated.Value(1)).current

	// Stagger animation.
	useEffect(() => {
		const animations = sections.map((s) =>
			Animated.parallel([
				Animated.timing(s.opacity, {
					toValue: 1,
					duration: 500,
					useNativeDriver: true,
				}),
				Animated.timing(s.translateY, {
					toValue: 0,
					duration: 500,
					useNativeDriver: true,
				}),
			]),
		)

		Animated.stagger(120, animations).start()
	}, [])

	// Press animation.
	const handlePressIn = () => {
		Animated.spring(scaleAnim, {
			toValue: 0.95,
			useNativeDriver: true,
		}).start()
	}

	const handlePressOut = () => {
		Animated.spring(scaleAnim, {
			toValue: 1,
			useNativeDriver: true,
		}).start()
	}

	return (
		<ScrollView className='flex-1' showsVerticalScrollIndicator={false}>
			<View className='p-4'>
				<View className='mt-6 px-4 '>
					{/* Title */}
					<Animated.View
						style={{
							opacity: sections[0].opacity,
							transform: [{ translateY: sections[0].translateY }],
						}}>
						<Text className='text-white text-xl font-bold mb-3 font-mono text-justify'>
							About the Game
						</Text>
					</Animated.View>

					{/* Game Paragraph 1 */}
					<Animated.View
						style={{
							opacity: sections[1].opacity,
							transform: [{ translateY: sections[1].translateY }],
						}}>
						<Text className='text-gray-400 text-sm leading-6 mb-4 font-mono text-justify'>
							Name That Song is an immersive music challenge where
							every round drops you into a fast-paced guessing
							experience. A short audio clip begins to play, and
							within seconds, you must rely on your memory,
							instinct, and rhythm recognition to identify the
							correct title. Each decision matters—react quickly,
							think sharply, and push your limits as the game
							tests how deeply you truly know the music you love.
						</Text>
					</Animated.View>

					{/* Game Paragraph 2 */}
					<Animated.View
						style={{
							opacity: sections[2].opacity,
							transform: [{ translateY: sections[2].translateY }],
						}}>
						<Text className='text-gray-400 text-sm leading-6 mb-6 font-mono text-justify'>
							Choose between Preview mode for a one-shot listening
							challenge or Loop mode for continuous playback that
							builds tension until you answer. As you play,
							streaks increase your multiplier, rewarding
							consistency and speed, while difficulty settings and
							adjustable round times let you tailor the experience
							to your skill level. Whether you're chasing high
							scores or perfect accuracy, every session becomes a
							dynamic test of timing, focus, and musical
							intuition.
						</Text>
					</Animated.View>

					{/* Developer Title */}
					<Animated.View
						style={{
							opacity: sections[3].opacity,
							transform: [{ translateY: sections[3].translateY }],
						}}>
						<Text className='text-white text-lg font-semibold mb-2 font-mono text-justify'>
							Developer
						</Text>
					</Animated.View>

					{/* Developer Text */}
					<Animated.View
						style={{
							opacity: sections[4].opacity,
							transform: [{ translateY: sections[4].translateY }],
						}}>
						<Text className='text-gray-400 text-sm leading-6 font-mono text-justify'>
							Built by Jonathan Bravo — a web and mobile
							application developer focused on creating
							interactive and engaging user experiences. This
							project was designed to combine music, speed, and
							intuition into a fun and challenging game.
						</Text>
					</Animated.View>

					{/* Links + Footer */}
					<Animated.View
						style={{
							opacity: sections[5].opacity,
							transform: [{ translateY: sections[5].translateY }],
						}}>
						<View className='items-center gap-2 mt-6 font-mono'>
							<Text className='text-gray-300 text-sm font-mono'>
								Visit my Portfolio:
							</Text>

							<Animated.View
								style={{
									transform: [{ scale: scaleAnim }],
									width: "100%",
								}}>
								<Pressable
									onPress={() =>
										openLink("https://jonathanvbravo.ca")
									}
									onPressIn={handlePressIn}
									onPressOut={handlePressOut}
									className='w-full'>
									<Text className='text-amber-400 text-sm underline text-center font-mono'>
										🌐 https://jonathanvbravo.ca
									</Text>
								</Pressable>
							</Animated.View>
						</View>

						<Text className='text-gray-500 text-xs mt-6 text-center font-mono'>
							All music previews uses iTunes api.
						</Text>

						<Text className='text-gray-500 text-xs mt-6 text-center font-mono'>
							Name That Song {"\n"}
							All Rights Reserved 2026 {"\n"}
							Version 1.0 • React Native & Expo
						</Text>
					</Animated.View>
				</View>
			</View>
		</ScrollView>
	)
}

export default AboutSettingsTab
