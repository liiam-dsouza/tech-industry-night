import { Ticket } from "@/components/ticket/Ticket"
import { night } from "@/data/lineup"

export default function RunOfNight() {
	return (
		<section id="night" className="px-4 sm:px-8 py-16 sm:py-20 max-w-6xl mx-auto scroll-mt-16">
			<h2 className="text-5xl sm:text-7xl mb-8">Run of the night.</h2>
			<Ticket direction="col" shadow>
				<ol>
					{night.map((s, i) => (
						<li
							key={s.title}
							className={`grid gap-1 sm:gap-6 px-4 sm:px-6 py-4 sm:grid-cols-[8rem_1fr_1fr] sm:items-center ${i > 0 ? "perf-t" : ""}`}
						>
							<span className="label-mono">{s.time}</span>
							<h3 className="text-2xl sm:text-3xl">{s.title}</h3>
							<p className="text-sm">{s.note}</p>
						</li>
					))}
				</ol>
			</Ticket>
		</section>
	)
}
