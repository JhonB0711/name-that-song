import {
	View,
	Text,
	Pressable,
	FlatList,
	Animated,
	ScrollView,
} from "react-native"
import { useRef, useState, useEffect, useMemo } from "react"

import { Ionicons } from "@expo/vector-icons"
import Entypo from "@expo/vector-icons/Entypo"
import MaterialIcons from "@expo/vector-icons/MaterialIcons"
import MaterialCommunityIcons from "@expo/vector-icons/MaterialCommunityIcons"

import { getScoreRowStats } from "../constants/scoreRowStats"

import ScoreDeleteConfirmModal from "./ScoreDeleteConfirmModal"

const ScoreboardTab = ({ scores, clearAll, deleteScore }) => {
	const anims = useRef(scores.map(() => new Animated.Value(0))).current

	const [filter, setFilter] = useState("all")
	const [showFilters, setShowFilters] = useState(false)
	const [genreFilter, setGenreFilter] = useState("all")
	const [accuracyFilter, setAccuracyFilter] = useState(0)
	const [timeFilter, setTimeFilter] = useState("all")
	const [difficultyFilter, setDifficultyFilter] = useState("all")

	const [showSingleConfirm, setShowSingleConfirm] = useState(false)
	const [selectedIndex, setSelectedIndex] = useState(null)

	const dropdownAnim = useRef(new Animated.Value(0)).current

	useEffect(() => {
		Animated.timing(dropdownAnim, {
			toValue: showFilters ? 1 : 0,
			duration: 250,
			useNativeDriver: false,
		}).start()
	}, [showFilters])

	const animateItem = (index) => {
		Animated.timing(anims[index], {
			toValue: 1,
			duration: 400,
			useNativeDriver: true,
		}).start()
	}

	const filteredScores = useMemo(() => {
		let data = [...scores]

		if (filter === "best") data.sort((a, b) => b.score - a.score)
		if (filter === "recent") data.reverse()

		if (genreFilter !== "all") {
			data = data.filter((s) => s.genre?.toLowerCase() === genreFilter)
		}

		if (accuracyFilter > 0) {
			data = data.filter((s) => (s.accuracy || 0) >= accuracyFilter)
		}

		if (timeFilter !== "all") {
			data = data.filter((s) => String(s.time) === timeFilter)
		}

		if (difficultyFilter !== "all") {
			data = data.filter(
				(s) => s.difficulty?.toLowerCase() === difficultyFilter,
			)
		}

		return data
	}, [
		scores,
		filter,
		genreFilter,
		accuracyFilter,
		timeFilter,
		difficultyFilter,
	])

	// Row view for stats.
	const StatRow = ({ icon, IconLib, label, value }) => {
		const IconComponent = IconLib || Ionicons

		return (
			<View className='flex-row mt-1 items-center gap-1 bg-amber-50/10 p-0.5 rounded-xs border-2 border-neutral-800'>
				<IconComponent name={icon} size={18} color='gray' />
				<Text className='text-amber-100 w-full font-bold font-mono capitalize'>
					{label}: {value}
				</Text>
			</View>
		)
	}

	return (
		<>
			{/* Delete all & Filter buttons */}
			<View className='flex-row-reverse items-center justify-between gap-6 mt-2 mb-2'>
				<Pressable
					onPress={clearAll}
					className='flex-row bg-red-400 px-4 py-2 rounded items-center gap-1'>
					<MaterialCommunityIcons
						name='delete-sweep-outline'
						size={32}
						color='black'
					/>
					<Text className='font-extrabold text-center font-mono'>
						ALL
					</Text>
				</Pressable>

				<Pressable
					onPress={() => setShowFilters((p) => !p)}
					className={`flex-row px-4 py-2  rounded items-center gap-1 ${showFilters ? "bg-amber-100" : "bg-gray-400"}`}>
					<Ionicons name='options-outline' size={32} color={showFilters ? "black" : "#4a5565"} />
					<Text className={`font-extrabold text-center font-mono ${showFilters ? "text-black" : "text-gray-600"}`}>
						Filter
					</Text>
				</Pressable>
			</View>

			{/* Filters dropdown menu */}
			<Animated.View
				style={{
					opacity: dropdownAnim,
					maxHeight: dropdownAnim.interpolate({
						inputRange: [0, 1],
						outputRange: [0, 180],
					}),
					overflow: "hidden",
				}}>
				<ScrollView
					showsVerticalScrollIndicator={false}
					className='mb-2 bg-gray-900 rounded w-full'
					contentContainerStyle={{ padding: 8 }}>
					{/* Sort filter */}
					<Text className='text-white font-mono mb-1'>Sort</Text>
					<View className='flex-row gap-2 w-full bg-neutral-700/80 p-2 rounded-xs'>
						{["all", "best", "recent"].map((f) => {
							const active = filter === f
							return (
								<Pressable
									key={f}
									onPress={() => setFilter(f)}
									className={`px-2 py-1 rounded ${
										active ? "bg-amber-100" : "bg-gray-700"
									}`}>
									<Text
										className={`font-mono capitalize ${
											active ? "text-black" : "text-white"
										}`}>
										{f === "best" ? "Best Score" : f}
									</Text>
								</Pressable>
							)
						})}
					</View>

					{/* Genre filter */}
					<Text className='text-white font-mono mt-2 mb-1'>
						Genre
					</Text>
					<ScrollView
						horizontal
						showsHorizontalScrollIndicator={false}
						className='flex-row gap-2 w-full bg-neutral-700/80 p-2 rounded-xs'>
						<View className='flex-row gap-2 w-full '>
							{[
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
							].map((g) => {
								const active = genreFilter === g
								return (
									<Pressable
										key={g}
										onPress={() => setGenreFilter(g)}
										className={`px-2 py-1 rounded-xs ${
											active
												? "bg-amber-100"
												: "bg-gray-700"
										}`}>
										<Text
											className={`font-mono capitalize ${
												active
													? "text-black"
													: "text-white"
											}`}>
											{g}
										</Text>
									</Pressable>
								)
							})}
						</View>
					</ScrollView>

					{/* Accuracy filter */}
					<Text className='text-white font-mono mt-2 mb-1'>
						Accuracy
					</Text>
					<View className='flex-row gap-2 w-full bg-neutral-700/80 p-2 rounded-xs'>
						{[0, 50, 70, 90].map((a) => {
							const active = accuracyFilter === a
							return (
								<Pressable
									key={a}
									onPress={() => setAccuracyFilter(a)}
									className={`px-2 py-1 rounded-xs ${
										active ? "bg-amber-100" : "bg-gray-700"
									}`}>
									<Text
										className={`font-mono ${
											active ? "text-black" : "text-white"
										}`}>
										{a === 0 ? "All" : `${a}%+`}
									</Text>
								</Pressable>
							)
						})}
					</View>

					{/* Time (Round time) filter */}
					<Text className='text-white font-mono mt-2 mb-1'>Time</Text>
					<View className='flex-row gap-2 w-full bg-neutral-700/80 p-2 rounded-xs'>
						{["all", "10", "20", "30"].map((t) => {
							const active = timeFilter === t
							return (
								<Pressable
									key={t}
									onPress={() => setTimeFilter(t)}
									className={`px-2 py-1 rounded-xs ${
										active ? "bg-amber-100" : "bg-gray-700"
									}`}>
									<Text
										className={`font-mono ${
											active ? "text-black" : "text-white"
										}`}>
										{t === "all" ? "All" : `${t}s`}
									</Text>
								</Pressable>
							)
						})}
					</View>

					{/* Time (Round time) filter */}
					<Text className='text-white font-mono mt-2 mb-1'>Difficulty</Text>
					<View className='flex-row gap-2 w-full bg-neutral-700/80 p-2 rounded-xs'>
						{["all", "easy", "medium", "hard"].map((d) => {
							const active = difficultyFilter === d
							return (
								<Pressable
									key={d}
									onPress={() => setDifficultyFilter(d)}
									className={`px-2 py-1 rounded-xs ${
										active ? "bg-amber-100" : "bg-gray-700"
									}`}>
									<Text
										className={`font-mono capitalize ${
											active ? "text-black" : "text-white"
										}`}>
										{d}
									</Text>
								</Pressable>
							)
						})}
					</View>
				</ScrollView>
			</Animated.View>

			{/* Scores/Stats Lists */}
			<FlatList
				data={filteredScores}
				keyExtractor={(_, i) => i.toString()}
				showsVerticalScrollIndicator={false}
				contentContainerStyle={{ paddingBottom: 20 }}
				ListEmptyComponent={
					<Text className='text-gray-400 text-center mt-14 font-mono font-extrabold text-2xl'>
						No scores yet.
					</Text>
				}
				renderItem={({ item, index }) => {
					if (!anims[index]) anims[index] = new Animated.Value(0)
					animateItem(index)

					const stats = getScoreRowStats(item)

					return (
						<Animated.View
							style={{
								opacity: anims[index],
								transform: [
									{
										translateY: anims[index].interpolate({
											inputRange: [0, 1],
											outputRange: [30, 0],
										}),
									},
								],
							}}
							className='bg-black/40 p-4 rounded mb-3 w-full border border-amber-100/30'>
							<View className='flex-row justify-between'>
								<View className='flex-row items-center gap-1'>
									<Entypo
										name='user'
										size={24}
										color='gray'
									/>
									<Text className='text-amber-100 text-lg font-extrabold font-mono'>
										{item.name}
									</Text>
								</View>

								<View className='flex-row items-center gap-1'>
									<MaterialIcons
										name='scoreboard'
										size={24}
										color='gray'
									/>
									<Text className='text-amber-100 text-lg font-bold font-mono'>
										Score {item.score}
									</Text>
								</View>
							</View>

							{stats.map((stat, i) => (
								<StatRow
									key={i}
									icon={stat.icon}
									label={stat.label}
									value={stat.value}
									IconLib={stat.IconLib}
								/>
							))}

							<Text className='text-amber-100 text-sm mt-2 w-full'>
								<Ionicons
									name='calendar-outline'
									size={18}
									color='gray'
								/>{" "}
								Date: {item.date?.toUpperCase()}
							</Text>

							<Pressable
								onPress={() => {
									setSelectedIndex(index)
									setShowSingleConfirm(true)
								}}
								className='flex-row items-center justify-center bg-red-400 mt-4 py-2 rounded'>
								<MaterialCommunityIcons
									name='delete-outline'
									size={24}
									color='black'
								/>
								<Text className='text-black text-center font-extrabold font-mono'>
									Delete
								</Text>
							</Pressable>

							{showSingleConfirm && selectedIndex === index && (
								<ScoreDeleteConfirmModal
									setShowSingleConfirm={setShowSingleConfirm}
									deleteScore={deleteScore}
									item={item}
								/>
							)}
						</Animated.View>
					)
				}}
			/>
		</>
	)
}

export default ScoreboardTab
