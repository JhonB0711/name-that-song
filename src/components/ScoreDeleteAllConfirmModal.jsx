import { View, Text, Pressable } from "react-native"

const ScoreDeleteAllConfirmModal = ({ setShowConfirm, confirmDeleteAll }) => {
	return (
		<View className='absolute inset-0 bg-neutral-950/90 items-center justify-center'>
			<View className='bg-neutral-800 p-6 w-80 border border-amber-100/30 rounded'>
				<Text className='text-white text-lg text-center font-mono'>
					Delete all scores?
				</Text>
				<Text className='text-white text-sm text-center mb-4 font-mono'>
					This cannot be undone!
				</Text>

				<View className='flex-row justify-between'>
					<Pressable
						onPress={() => setShowConfirm(false)}
						className='bg-gray-600 px-4 py-2 items-center rounded'>
						<Text className='text-white w-20 text-center font-semibold font-mono'>
							Cancel
						</Text>
					</Pressable>

					<Pressable
						onPress={confirmDeleteAll}
						className='bg-red-500 px-4 py-2 rounded'>
						<Text className='text-white w-20 text-center font-semibold font-mono'>
							Delete
						</Text>
					</Pressable>
				</View>
			</View>
		</View>
	)
}

export default ScoreDeleteAllConfirmModal
