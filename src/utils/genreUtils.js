// Normalization helper
export const normalize = (str) =>
	str
		?.toLowerCase()
		.normalize("NFD")
		.replace(/[\u0300-\u036f]/g, "")
		.replace(/\(.*?\)/g, "") // remove (feat...)
		.replace(/\b(remix|remastered|feat|featuring|version|edit)\b/g, "")
		.replace(/[^a-z0-9&\s]/g, "")
		.replace(/\s+/g, " ")
		.trim()

// Strict genre match
export const isStrictGenreMatch = (songGenre, selectedGenre, difficulty) => {
	const g = normalize(songGenre)

	// ALL MODE = curated global pool (NOT everything)
	if (selectedGenre === "all") {
		// EASY → only popular / mainstream vibes
		if (difficulty === "easy") {
			return (
				g.includes("pop") ||
				g.includes("rock") ||
				g.includes("hiphop") ||
				g.includes("r&b") ||
				g.includes("soul") ||
				g.includes("dance")
			)
		}

		// MEDIUM → broader but still controlled
		if (difficulty === "medium") {
			return (
				g.includes("pop") ||
				g.includes("rock") ||
				g.includes("hiphop") ||
				g.includes("r&b") ||
				g.includes("dance") ||
				g.includes("electronic") ||
				g.includes("country") ||
				g.includes("alternative")
			)
		}

		// HARD → everything except pure noise genres
		if (difficulty === "hard") {
			return (
				!g.includes("audiobook") &&
				!g.includes("podcast") &&
				(g.includes("pop") ||
					g.includes("rock") ||
					g.includes("hiphop") ||
					g.includes("r&b") ||
					g.includes("dance") ||
					g.includes("electronic") ||
					g.includes("country") ||
					g.includes("jazz") ||
					g.includes("reggae") ||
					g.includes("alternative") ||
					g.includes("soundtrack"))
			)
		}
	}

	// POP
	if (selectedGenre === "pop" && difficulty === "easy") {
		return g.includes("pop")
	}

	if (selectedGenre === "pop" && difficulty === "medium") {
		return g.includes("pop") || g.includes("newwave")
	}

	if (selectedGenre === "pop" && difficulty === "hard") {
		return (
			g.includes("pop") ||
			g.includes("newwave") ||
			g.includes("afrobeats")
		)
	}

	// ROCK
	if (selectedGenre === "rock" && difficulty === "easy") {
		return g.includes("rock") || g.includes("metal")
	}

	if (selectedGenre === "rock" && difficulty === "medium") {
		return (
			g.includes("rock") ||
			g.includes("metal") ||
			g.includes("punk") ||
			g.includes("emo") ||
			g.includes("funk") ||
			g.includes("grunge")
		)
	}

	if (selectedGenre === "rock" && difficulty === "hard") {
		return (
			g.includes("rock") ||
			g.includes("metal") ||
			g.includes("punk") ||
			g.includes("screamo") ||
			g.includes("emo") ||
			g.includes("funk") ||
			g.includes("grunge")
		)
	}

	// HIPHOP
	if (selectedGenre === "hiphop") {
		return g.includes("hiphop") || g.includes("rap")
	}

	// ALTERNATIVE
	if (selectedGenre === "alternative") {
		return g.includes("alternative")
	}

	// R&B
	if (selectedGenre === "r&b" && difficulty === "easy") {
		return g.includes("r&b") || g.includes("soul") || g.includes("rnb")
	}

	if (
		selectedGenre === "r&b" &&
		(difficulty === "medium" || difficulty === "hard")
	) {
		return (
			g.includes("r&b") ||
			g.includes("soul") ||
			g.includes("contemporaryr&b") ||
			g.includes("urbancontemporary") ||
			g.includes("neosoul") ||
			g.includes("rnb")
		)
	}

	// REGGAE
	if (selectedGenre === "reggae") return g.includes("reggae")

	// DANCE
	if (selectedGenre === "dance") {
		return (
			g.includes("dance") ||
			g.includes("disco") ||
			g.includes("dancehall") ||
			g.includes("moderndancehall")
		)
	}

	// ELECTRONIC
	if (selectedGenre === "electronic" && difficulty === "easy") {
		return g.includes("electronic")
	}

	if (selectedGenre === "electronic" && difficulty === "medium") {
		return g.includes("electronic") || g.includes("electronica")
	}

	if (selectedGenre === "electronic" && difficulty === "hard") {
		return (
			g.includes("electronic") ||
			g.includes("electronica") ||
			g.includes("house") ||
			g.includes("techno") ||
			g.includes("trance") ||
			g.includes("dubstep") ||
			g.includes("drumandbass") ||
			g.includes("edm") ||
			g.includes("breakbeat")
		)
	}

	//  SOUNDTRACK
	if (selectedGenre === "soundtrack") return g.includes("soundtrack")

	//  COUNTRY
	if (selectedGenre === "country") return g.includes("country")

	//  JAZZ
	if (selectedGenre === "jazz") return g.includes("jazz")

	return false
}

