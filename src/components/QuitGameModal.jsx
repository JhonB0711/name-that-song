import { View, Text, Pressable } from "react-native"

const QuitGameModal = ({ cancelEndGame, confirmEndGame }) => {
	return (
		<View className='absolute inset-0 bg-black/70 items-center justify-center px-6'>
			<View className='bg-gray-900 p-6 rounded-xl w-full'>
				<Text className='text-white text-xl text-center mb-4'>
					Quit Game?
				</Text>

				<View className='flex-row gap-3 justify-center'>
					<Pressable
						onPress={cancelEndGame}
						className='bg-green-700/60 px-6 py-3 rounded'>
						<Text className='text-white w-20 text-center'>
							Cancel
						</Text>
					</Pressable>

					<Pressable
						onPress={confirmEndGame}
						className='bg-red-500/90 px-6 py-3 rounded '>
						<Text className='text-white font-bold w-20 text-center'>
							Quit
						</Text>
					</Pressable>
				</View>
			</View>
		</View>
	)
}

export default QuitGameModal
