import { View, Text, Pressable, Animated, ScrollView } from "react-native"
import { useState, useRef, useEffect } from "react"

import { useGameStore } from "../store/useGameStore"

import { Ionicons } from "@expo/vector-icons"

const GenreDropdown = () => {
	const [open, setOpen] = useState(false)

	const { selectedGenre, setSelectedGenre } = useGameStore()

	const dropdownAnim = useRef(new Animated.Value(0)).current

	// Genre dropdown options array.
	const genreList = [
		"all",
		"pop",
		"rock",
		"hiphop",
		"alternative",
		"r&b",
		"reggae",
		"dance",
		"electronic",
		"soundtrack",
		"country",
		"jazz",
	]

	// Dropdown open/close animation.
	useEffect(() => {
		Animated.timing(dropdownAnim, {
			toValue: open ? 1 : 0,
			duration: 400,
			useNativeDriver: false,
		}).start()
	}, [open])

	// Interpolate dropdown height and opacity from animation value.
	const height = dropdownAnim.interpolate({
		inputRange: [0, 1],
		outputRange: [0, 280],
	})

	return (
		<View className='w-full relative'>
			{/* Header */}
			<Pressable
				onPress={() => setOpen((prev) => !prev)}
				className='bg-gray-500 px-2 py-6 rounded-lg flex-row justify-between items-center'>
				<View className='flex-row items-center gap-2'>
					<Ionicons name='pricetag' size={18} color='yellow' />
					<Text className='text-white text-sm font-semibold font-mono'>
						Selected Genre:
					</Text>
					<Text
						className={`text-amber-400 uppercase tracking-widest font-extrabold ${selectedGenre === "soundtrack" || selectedGenre === "alternative" || selectedGenre === "electronic" ? "tracking-tighter text-sm" : ""} font-mono`}>
						{selectedGenre}
					</Text>
				</View>
				<Text className='text-gray-400'>{open ? "▲" : "▼"}</Text>
			</Pressable>

			{/* Dropdown menu buttons */}
			<Animated.View
				style={{
					height,
					overflow: "hidden",
					opacity: dropdownAnim,
				}}
				className='bg-amber-100 rounded-b-xl mt-2 top-18 absolute z-100 pb-4 '>
				<Text className='text-center text-3xl text-gray-900'>▼</Text>

				{/* Scrollable genre options */}
				<ScrollView
					style={{ maxHeight: 280 }}
					contentContainerStyle={{
						flexDirection: "row",
						flexWrap: "wrap",
						padding: 12,
						gap: 8,
						justifyContent: "center",
					}}
					showsVerticalScrollIndicator={false}>
					{genreList.map((genre) => (
						<Pressable
							key={genre}
							onPress={() => {
								setSelectedGenre(genre)
								setOpen(false)
							}}
							className={`px-3 py-2 rounded ${
								selectedGenre === genre
									? "bg-gray-900"
									: "bg-gray-700"
							}`}>
							<Text
								className='text-white text-sm py-2 tracking-widest uppercase text-center w-80
								'>
								{genre}
							</Text>
						</Pressable>
					))}
				</ScrollView>
			</Animated.View>
		</View>
	)
}

export default GenreDropdown
