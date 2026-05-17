import { FALLBACK_GENRES } from "../constants/genres"

export const searchTracks = async (queries = []) => {
	try {
		let allSongs = []
		// Use a Set to track seen track IDs and avoid duplicates.
		const seenIds = new Set()

		// Use provided queries or fallback genres if none given.
		const safeQueries = queries.length > 0 ? queries : FALLBACK_GENRES

		for (const q of safeQueries) {
			const url = `https://itunes.apple.com/search?term=${encodeURIComponent(
				q,
			)}&entity=song&limit=110`

			//console.log("FETCH:", url)

			const res = await fetch(url)

			// Read as TEXT first (For debugging and safety).
			const text = await res.text()

			// Log raw response for debugging (first 200 chars).
			//console.log("RAW RESPONSE (first 200):", text.slice(0, 200))

			// Skip if response looks like HTML (error page) or is empty.
			if (
				!text ||
				text.trim().startsWith("<") ||
				!text.trim().startsWith("{")
			) {
				console.log("Skipping (HTML or empty response) for query:", q)
				continue
			}

			// Safe JSON parse.
			let data
			try {
				data = JSON.parse(text)
			} catch (e) {
				console.log("JSON parse failed for:", q)
				continue
			}

			// Process results, ensuring have necessary fields and no duplicates.
			if (data.results?.length) {
				const normalizedQuery = q.toLowerCase().trim()
				for (const t of data.results) {
					if (!t.previewUrl || !t.trackId) continue
					if (seenIds.has(t.trackId)) continue

					const trackName = t.trackName?.toLowerCase().trim()

					// Remove songs that match the genre/query
					if (trackName === normalizedQuery) continue

					seenIds.add(t.trackId)

					allSongs.push({
						id: t.trackId,
						name: t.trackName,
						artist: t.artistName,
						preview: t.previewUrl,
						genre: t.primaryGenreName || "other",
						album: t.collectionName || "Unknown Album",
						albumArt: t.artworkUrl100?.replace(
							"100x100bb.jpg",
							"600x600bb.jpg",
						),
						year: t.releaseDate
							? new Date(t.releaseDate).getFullYear()
							: "Unknown Year",
					})
				}
			} else {
				console.log("No results for:", q)
			}
		}

		//console.log("TOTAL SONGS:", allSongs.length)

		return allSongs
	} catch (err) {
		console.log("iTunes error:", err)
		return []
	}
}
