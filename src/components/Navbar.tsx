import { Link } from "react-router-dom"
import { Menu } from "lucide-react"
import { Sheet, SheetContent, SheetTrigger, SheetClose } from "@/components/ui/sheet"
import { event } from "@/data/event"

const navLinks = [
	{ label: "Speakers", href: "/#keynotes" },
	{ label: "Run of night", href: "/#night" },
	{ label: "Your kit", href: "/kit" },
]
const moreLinks = [
	{ label: "About", href: "/about" },
	{ label: "Gallery", href: "/gallery" },
	{ label: "Past events", href: "/events" },
]

const wordmark = (
	<>TIN<span className="text-violet">/</span>{event.year}</>
)

export function Navbar() {
	return (
		<header className="fixed top-0 inset-x-0 z-50 bg-paper border-b-2 border-ink">
			<nav aria-label="Main" className="max-w-6xl mx-auto px-4 sm:px-8 h-16 flex items-center justify-between">
				<Link to="/" className="font-heading text-3xl inline-flex h-11 items-center">{wordmark}</Link>

				<div className="hidden md:flex items-center gap-8">
					{navLinks.map((l) => (
						<a key={l.href} href={l.href} className="label-mono underline underline-offset-4 hover:text-violet">
							{l.label}
						</a>
					))}
					<a
						href={event.ticketingUrl}
						target="_blank"
						rel="noreferrer"
						className="label-mono bg-ink text-paper px-4 h-11 inline-flex items-center hover:bg-violet hover:text-white"
					>
						Get tickets
					</a>
				</div>

				<Sheet>
					<SheetTrigger
						aria-label="Open menu"
						className="md:hidden inline-flex size-11 items-center justify-center border-2 border-ink"
					>
						<Menu className="size-5" />
					</SheetTrigger>
					<SheetContent side="right" className="w-72 bg-paper">
						<div className="flex flex-col gap-5 mt-12 px-4">
							{[...navLinks, ...moreLinks].map((l) => (
								<SheetClose key={l.href} nativeButton={false} render={<a href={l.href} />} className="font-heading text-3xl uppercase text-left">
									{l.label}
								</SheetClose>
							))}
							<a
								href={event.ticketingUrl}
								target="_blank"
								rel="noreferrer"
								className="label-mono bg-ink text-paper h-12 inline-flex items-center justify-center"
							>
								Get tickets →
							</a>
						</div>
					</SheetContent>
				</Sheet>
			</nav>
		</header>
	)
}

export default Navbar
