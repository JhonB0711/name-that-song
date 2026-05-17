import { View, Text, ScrollView } from "react-native"

import GameDifficultySelector from "./GameDifficultySelector"
import RoundTimeSelector from "./RoundTimeSelector"
import AudioModeSelector from "./AudioModeSelector"

const GameSettingsTab = () => {
	return (
		<ScrollView
			className='flex-1'
			contentContainerStyle={{ paddingBottom: 40 }}
			showsVerticalScrollIndicator={false}>
			<View>
				<Text className='text-white text-2xl text-center my-4 font-mono font-extrabold'>
					Game Settings
				</Text>

				<GameDifficultySelector />

				<View className='h-0.5 bg-gray-500/40 w-full my-4' />

				<RoundTimeSelector />

				<View className='h-0.5 bg-gray-500/40 w-full my-4' />

				<AudioModeSelector />
			</View>
		</ScrollView>
	)
}

export default GameSettingsTab
