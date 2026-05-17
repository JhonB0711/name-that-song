import { View, Text, Pressable } from "react-native"

const ScoreDeleteConfirmModal = ({
	setShowSingleConfirm,
	deleteScore,
	item,
}) => {
	return (
		<View className='absolute inset-0 bg-neutral-950/90 items-center justify-center'>
			<View className='bg-neutral-800 p-6 w-80 border border-amber-100/30 rounded'>
				<Text className='text-white text-center font-mono'>
					Delete {item.name}/{item.score} stat score?
				</Text>
				<Text className='text-white text-sm text-center mb-1 mt-1 font-mono'>
					This cannot be undone!
				</Text>
				<Text className='text-white text-xs text-center mb-4 mt-2 font-mono'>
					Game ID:{item.id}
				</Text>

				<View className='flex-row justify-between'>
					<Pressable
						onPress={() => setShowSingleConfirm(false)}
						className='bg-gray-600 px-4 py-2 items-center rounded'>
						<Text className='text-white w-20 text-center font-semibold font-mono'>
							Cancel
						</Text>
					</Pressable>

					<Pressable
						onPress={() => {
							deleteScore(item)
							setShowSingleConfirm(false)
						}}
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

export default ScoreDeleteConfirmModal
