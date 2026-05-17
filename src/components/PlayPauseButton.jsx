import { View, Text, Pressable } from 'react-native'

import { Ionicons } from '@expo/vector-icons'

const PlayPauseButton = ({ isPaused, setIsPaused, endGame }) => {
  return (
   <View className='flex-row gap-3 my-4'>
                <Pressable
                    onPress={() => setIsPaused((p) => !p)}
                    className=' rounded w-30 items-center'>
                    <Text className='text-white font-bold'>
                        {isPaused ? (
                            <Ionicons name='play' size={48} color='white' />
                        ) : (
                            <Ionicons name='pause' size={48} color='red' />
                        )}
                    </Text>
                </Pressable>
   
                <Pressable
                    onPress={endGame}
                    className=' rounded w-30 items-center'>
                    <Text className='text-white font-bold'>
                        <Ionicons name='exit' size={48} color='red' />
                    </Text>
                </Pressable>
            </View>
  )
}

export default PlayPauseButton