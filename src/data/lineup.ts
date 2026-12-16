// 2027 lineup. All placeholders until speakers are confirmed. Real 2026 speakers live in speakers.ts.
export interface LineupSlot {
	id: string
	code: string       // ticket stub code, e.g. K1, P1
	name: string
	role: string
	talk?: string
}

export const keynotes: LineupSlot[] = [1, 2, 3].map((n) => ({
	id: `k${n}`,
	code: `K${n}`,
	name: "[SPEAKER NAME]",
	role: "[ROLE · COMPANY]",
	talk: "[TALK TITLE]",
}))

export const panel: LineupSlot[] = [1, 2, 3, 4, 5, 6].map((n) => ({
	id: `p${n}`,
	code: `P${n}`,
	name: "[PANELIST NAME]",
	role: "[ROLE · COMPANY]",
}))

// Run of the night. Titles and blurbs follow the design mockup; times are placeholders.
export const night = [
	{ time: "[TIME]", title: "Doors open", note: "Sign in, grab a bingo card" },
	{ time: "[TIME]", title: "Warm-up game", note: "Jeopardy-style round" },
	{ time: "[TIME]", title: "Keynotes", note: "Three talks" },
	{ time: "[TIME]", title: "Panel + Q&A", note: "Six panelists, your questions" },
	{ time: "[TIME]", title: "Networking", note: "Meet the speakers and clubs" },
]
