import { Link } from "react-router-dom"
import { Voucher, type StubColor } from "@/components/ticket/Ticket"

const tools: { n: string; title: string; blurb: string; to?: string; color: StubColor }[] = [
	{ n: "01", title: "LinkedIn QR", blurb: "Make a code people can scan to connect.", to: "/qr-generator", color: "paper" },
	{ n: "02", title: "Pitch timer", blurb: "Practise your intro before you use it.", to: "/elevator-pitch", color: "pink" },
	{ n: "03", title: "Networking bingo", blurb: "A reason to talk to someone new.", color: "lime" },
	{ n: "04", title: "Social card", blurb: "Tell your network you are going.", to: "/social-card", color: "violet" },
]

export default function Tools({ standalone = false }: { standalone?: boolean }) {
	return (
		<section id="tools" className={`px-4 sm:px-8 max-w-6xl mx-auto scroll-mt-16 ${standalone ? "pt-28 pb-20" : "py-16 sm:py-20"}`}>
			{standalone ? (
				<h1 className="text-6xl sm:text-8xl mb-8">Your kit.</h1>
			) : (
				<div className="mb-8 flex flex-wrap items-end justify-between gap-4">
					<h2 className="text-5xl sm:text-7xl">Your kit.</h2>
					<Link to="/kit" className="label-mono underline underline-offset-4 hover:text-violet">See the kit →</Link>
				</div>
			)}
			<ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
				{tools.map((t) => {
					const body = (
						<Voucher color={t.color} className="h-full flex flex-col gap-2 transition-transform duration-150 group-hover:-translate-y-1">
							<span className="label-mono text-[0.65rem]">Voucher {t.n}</span>
							<h3 className="text-3xl">{t.title}</h3>
							<p className="text-sm">{t.blurb}</p>
							<span className="label-mono mt-auto pt-3">{t.to ? "Open →" : "[ Coming soon ]"}</span>
						</Voucher>
					)
					return (
						<li key={t.n}>
							{t.to ? (
								<Link to={t.to} className="group block h-full">{body}</Link>
							) : (
								<div className="group h-full" aria-label={`${t.title}, coming soon`}>{body}</div>
							)}
						</li>
					)
				})}
			</ul>
		</section>
	)
}
