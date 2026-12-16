import { Button } from "@/components/ui/button"
import { Ticket, Stub, Barcode } from "@/components/ticket/Ticket"
import { event } from "@/data/event"

export default function GetTickets() {
	return (
		<section id="tickets" className="bg-pink scroll-mt-16">
			<div className="px-4 sm:px-8 py-16 sm:py-24 max-w-6xl mx-auto">
				<Ticket shadow>
					<div className="flex-1 p-6 sm:p-12">
						<h2 className="text-6xl sm:text-9xl">Plug in.</h2>
						<p className="mt-4 text-lg">Speakers, industry and students in one room.</p>
						<Button size="lg" className="mt-6" render={<a href={event.ticketingUrl} target="_blank" rel="noreferrer" />}>
							Get tickets →
						</Button>
					</div>
					<Stub label="Admit one" color="lime" className="gap-3">
						<span className="font-heading text-3xl sm:text-4xl">{event.year}</span>
						<Barcode className="h-16 w-14 sm:w-24" />
					</Stub>
				</Ticket>
			</div>
		</section>
	)
}
