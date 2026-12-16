import { keynotes, panel } from "@/data/lineup"

export default function Banner() {
	const items = [`${keynotes.length} keynotes`, `${panel.length} panelists`, "one night"]
	return (
		<div className="bg-ink text-white">
			<ul className="max-w-6xl mx-auto px-4 sm:px-8 py-4 flex flex-wrap justify-between gap-x-6 gap-y-2 font-heading text-xl sm:text-2xl uppercase">
				{items.map((t) => (
					<li key={t} className="flex items-center gap-6">
						{t}
						<span aria-hidden="true" className="text-lime">//</span>
					</li>
				))}
			</ul>
		</div>
	)
}
