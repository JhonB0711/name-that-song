import * as FileSystem from "expo-file-system/legacy"

const FILE_PATH = FileSystem.documentDirectory + "scores.json"

// Ensure file exists.
const ensureFile = async () => {
	const info = await FileSystem.getInfoAsync(FILE_PATH)
	if (!info.exists) {
		await FileSystem.writeAsStringAsync(FILE_PATH, "[]")
	}
}

// Save a new score entry.
export const saveScoreToFile = async ({
	name = "Anonymous",
	score,
	total = 10,
	genre = "all",
	time = 0,
	maxStreak = 0,
	finalMultiplier = 1,
	correctAnswers = 0,
	accuracy,
	difficulty = "easy",
}) => {
	try {
		await ensureFile()

		const newEntry = {
			id: Date.now().toString(),
			name: name.trim() || "Anonymous",
			score,
			total,
			genre,
			time,
			maxStreak,
			finalMultiplier,
			correctAnswers,
			accuracy,
			difficulty,
			date: new Date().toLocaleString(),
		}

		const existing = await FileSystem.readAsStringAsync(FILE_PATH)
		const data = existing ? JSON.parse(existing) : []

		data.push(newEntry)

		await FileSystem.writeAsStringAsync(
			FILE_PATH,
			JSON.stringify(data, null, 2),
		)
	} catch (err) {
		console.log("Error saving score:", err)
	}
}

// Read all scores.
export const readScores = async () => {
	try {
		await ensureFile()

		const content = await FileSystem.readAsStringAsync(FILE_PATH)
		return content ? JSON.parse(content) : []
	} catch {
		return []
	}
}

// Clear all scores.
export const clearScores = async () => {
	try {
		await FileSystem.writeAsStringAsync(FILE_PATH, "[]")
	} catch (e) {
		console.log("Delete error:", e)
	}
}
