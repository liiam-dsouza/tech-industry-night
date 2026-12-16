import { Ticket, Stub, type StubColor } from "@/components/ticket/Ticket"
import { keynotes } from "@/data/lineup"

const colors: StubColor[] = ["violet", "pink", "lime"]

export default function Keynotes() {
	return (
		<section id="keynotes" className="px-4 sm:px-8 py-16 sm:py-20 max-w-6xl mx-auto scroll-mt-16">
			<h2 className="text-5xl sm:text-7xl mb-8">Keynotes.</h2>
			<ul className="flex flex-col gap-6">
				{keynotes.map((k, i) => (
					<li key={k.id}>
						<Ticket>
							<div className="flex flex-1 min-w-0 items-center gap-4 sm:gap-6 p-4 sm:p-6">
								<div aria-hidden="true" className="hidden sm:grid size-28 shrink-0 place-items-center bg-muted label-mono text-ink-soft">
									Photo
								</div>
								<div className="min-w-0">
									<h3 className="text-3xl sm:text-5xl break-words">{k.name}</h3>
									<p className="label-mono mt-2">{k.role}</p>
									<p className="mt-1">{k.talk}</p>
								</div>
							</div>
							<Stub label="Keynote" code={k.code} color={colors[i % colors.length]} />
						</Ticket>
					</li>
				))}
			</ul>
		</section>
	)
}
