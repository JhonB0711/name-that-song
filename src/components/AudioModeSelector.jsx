import { View, Text, Pressable, Animated } from "react-native"
import { useRef, useEffect, useState } from "react"

import { Ionicons } from "@expo/vector-icons"

import { useGameStore } from "../store/useGameStore"

const modes = [
	{
		key: "preview",
		label: "Preview",
		icon: <Ionicons name='play' size={32} color='gray' />,
	},
	{
		key: "loop",
		label: "Loop",
		icon: (
			<Ionicons
				name='repeat'
				size={32}
				color='gray'
				className='mb-1'
			/>
		),
	},
]

const AudioModeSelector = () => {
	const { audioMode, setAudioMode } = useGameStore()

	const translateX = useRef(new Animated.Value(0)).current
	const [width, setWidth] = useState(0)

	const index = modes.findIndex((m) => m.key === audioMode)
	const tabWidth = width / modes.length

	useEffect(() => {
		if (!tabWidth) return

		Animated.spring(translateX, {
			toValue: index * tabWidth,
			useNativeDriver: true,
			friction: 8,
			tension: 80,
		}).start()
	}, [index, tabWidth])

	return (
		<View className='p-4'>
			<Text className='text-gray-100 mb-3 text-xl font-extrabold font-mono'>Audio Mode</Text>

			<View
				onLayout={(e) => setWidth(e.nativeEvent.layout.width)}
				className='relative flex-row bg-gray-900 rounded p-1 overflow-hidden'>
				{/* Slider */}
				{width > 0 && (
					<Animated.View
						style={{
							position: "absolute",
							top: 4,
							left: 4,
							width: tabWidth - 8,
							height: "100%",
							borderRadius: 10,
							backgroundColor: "#e8fad2",
							transform: [{ translateX }],
						}}
					/>
				)}

				{modes.map((item) => {
					const isActive = audioMode === item.key

					return (
						<Pressable
							key={item.key}
							onPress={() => setAudioMode(item.key)}
							className='flex-1 items-center py-3 z-10'>
							<Text className='text-lg'>{item.icon}</Text>
							<Text
								className={` mt-1 font-semibold font-mono ${
									isActive ? "text-black" : "text-white"
								}`}>
								{item.label}
							</Text>
						</Pressable>
					)
				})}
			</View>
				<View className='mt-5 flex-row items-center gap-2'>
				<Text className='text-amber-100 leading-5 font-mono text-xs'>
					Preview Mode:
				</Text>
				<Text className='text-white  leading-5 text-xs w-full'>
					Song will play once.					
				</Text>
			</View>
			<View className='mt-3 flex-row items-center gap-2'>
				<Text className='text-amber-100 leading-5 font-mono text-xs'>
					Loop mode:
				</Text>
				<Text className='text-white  leading-5 text-xs w-full'>
					Song will play in loop until you select an answer.					
				</Text>
			</View>
			
		</View>
	)
}

export default AudioModeSelector
