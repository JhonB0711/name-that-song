import { View, Text, Pressable, Animated } from "react-native"
import { useEffect, useRef } from "react"

// Song options normalized song names.
const cleanSongText = (text = "") => {
	return text
		.toLowerCase()
		.replace(/\(.*?\)/g, "")
		.replace(/\[.*?\]/g, "")
		.replace(/\b(feat|featuring|remix|remastered|version|edit)\b.*$/g, "")
		.replace(/[^a-z0-9\s]/gi, "")
		.replace(/\s+/g, " ")
		.trim()
}

const SongOptions = ({
	options,
	handleAnswer,
	answer,
	selected,
	isPaused,
	showEndConfirm,
}) => {
	// Animations per option's buttons.
	const anims = useRef(
		options.map(() => ({
			opacity: new Animated.Value(0),
			translateY: new Animated.Value(20),
			scale: new Animated.Value(1),
		})),
	).current

	const shake = useRef(new Animated.Value(0)).current
	const pulse = useRef(new Animated.Value(1)).current

	// Stagger animation.
	useEffect(() => {
		const animations = anims.map((a) =>
			Animated.parallel([
				Animated.timing(a.opacity, {
					toValue: 1,
					duration: 300,
					useNativeDriver: true,
				}),
				Animated.timing(a.translateY, {
					toValue: 0,
					duration: 300,
					useNativeDriver: true,
				}),
			]),
		)

		Animated.stagger(80, animations).start()
	}, [options])

	// Wrong answer shake.
	const triggerShake = () => {
		shake.setValue(0)
		Animated.sequence([
			Animated.timing(shake, {
				toValue: 10,
				duration: 50,
				useNativeDriver: true,
			}),
			Animated.timing(shake, {
				toValue: -10,
				duration: 50,
				useNativeDriver: true,
			}),
			Animated.timing(shake, {
				toValue: 0,
				duration: 50,
				useNativeDriver: true,
			}),
		]).start()
	}

	// Pulse in correct answers.
	const triggerPulse = () => {
		pulse.setValue(1)
		Animated.sequence([
			Animated.spring(pulse, { toValue: 1.1, useNativeDriver: true }),
			Animated.spring(pulse, { toValue: 1, useNativeDriver: true }),
		]).start()
	}

	const pressIn = (anim) => {
		Animated.spring(anim, {
			toValue: 0.96,
			useNativeDriver: true,
		}).start()
	}

	const pressOut = (anim) => {
		Animated.spring(anim, {
			toValue: 1,
			useNativeDriver: true,
		}).start()
	}

	// Handle answer with feedback.
	const onPressAnswer = (opt, index) => {
		if (opt === answer) {
			triggerPulse()
		} else {
			triggerShake()
		}

		handleAnswer(opt)
	}

	return (
		<View className='w-full'>
			{options.map((opt, i) => {
				let bg = "bg-gray-800"

				if (selected !== null && options.includes(selected)) {
					if (opt === answer) bg = "bg-green-500"
					else if (opt === selected) bg = "bg-red-500"
				}

				return (
					<Animated.View
						key={i}
						style={{
							opacity: anims[i]?.opacity,
							transform: [
								{ translateY: anims[i]?.translateY },
								{
									translateX: opt === selected ? shake : 0,
								},
								{
									scale:
										opt === answer && selected
											? pulse
											: anims[i]?.scale,
								},
							],
						}}>
						<Pressable
							disabled={
								showEndConfirm || selected !== null || isPaused
							}
							onPressIn={() => pressIn(anims[i]?.scale)}
							onPressOut={() => pressOut(anims[i]?.scale)}
							onPress={() =>
								selected === null && onPressAnswer(opt, i)
							}
							className={`${bg} w-full p-4 rounded mb-4 ${
								isPaused || showEndConfirm ? "opacity-50" : ""
							}`}>
							<Text className='text-white text-center capitalize text-base'>
								{cleanSongText(opt)}
							</Text>
						</Pressable>
					</Animated.View>
				)
			})}
		</View>
	)
}

export default SongOptions
