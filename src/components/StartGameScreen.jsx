import { View, Text, Pressable, Animated } from "react-native"
import { useState, useEffect, useRef } from "react"

import AnimatedSplashBackground from "./AnimatedSplashBackground"
import GenreDropdown from "./GenreDropdown"
import LoadingScreen from "./LoadingScreen"
import HowToPlayModal from "./HowToPlayModal"

import { useGameStore } from "../store/useGameStore"
import useGameHook from "../hook/useGameHook"

import { Ionicons } from "@expo/vector-icons"
import SettingsScreen from "./SettingsScreen"

const StartGameScreen = ({ onStart }) => {
	const scaleAnim = useRef(new Animated.Value(0.8)).current
	const opacityAnim = useRef(new Animated.Value(0)).current
	const modalOpacity = useRef(new Animated.Value(0)).current
	const modalScale = useRef(new Animated.Value(0.9)).current

	const { isPlayingAudio } = useGameHook()
	const {
		loading,
		setSettingsOpen,
		settingsOpen,
		loadedCount,
		totalCount,
		difficulty,
		roundTime,
		audioMode,
	} = useGameStore()

	const [isGameDetailsModalOpen, setIsGameDetailsModalOpen] = useState(false)

	const infoScale = useRef(new Animated.Value(1)).current
	const infoOpacity = useRef(new Animated.Value(1)).current

	useEffect(() => {
		const loop = Animated.loop(
			Animated.sequence([
				Animated.parallel([
					Animated.timing(infoScale, {
						toValue: 1.03,
						duration: 1200,
						useNativeDriver: true,
					}),
					Animated.timing(infoOpacity, {
						toValue: 0.85,
						duration: 1200,
						useNativeDriver: true,
					}),
				]),
				Animated.parallel([
					Animated.timing(infoScale, {
						toValue: 1,
						duration: 1200,
						useNativeDriver: true,
					}),
					Animated.timing(infoOpacity, {
						toValue: 1,
						duration: 1200,
						useNativeDriver: true,
					}),
				]),
			]),
		)

		loop.start()

		return () => loop.stop()
	}, [])

	// Intro animation.
	useEffect(() => {
		Animated.parallel([
			Animated.spring(scaleAnim, {
				toValue: 1,
				useNativeDriver: true,
				friction: 5,
			}),
			Animated.timing(opacityAnim, {
				toValue: 1,
				duration: 600,
				useNativeDriver: true,
			}),
		]).start()
	}, [])

	// How to play modal animation.
	useEffect(() => {
		if (isGameDetailsModalOpen) {
			Animated.parallel([
				Animated.timing(modalOpacity, {
					toValue: 1,
					duration: 500,
					useNativeDriver: true,
				}),
				Animated.spring(modalScale, {
					toValue: 1,
					useNativeDriver: true,
					friction: 8,
				}),
			]).start()
		} else {
			modalOpacity.setValue(0)
			modalScale.setValue(0.5)
		}
	}, [isGameDetailsModalOpen])

	// Loading screen.
	if (loading) {
		return <LoadingScreen />
	}

	if (settingsOpen) {
		return <SettingsScreen />
	}

	return (
		<View className='flex-1 items-center justify-center bg-black px-6'>
			{/* Animated notes background */}
			<AnimatedSplashBackground />

			<View className='absolute top-18 right-10'>
				<Pressable>
					<Ionicons
						name='settings'
						size={28}
						color='#a3e635'
						onPress={() => setSettingsOpen(true)}
					/>
				</Pressable>
			</View>

			{/* Game Title */}
			<Animated.View
				style={{
					transform: [{ scale: scaleAnim }],
					opacity: opacityAnim,
				}}
				className='items-center mb-8'>
				<Text className='text-white text-3xl font-bold text-center tracking-widest font-mono'>
					Name That Song
				</Text>

				<Text className='text-7xl mt-4 pt-2 h-30'>🎧</Text>

				<Text className='text-gray-300 font-semibold text-center w-80 tracking-widest'>
					Listen. Think. Guess.
				</Text>
			</Animated.View>

			{/* Genre dropdown selection */}
			<GenreDropdown />

			{/* Displays difficulty, round time and audio mode */}	
			<Animated.View
				style={{
					transform: [{ scale: infoScale }],
					opacity: infoOpacity,
				}}
				className='bg-black/40 border border-amber-100/20 rounded px-4 py-2 mb-6 mt-4 w-60'>
				<View className='flex-row items-center justify-between mb-1'>
					<Text className='text-gray-400 font-mono text-xs'>
						Difficulty
					</Text>
					<Text className='text-amber-100 font-mono capitalize'>
						{difficulty}
					</Text>
				</View>

				<View className='flex-row items-center justify-between mb-1'>
					<Text className='text-gray-400 font-mono text-xs'>
						Round Time
					</Text>
					<Text className='text-amber-100 font-mono'>
						{roundTime}s
					</Text>
				</View>

				<View className='flex-row items-center justify-between'>
					<Text className='text-gray-400 font-mono text-xs'>
						Audio Mode
					</Text>
					<Text className='text-amber-100 font-mono capitalize'>
						{audioMode}
					</Text>
				</View>
			</Animated.View>

			{/* Play/Start game button */}
			<Pressable
				onPress={() => onStart?.()}
				className='flex-row bg-amber-300/40 px-10 py-4 rounded mb-2 w-50 items-center justify-evenly'>
				<Ionicons name='play' size={32} color='#a3e635' />
				<Text className='text-white font-bold text-lg text-shadow-2xs text-shadow-black text-center tracking-widest'>
					START
				</Text>
			</Pressable>

			{/* How to play game button */}
			<Pressable
				onPress={() => setIsGameDetailsModalOpen(true)}
				className='bg-gray-800/30 py-6 mt-2 rounded w-50'>
				<Text className='text-white text-center tracking-widest'>
					How To Play
				</Text>
			</Pressable>

			{/* How to play game modal */}
			{isGameDetailsModalOpen && (
				<HowToPlayModal
					visible={isGameDetailsModalOpen}
					modalOpacity={modalOpacity}
					modalScale={modalScale}
					onClose={() => setIsGameDetailsModalOpen(false)}
				/>
			)}

		</View>
	)
}
export default StartGameScreen
