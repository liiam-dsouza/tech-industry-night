import { Ticket, Stub, type StubColor } from "@/components/ticket/Ticket"
import { testimonials } from "@/data/testimonials"

const colors: StubColor[] = ["violet", "pink", "paper"]

export default function Testimonials() {
	return (
		<section id="testimonials" className="bg-lime scroll-mt-16">
			<div className="px-4 sm:px-8 py-16 sm:py-20 max-w-6xl mx-auto">
				<h2 className="text-5xl sm:text-7xl mb-8">What they said.</h2>
				<ul className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
					{testimonials.map((t, i) => (
						<li key={t.id}>
							<Ticket direction="col" className="h-full">
								<figure className="flex-1 p-5 flex flex-col gap-4">
									<blockquote className="leading-relaxed">“{t.quote}”</blockquote>
									<figcaption>
										<span className="font-heading text-xl block">{t.name}</span>
										<span className="label-mono text-ink-soft">{t.role}</span>
									</figcaption>
								</figure>
								<Stub direction="col" label="Attended TIN" code={String(t.year)} color={colors[i % colors.length]} />
							</Ticket>
						</li>
					))}
				</ul>
			</div>
		</section>
	)
}