// Popular artists per genre
export const POPULAR_ARTISTS = {
	pop: [
		"taylor swift",
		"ariana grande",
		"dua lipa",
		"olivia rodrigo",
		"bruno mars",
		"leona lewis",
		"jonas brothers",
		"miley cyrus",
		"chappel roan",
		"jennifer lopez",
		"britney spears",
		"backstreet boys",
		"pink",
		"michael jackson",
		"beyonce",
		"destinys child",
		"one direction",
		"black eyed peas",
		"brandy",
		"janet jackson",
		"maroon 5",
		"maroon five",
		"adele",
		"blackpink",
		"nelly furtado",
		"hailee steinfeld",
		"bee gees",
		"jason Mraz",
		"justin timberlake",
		"ed sheeran",
		"rihanna",
		"katy perry",
		"bts",
		"pussycat dolls",
		"kanye west",
		"lady gaga",
		"cher",
		"chris brown",
		"shakira",
		"nicki minaj",
		"jessie j",
		"selena gomez",
		"nsync",
		"jordin sparks",
		"westlife",
		"aqua",
		"billie eilish",
		"harry styles",
		"the weeknd",
		"doja cat",
		"post malone",
		"ed sheeran",
		"demi lovato",
		"kesha",
		"christina aguilera",
		"usher",
		"gwen stefani",
		"whitney houston",
		"celine dion",
		"madonna",
		"prince",
		"elton john",
		"abba",
		"george michael",
		"phil collins",
		"stevie wonder",
		"justin bieber",
		"sabrina carpenter",
		"charlie puth",
		"shawn mendes",
		"halsey",
		"lizzo",
		"camila cabello",
		"meghan trainor",
		"ava max",
		"lorde",
		"gracie abrams",
		"tate mcrae",
		"raye",
		"ice spice",
		"karol g",
		"bad bunny",
		"rosalia",
		"tyla",
		"olivia dean",
		"noah kahan",
		"zara larsson",
		"alessia cara",
		"fifth harmony",
		"little mix",
		"1d (one direction)",
		"zayn",
		"normani",
		"jvke",
		"steve lacy",
		"fka twigs",
		"troye sivan",
		"conan gray",
		"rex orange county",
		"yungblud",
		"machine gun kelly",
		"anne-marie",
		"sigala",
		"james arthur",
		"sam smith",
		"lauv",
		"luis fonsi",
		"daddy yankee",
		"camilo",
		"sebastian yatra",
		"j balvin",
		"maluma",
	],
	rock: [
		"nirvana",
		"linkin park",
		"queen",
		"metallica",
		"blink 182",
		"avril lavigne",
		"aerosmith",
		"evanescence",
		"nickelback",
		"hinder",
		"creed",
		"daughtry",
		"goo goo dolls",
		"guns n roses",
		"smashing pumpkins",
		"4 non blondes",
		"eagles",
		"system of a down",
		"korn",
		"cranberries",
		"oasis",
		"pearl jam",
		"bon jovi",
		"3 doors down",
		"disturbed",
		"def leppard",
		"offspring",
		"foo fighters",
		"red hot chili peppers",
		"coldplay",
		"radiohead",
		"arctic monkeys",
		"the killers",
		"imagine dragons",
		"fall out boy",
		"panic at the disco",
		"my chemical romance",
		"paramore",
		"greta van fleet",
		"royal blood",
		"wolf alice",
		"royal & the serpent",
		"bring me the horizon",
		"asking alexandria",
		"three days grace",
		"shinedown",
		"breaking benjamin",
		"halestorm",
		"seether",
		"nickelback",
		"simple plan",
		"sum 41",
		"the strokes",
		"the white stripes",
		"vampire weekend",
		"maneskin",
		"bastille",
	],
	hiphop: [
		"drake",
		"kendrick lamar",
		"travis scott",
		"eminem",
		"jay-z",
		"kanye west",
		"nicki minaj",
		"lil wayne",
		"50 cent",
		"snoop dogg",
		"2pac",
		"the notorious b.i.g",
		"ice cube",
		"dr dre",
		"future",
		"lil baby",
		"lil durk",
		"21 savage",
		"migos",
		"offset",
		"quavo",
		"takeoff",
		"juice wrld",
		"pop smoke",
		"doja cat",
		"cardi b",
		"megan thee stallion",
		"post malone",
		"tyga",
		"machine gun kelly",
		"rod wave",
		"lil uzi vert",
		"playboi carti",
		"a$ap rocky",
		"a$ap ferg",
		"big sean",
		"wale",
		"j cole",
		"logic",
		"mac miller",
		"tyler the creator",
		"schoolboy q",
		"schoolboy",
		"chance the rapper",
		"vanilla ice",
		"mc hammer",
		"missy elliott",
		"nelly",
		"ludacris",
		"pitbull",
		"akon",
		"flo rida",
		"rick ross",
	],
	alternative: [
		"radiohead",
		"coldplay",
		"the killers",
		"arctic monkeys",
		"imagine dragons",
		"the neighbourhood",
		"fun.",
		"passion pit",
		"vampire weekend",
		"the strokes",
		"tame impala",
		"foo fighters",
		"red hot chili peppers",
		"paramore",
		"twenty one pilots",
		"greta van fleet",
		"mgmt",
		"hozier",
		"alt-j",
		"death cab for cutie",
		"phoenix",
		"weezer",
		"muse",
		"the 1975",
		"arctic monkeys",
		"lana del rey",
		"billie eilish",
		"olivia rodrigo",
		"p!nk",
		"maroon 5",
		"shawn mendes",
	],
	"r&b": [
		"usher",
		"beyonce",
		"the weeknd",
		"chris brown",
		"alicia keys",
		"mary j blige",
		"r kelly",
		"brandy",
		"monica",
		"destinys child",
		"toni braxton",
		"tlc",
		"boyz ii men",
		"joe",
		"kehlani",
		"ella mai",
		"sza",
		"summer walker",
		"h.e.r.",
		"giveon",
		"jhené aiko",
		"frank ocean",
		"brent faiyaz",
		"party next door",
		"drake",
		"ne-yo",
		"trey songz",
		"mariah carey",
		"janet jackson",
		"ciara",
		"ashanti",
		"ne yo",
		"omarion",
		"sean kingston",
		"miguel",
		"ty dolla sign",
		"jeremih",
		"luther vandross",
		"stevie wonder",
		"ray j",
	],
	electronic: [
		"calvin harris",
		"david guetta",
		"skrillex",
		"avicii",
		"martin garrix",
		"tiesto",
		"alesso",
		"afrojack",
		"zedd",
		"diplo",
		"the chainsmokers",
		"swedish house mafia",
		"steve aoki",
		"marshmello",
		"kygo",
		"alan walker",
		"deadmau5",
		"daft punk",
		"justice",
		"porter robinson",
		"madeon",
		"nicky romero",
		"r3hab",
		"hardwell",
		"ferry corsten",
		"armin van buuren",
		"above & beyond",
		"illenium",
		"flume",
		"san holo",
		"odesza",
		"rezz",
		"seven lions",
		"pegboard nerds",
		"illenium",
		"borgore",
		"grimes",
		"porter robinson",
		"kygo",
		"fred again..",
		"fred again",
		"camelphat",
		"anyma",
		"john summit",
	],
	reggae: [
		"bob marley",
		"bob marley and the wailers",
		"peter tosh",
		"jimmy cliff",
		"toots and the maytals",
		"burning spear",
		"gregory isaacs",
		"dennis brown",
		"black uhuru",
		"beres hammond",
		"steel pulse",
		"ziggy marley",
		"damian marley",
		"stephen marley",
		"ky-mani marley",
		"shaggy",
		"sean paul",
		"beenie man",
		"buju banton",
		"vybz kartel",
		"popcaan",
		"chronixx",
		"koffee",
		"protoje",
		"movado",
		"alborosie",
		"chronic law",
		"gyptian",
		"spice",
		"tarrus riley",
		"morgan heritage",
	],
	country: [
		"luke combs",
		"morgan wallen",
		"johnny cash",
		"willie nelson",
		"dolly parton",
		"garth brooks",
		"shania twain",
		"taylor swift",
		"tim mcgraw",
		"blake shelton",
		"keith urban",
		"alan jackson",
		"zac brown band",
		"rascal flatts",
		"lady a",
		"brooks & dunn",
		"kenny rogers",
		"reba mcentire",
		"patsy cline",
		"george strait",
		"jason aldean",
		"thomas rhett",
		"eric church",
		"chris stapleton",
		"miranda lambert",
		"lainey wilson",
		"maren morris",
		"old dominion",
		"kip moore",
		"scotty mccreery",
		"faith hill",
		"brothers osborne",
		"carrie underwood",
	],
	jazz: [
		"miles davis",
		"john coltrane",
		"duke ellington",
		"ella fitzgerald",
		"louis armstrong",
		"thelonious monk",
		"billie holiday",
		"charlie parker",
		"herbie hancock",
		"wayne shorter",
		"chet baker",
		"stan getz",
		"dave brubeck",
		"count basie",
		"nina simone",
		"art blakey",
		"sonny rollins",
		"oscar peterson",
		"wes montgomery",
		"mccoy tyner",
		"grover washington jr",
		"chick corea",
		"keith jarrett",
		"jaco pastorius",
		"esperanza spalding",
		"kamasi washington",
	],
}

