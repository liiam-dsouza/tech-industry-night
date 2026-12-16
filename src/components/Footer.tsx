import { Link } from "react-router-dom"
import { event } from "@/data/event"

const linkCls = "inline-flex min-h-11 lg:min-h-0 items-center underline underline-offset-4 hover:text-lime"

export function Footer() {
	return (
		<footer className="bg-ink text-paper">
			<div className="max-w-6xl mx-auto px-4 sm:px-8 py-14 grid gap-10 md:grid-cols-[1.2fr_2fr]">
				<p className="font-heading text-5xl sm:text-6xl leading-[0.9] uppercase">
					Tech<br />Industry<br />Night<span className="text-lime">.</span>
				</p>
				<div className="grid grid-cols-2 sm:grid-cols-4 gap-8 label-mono">
					<nav aria-label="On the night" className="flex flex-col lg:gap-2">
						<p className="text-lime">On the night</p>
						<a className={linkCls} href="/#keynotes">Keynotes</a>
						<a className={linkCls} href="/#panel">The panel</a>
						<a className={linkCls} href="/#night">Run of the night</a>
					</nav>
					<nav aria-label="Your kit" className="flex flex-col lg:gap-2">
						<p className="text-lime">Your kit</p>
						<Link className={linkCls} to="/kit">Interactive tools</Link>
						<a className={linkCls} href="/#tickets">Get tickets</a>
						<Link className={linkCls} to="/about">About</Link>
						<Link className={linkCls} to="/gallery">Gallery</Link>
						<Link className={linkCls} to="/events">Past events</Link>
					</nav>
					<div className="flex flex-col lg:gap-2">
						<p className="text-lime">Follow</p>
						<a className={linkCls} href={event.socials.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
						<a className={linkCls} href={event.socials.instagram} target="_blank" rel="noreferrer">Instagram</a>
						<a className={linkCls} href={event.socials.tiktok} target="_blank" rel="noreferrer">TikTok</a>
					</div>
					<div className="flex flex-col lg:gap-2 wrap-break-word">
						<p className="text-lime">Contact</p>
						<a className={linkCls} href={`mailto:${event.email.team}`}>Team</a>
						<a className={linkCls} href={`mailto:${event.email.industry}`}>Sponsor enquiries</a>
					</div>
				</div>
			</div>
			<div className="max-w-6xl mx-auto px-4 sm:px-8 pb-8">
				<div className="border-t-2 border-dashed border-paper pt-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 label-mono">
					<span>© {event.year} Tech Industry Night</span>
					<span className="flex flex-wrap items-center gap-x-5">
						<Link className={linkCls} to="/privacy">Privacy</Link>
						<Link className={linkCls} to="/terms">Terms</Link>
						<span>Run by students, for students</span>
					</span>
				</div>
			</div>
		</footer>
	)
}
