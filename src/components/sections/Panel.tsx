import { Ticket, Stub } from "@/components/ticket/Ticket"
import { panel } from "@/data/lineup"

export default function Panel() {
	return (
		<section id="panel" className="bg-ink scroll-mt-16">
			<div className="px-4 sm:px-8 py-16 sm:py-20 max-w-6xl mx-auto">
				<h2 className="text-5xl sm:text-7xl text-paper mb-8">The panel.</h2>
				<ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
					{panel.map((p) => (
						<li key={p.id}>
							<Ticket direction="col" className="h-full">
								<div className="flex-1 p-4">
									<h3 className="text-2xl break-words">{p.name}</h3>
									<p className="label-mono mt-2 text-ink-soft">{p.role}</p>
								</div>
								<Stub direction="col" label="Panel" code={p.code} color="lime" />
							</Ticket>
						</li>
					))}
				</ul>
			</div>
		</section>
	)
}
