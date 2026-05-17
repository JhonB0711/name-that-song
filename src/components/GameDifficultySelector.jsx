import {
	View,
	Text,
	Pressable,
	Animated,
	useWindowDimensions,
} from "react-native"
import { useRef, useEffect, useState } from "react"

import { Ionicons } from "@expo/vector-icons"

import { useGameStore } from "../store/useGameStore"

const difficulties = [
	{
		key: "easy",
		label: "Easy",
		icon: <Ionicons name='happy' size={24} color='gray' />,
	},
	{
		key: "medium",
		label: "Medium",
		icon: <Ionicons name='pause' size={24} color='gray' />,
	},
	{
		key: "hard",
		label: "Hard",
		icon: <Ionicons name='flame' size={24} color='gray' />,
	},
]
const GameDifficultySelector = () => {
	const { difficulty, setDifficulty } = useGameStore()

	const translateX = useRef(new Animated.Value(0)).current
	const [width, setWidth] = useState(0)

	const index = difficulties.findIndex((d) => d.key === difficulty)

	const tabWidth = width / 3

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
			<Text className='text-gray-100 mb-3 text-xl font-extrabold font-mono'>Difficulty</Text>

			{/* Container */}
			<View
				onLayout={(e) => setWidth(e.nativeEvent.layout.width)}
				className='relative flex-row bg-gray-900 rounded p-1 overflow-hidden'>
				{/* Sliding indicator */}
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

				{difficulties.map((item) => {
					const isActive = difficulty === item.key

					return (
						<Pressable
							key={item.key}
							onPress={() => setDifficulty(item.key)}
							className='flex-1 items-center py-3 z-10 w-full'>
							<Text className='text-xl'>{item.icon}</Text>
							<Text
								className={`mt-1 font-semibold font-mono ${
									isActive ? "text-black" : "text-white"
								}` }>
								{item.label}
							</Text>
						</Pressable>
					)
				})}
			</View>
			
			<View className='mt-5 flex-row items-center gap-2'>
				<Text className='text-amber-100 leading-5 font-mono text-xs'>
					Easy (Default):
				</Text>
				<Text className='text-white  leading-5 text-xs w-full'>
					Only popular hits.					
				</Text>
			</View>
			<View className='mt-3 flex-row items-center gap-2'>
				<Text className='text-amber-100 leading-5 font-mono text-xs'>
					Medium:
				</Text>
				<Text className='text-white  leading-5 text-xs w-full'>
					Mixed of popularity and unpopular.					
				</Text>
			</View>
			<View className='mt-3 flex-row items-center gap-2'>
				<Text className='text-amber-100 leading-5 font-mono text-xs'>
					Hard:
				</Text>
				<Text className='text-white  leading-5 text-xs'>
					Deep cuts, no hints, random unpopular.					
				</Text>
			</View>
		</View>
	)
}

export default GameDifficultySelector
