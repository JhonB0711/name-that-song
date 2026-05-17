import { View, Text, Pressable, FlatList, Animated, Easing } from "react-native"
import { useEffect, useRef, useState } from "react"

import * as FileSystem from "expo-file-system/legacy"
import { File } from "expo-file-system"
import { Ionicons } from "@expo/vector-icons"

import { useGameStore } from "../store/useGameStore"

import ScoreDeleteAllConfirmModal from "./ScoreDeleteAllConfirmModal"
import ScoreboardTab from "./ScoreboardTab"
import GameSettingsTab from "./GameSettingsTab"
import AboutSettingsTab from "./AboutSettingsTab"

const FILE_PATH = FileSystem.documentDirectory + "scores.json"

const SettingsScreen = () => {
	const { settingsOpen, setSettingsOpen } = useGameStore()

	const [scores, setScores] = useState([])
	const [showConfirm, setShowConfirm] = useState(false)
	const [activeTab, setActiveTab] = useState("scoreboard")

	const file = new File(FILE_PATH)

	// Animations
	const opacity = useRef(new Animated.Value(0)).current
	const scale = useRef(new Animated.Value(0.9)).current
	const pulse = useRef(new Animated.Value(1)).current

	// Load scores
	const loadScores = async () => {
		try {
			const fileInfo = await FileSystem.getInfoAsync(FILE_PATH)

			if (!fileInfo.exists) {
				setScores([])
				return
			}

			const data = await FileSystem.readAsStringAsync(FILE_PATH)
			setScores(data ? JSON.parse(data) : [])
		} catch (e) {
			console.log("Load error:", e)
		}
	}

	// Load scores on open animation.
	useEffect(() => {
		if (settingsOpen) {
			loadScores()

			Animated.parallel([
				Animated.timing(opacity, {
					toValue: 1,
					duration: 250,
					useNativeDriver: true,
				}),
				Animated.spring(scale, {
					toValue: 1,
					friction: 6,
					useNativeDriver: true,
				}),
			]).start()

			Animated.loop(
				Animated.sequence([
					Animated.timing(pulse, {
						toValue: 1.05,
						duration: 800,
						useNativeDriver: true,
						easing: Easing.inOut(Easing.ease),
					}),
					Animated.timing(pulse, {
						toValue: 1,
						duration: 800,
						useNativeDriver: true,
					}),
				]),
			).start()
		}
	}, [settingsOpen])

	if (!settingsOpen) return null

	// Close animation.
	const handleClose = () => {
		Animated.parallel([
			Animated.timing(opacity, {
				toValue: 0,
				duration: 200,
				useNativeDriver: true,
			}),
			Animated.timing(scale, {
				toValue: 0.9,
				duration: 200,
				useNativeDriver: true,
			}),
		]).start(() => setSettingsOpen(false))
	}

	// Delete single score.
	const deleteScore = async (item) => {
		const updated = scores.filter((s) => s.id !== item.id)
		setScores(updated)
		await file.write(JSON.stringify(updated, null, 2))
	}

	// Open confirm modal to delete all scores.
	const clearAll = () => setShowConfirm(true)

	// Confirm delete all scores.
	const confirmDeleteAll = async () => {
		setScores([])
		await file.write("[]")
		setShowConfirm(false)
	}

	return (
		<View className='flex-1 items-center justify-center bg-black'>
			<View className='absolute inset-0 bg-black/70 items-center justify-center px-4'>
				<Animated.View
					style={{
						opacity,
						transform: [{ scale }],
					}}
					className='w-full h-[90%] rounded-xl p-4'>
					{/* Setting's Header/Title */}
					<Animated.Text
						style={{ transform: [{ scale: pulse }] }}
						className='text-white text-3xl font-bold mb-3 text-center tracking-widest py-4 font-mono'>
						Settings
					</Animated.Text>

					{/* Tabs Buttons */}
					<View className='flex-row justify-between mb-4'>
						<Pressable
							onPress={() => setActiveTab("scoreboard")}
							className={`w-28 px-0.5 items-center py-2 rounded ${
								activeTab === "scoreboard"
									? "bg-amber-100"
									: "bg-gray-500"
							}`}>
							<Ionicons
								name='trophy-outline'
								size={22}
								color='black'
							/>
							<Text className='text-lg text-center w-30 font-mono font-extrabold'>
								Scores
							</Text>
						</Pressable>

						<Pressable
							onPress={() => setActiveTab("game")}
							className={`w-28 px-0.5 items-center py-2 rounded ${
								activeTab === "game"
									? "bg-amber-100"
									: "bg-gray-500"
							}`}>
							<Ionicons
								name='game-controller-outline'
								size={22}
								color='black'
							/>
							<Text className='text-lg text-center w-30 font-mono font-extrabold'>
								Game
							</Text>
						</Pressable>

						<Pressable
							onPress={() => setActiveTab("about")}
							className={`w-28 px-0.5 items-center py-2 rounded  ${
								activeTab === "about"
									? "bg-amber-100"
									: "bg-gray-500"
							}`}>
							<Ionicons
								name='information-circle-outline'
								size={22}
								color='black'
							/>
							<Text className='text-lg text-center w-30 font-mono font-extrabold'>
								About
							</Text>
						</Pressable>
					</View>

					{/* Tab Contents */}
					<View className='flex-1 border-t border-gray-700/60'>
						{/* Scoreboard Tab */}
						{activeTab === "scoreboard" && (
							<ScoreboardTab
								scores={scores}
								clearAll={clearAll}
								deleteScore={deleteScore}
							/>
						)}

						{/* Game Settings Tab */}
						{activeTab === "game" && (
							<GameSettingsTab />
						)}

						{/* About/Credits Tab */}
						{activeTab === "about" && (
							<AboutSettingsTab />
						)}
					</View>
				</Animated.View>

				{/* Delete All Scores Confirm Modal */}
				{showConfirm && (
					<ScoreDeleteAllConfirmModal
						setShowConfirm={setShowConfirm}
						confirmDeleteAll={confirmDeleteAll}
					/>
				)}

				{/* Settings Close Button */}
				<View className='absolute top-16 right-0'>
					<Pressable
						onPress={handleClose}
						className='w-30 items-center'>
						<Text className='text-white font-bold w-30 text-center'>
							<Ionicons
								name='close-circle'
								size={44}
								color='red'
							/>
						</Text>
					</Pressable>
				</View>
			</View>
		</View>
	)
}

export default SettingsScreen