// Popular songs
export const POPULAR_SONGS = [
	// Global pop hits
	"blinding lights",
	"shape of you",
	"bad guy",
	"someone like you",
	"rolling in the deep",
	"halo",
	"diamonds",
	"umbrella",
	"we found love",
	"love story",
	"shake it off",
	"blank space",
	"anti-hero",
	"flowers",
	"drivers license",
	"good 4 u",
	"traitor",
	"thank u next",
	"7 rings",
	"positions",
	"no tears left to cry",

	// Hip-hop / rap classics
	"lose yourself",
	"in da club",
	"hotline bling",
	"sicko mode",
	"god's plan",
	"humble",
	"lucid dreams",
	"stronger",
	"stan",
	"ni**as in paris",
	"all of the lights",
	"super bass",

	// Rock / alt classics
	"smells like teen spirit",
	"bohemian rhapsody",
	"hotel california",
	"sweet child o mine",
	"back in black",
	"seven nation army",
	"wonderwall",
	"californication",
	"numb",
	"in the end",
	"bring me to life",
	"mr brightside",

	// R&B / soul / pop crossover
	"blinding lights",
	"can't feel my face",
	"the hills",
	"earned it",
	"irreplaceable",
	"we belong together",
	"no scrubs",
	"say my name",

	// Dance / EDM hits
	"levels",
	"animals",
	"titanium",
	"clocks",
	"one more time",
	"strobe",
	"turn down for what",
	"where are you now",

	// Country crossover hits
	"teardrops on my guitar",
	"before he cheats",
	"meant to be",
	"wagon wheel",

	// Reggae / global classics
	"no woman no cry",
	"three little birds",
	"could you be loved",

	// Timeless classics (safe recognition layer)
	"billie jean",
	"thriller",
	"like a prayer",
	"take on me",
	"dancing queen",
	"hotel california",
	"wonderwall",

	// Alt classics
	"clocks",
	"yellow",
	"fix you",
	"the scientist",
	"viva la vida",
	"somebody that i used to know",
	"take me out",
	"reptilia",
	"mr brightside",
	"somebody told me",
	"do i wanna know",
	"r u mine",
	"i bet you look good on the dancefloor",
	"feeling good",

	// Indie / modern alt-pop
	"somebody that i used to know",
	"little lion man",
	"ho hey",
	"riptide",
	"young folks",
	"electric feel",
	"kids",
	"1901",
	"somebody else",
	"clearest blue",
	"bad habit",
	"heat waves",
	"take on me",
	"somewhere only we know",

	// Modern alt-pop (TikTok era recognition)
	"bad guy",
	"everything i wanted",
	"bury a friend",
	"lunch",
	"drivers license",
	"good 4 u",
	"traitor",
	"deja vu",
	"cardigan",
	"august",
	"anti-hero",
]

