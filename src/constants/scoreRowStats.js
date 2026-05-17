import Entypo from "@expo/vector-icons/Entypo"
import AntDesign from "@expo/vector-icons/AntDesign"

export const getScoreRowStats = (item) => [
	{
		icon: "bar-graph",
		label: "Difficulty",
		value: item.difficulty || "easy",
		IconLib: Entypo,
	},
	{
		icon: "checkmark-circle",
		label: "Correct Answer",
		value: item.correctAnswers || 0,
	},
	{
		icon: "flame",
		label: "Max Streak",
		value: item.maxStreak || 0,
	},
	{
		icon: "flash",
		label: "Multiplier",
		value: `x${(item.finalMultiplier || 0).toFixed(1)}`,
	},
	{
		icon: "aim",
		label: "Accuracy",
		value: `${item.accuracy || 0}%`,
		IconLib: AntDesign,
	},
	{
		icon: "price-tag",
		label: "Song Genre",
		value: item.genre?.toUpperCase(),
		IconLib: Entypo,
	},
	{
		icon: "speedometer",
		label: "Time",
		value: `${item.time}s`,
	},
]
