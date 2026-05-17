import { View, Text, Pressable, Animated } from "react-native"
import { useRef, useEffect, useState } from "react"

import { Ionicons } from "@expo/vector-icons"

import { useGameStore } from "../store/useGameStore"

const times = [
	{
		value: 10,
		label: "10s",
		icon: <Ionicons name='hourglass' size={14} color='gray' />,
	},
	{
		value: 20,
		label: "20s",
		icon: <Ionicons name='hourglass' size={14} color='gray' />,
	},
	{
		value: 30,
		label: "30s",
		icon: <Ionicons name='hourglass' size={14} color='gray' />,
	},
]

const RoundTimeSelector = () => {
	const { roundTime, setRoundTime } = useGameStore()

	const translateX = useRef(new Animated.Value(0)).current
	const [width, setWidth] = useState(0)

	const index = times.findIndex((t) => t.value === roundTime)
	const tabWidth = width / times.length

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
			<Text className='text-gray-100 mb-3 text-xl font-extrabold font-mono'>Round Time</Text>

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
							borderRadius: 4,
							backgroundColor: "#e8fad2",
							transform: [{ translateX }],
						}}
					/>
				)}

				{times.map((item) => {
					const isActive = roundTime === item.value

					return (
						<Pressable
							key={item.value}
							onPress={() => setRoundTime(item.value)}
							className='flex-1 items-center py-3 z-10'>
							<View className='flex-row'>
								{Array.from({ length: item.value / 10 }).map(
									(_, i) => (
										<Text key={i} className='text-lg'>
											{item.icon}
										</Text>
									),
								)}
							</View>

							<Text
								className={`mt-1 font-semibold font-mono ${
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
					30s / Default:
				</Text>
				<Text className='text-white  leading-5 text-xs w-full'>
					30 seconds song preview.
				</Text>
			</View>
			<View className='mt-3 flex-row items-center gap-2'>
				<Text className='text-amber-100 leading-5 font-mono text-xs'>
					20s:
				</Text>
				<Text className='text-white  leading-5 text-xs w-full'>
					20 seconds song preview.
				</Text>
			</View>
			<View className='mt-3 flex-row items-center gap-2'>
				<Text className='text-amber-100 leading-5 font-mono text-xs'>
					10s:
				</Text>
				<Text className='text-white  leading-5 text-xs'>
					10 seconds song preview (short).
				</Text>
			</View>
		</View>
	)
}

export default RoundTimeSelector