// Detect popular
export const isPopularSong = (song, selectedGenre) => {
	const artist = normalize(song.artist)
	const title = normalize(song.name)
	const album = normalize(song.album || "")

	const artists = POPULAR_ARTISTS[selectedGenre] || []

	if (artists.some((a) => artist.includes(a))) return true
	if (artists.some((a) => album.includes(a))) return true
	if (POPULAR_SONGS.includes(title)) return true

	return false
}

// Detect hint leaks (artist name inside title/album)
export const hasArtistLeak = (song) => {
	const artist = normalize(song.artist)
	const title = normalize(song.name)
	const album = normalize(song.album || "")

	return title.includes(artist) || album.includes(artist)
}

// Final Difficulty Filter
export const filterByDifficulty = (songs, difficulty, selectedGenre) => {
	if (!songs?.length) return []

	const popular = songs.filter((s) => isPopularSong(s, selectedGenre))

	const nonPopular = songs.filter((s) => !isPopularSong(s, selectedGenre))

	// EASY → mostly popular
	if (difficulty === "easy") {
		// ONLY popular songs
		if (popular.length >= 10) return popular

		// fallback if not enough
		return songs
	}

	// MEDIUM → balanced
	if (difficulty === "medium") {
		const half = Math.floor(songs.length / 2)

		const result = [...popular.slice(0, half), ...nonPopular.slice(0, half)]

		return result.length ? result : songs
	}

	// HARD → non-popular + no hints
	if (difficulty === "hard") {
		const hardPool = nonPopular.filter((s) => !hasArtistLeak(s))

		if (hardPool.length >= 10) return hardPool
		if (nonPopular.length >= 10) return nonPopular

		return songs // fallback
	}

	return songs
}

export const getEstimatedBPM = (song, difficulty) => {
	// fallback baseline BPM
	let bpm = 100

	// genre-based feel
	const genre = song?.genre?.toLowerCase() || ""

	if (genre.includes("electronic") || genre.includes("dance")) bpm = 135
	else if (genre.includes("hip") || genre.includes("rap") ||  genre.includes("r&b")) bpm = 100
	else if (genre.includes("rock") || genre.includes("metal") ) bpm = 120
	else if (genre.includes("pop")) bpm = 115
	else if (genre.includes("jazz") || genre.includes("lofi")) bpm = 70
	else if (genre.includes("country")) bpm = 110

	// difficulty tweak
	if (difficulty === "hard") bpm += 10
	if (difficulty === "easy") bpm -= 10

	return bpm
}

export const getRotationDuration = (bpm) => {
	// higher BPM = faster rotation = lower duration
	return Math.max(1200, 60000 / bpm)
}
