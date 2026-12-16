import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import { Ticket, Barcode, BoxedWord } from "@/components/ticket/Ticket"
import { event } from "@/data/event"
import { keynotes, panel } from "@/data/lineup"

export default function Hero() {
	return (
		<section className="px-4 sm:px-8 pt-28 pb-16 max-w-6xl mx-auto">
			<p className="label-mono text-ink-soft mb-6">
				QUT Tech Industry Night · {event.dateLabel} {event.year} · {event.venue}
			</p>

			<div className="grid gap-12 lg:grid-cols-[1.2fr_1fr] lg:items-center">
				<div>
					<h1 className="text-[clamp(3.5rem,15vw,8.5rem)] leading-[0.88]">
						Wired
						<br />
						for
						<br />
						<BoxedWord className="mt-2">Industry.</BoxedWord>
					</h1>
					<div className="mt-10 flex flex-wrap gap-3">
						<Button size="lg" render={<a href={event.ticketingUrl} target="_blank" rel="noreferrer" />}>
							Get tickets →
						</Button>
						<Button size="lg" variant="outline" render={<a href="#keynotes" />}>
							[ Meet the speakers ]
						</Button>
					</div>
				</div>

				{/* Tilt is decorative and off for reduced-motion via the global rule below. */}
				<motion.div
					initial={{ opacity: 0, rotate: 0 }}
					animate={{ opacity: 1, rotate: 3 }}
					transition={{ duration: 0.4 }}
					className="max-w-sm mx-auto lg:mx-0 lg:justify-self-end w-full"
				>
					<Ticket direction="col" shadow className="bg-lime p-5 sm:p-6">
						<p className="label-mono text-[0.65rem]">Admit one · {event.year}</p>
						<p className="font-heading text-4xl sm:text-5xl mt-3 leading-[0.9]">
							Tech
							<br />
							Industry
							<br />
							Night
						</p>
						<p className="text-sm mt-4">
							{keynotes.length} keynotes · {panel.length} panelists
						</p>
						<div className="perf-t mt-5 pt-4 flex items-end justify-between gap-4">
							<p className="label-mono text-[0.7rem] leading-relaxed">
								{event.dateLabel}
								<br />
								{event.venue}
							</p>
							<Barcode />
						</div>
					</Ticket>
				</motion.div>
			</div>
		</section>
	)
}

