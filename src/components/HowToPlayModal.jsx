import { View, Text, Pressable, Animated, ScrollView } from "react-native"

const HowToPlayModal = ({ visible, modalOpacity, modalScale, onClose }) => {
	if (!visible) return null

	return (
		<Animated.View
			style={{ opacity: modalOpacity }}
			className='absolute z-20 inset-0 bg-gray-600/60 items-center justify-center px-6'>
			<Animated.View
				style={{ transform: [{ scale: modalScale }] }}
				className='bg-blue-200/80 p-6 rounded-xl w-100 max-h-[80%]'>
				<Text className='text-xl font-extrabold text-center mb-4 tracking-widest'>
					How to Play
				</Text>

				<ScrollView showsVerticalScrollIndicator={false}>
					<Text className='text-sm leading-6 my-4 text-justify'>
						Name That Song is a fast-paced music challenge where
						your goal is to identify songs as quickly and accurately
						as possible. Each round tests your memory, reaction
						time, and familiarity with different genres.
					</Text>

					<Text className='text-sm leading-6 my-2'>
						• Choose a genre or play with "All" for a mixed
						challenge.{"\n"}• Each game consists of 10 unique songs.
						{"\n"}• A short preview clip will play for each
						question.{"\n"}• Select the correct song title from the
						given options.
					</Text>

					<Text className='text-sm leading-6 my-4'>Game Modes:</Text>

					<Text className='text-sm leading-6 my-2'>
						• Preview Mode: The song plays once for the duration of
						the round.{"\n"}• Loop Mode: The song keeps replaying
						until you answer.
					</Text>

					<Text className='text-sm leading-6 my-4'>
						Scoring System:
					</Text>

					<Text className='text-sm leading-6 my-2'>
						• Correct answers increase your score.{"\n"}• Build
						streaks to boost your multiplier.{"\n"}• Faster answers
						give bonus points.{"\n"}• Wrong answers reset your
						streak.
					</Text>

					<Text className='text-sm leading-6 my-4'>Tips:</Text>

					<Text className='text-sm leading-6 my-2 mb-4'>
						• Trust your first instinct.{"\n"}• Listen for vocals,
						rhythm, or signature sounds.{"\n"}• Use Loop Mode if you
						need more time to recognize songs.{"\n"}• Higher
						difficulty = higher rewards.
					</Text>
				</ScrollView>

				<Pressable
					onPress={onClose}
					className='bg-gray-700 px-6 py-3 rounded-sm mt-4'>
					<Text className='font-extrabold text-white text-center tracking-widest'>
						CLOSE
					</Text>
				</Pressable>
			</Animated.View>
		</Animated.View>
	)
}

export default HowToPlayModal
