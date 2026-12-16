import type { ReactNode } from "react"
import { cn } from "@/lib/utils"

export type StubColor = "violet" | "pink" | "lime" | "paper"

// Each fill is paired with a text colour that passes 4.5:1.
const stubColors: Record<StubColor, string> = {
	violet: "bg-violet text-white",
	pink: "bg-pink text-ink",
	lime: "bg-lime text-ink",
	paper: "bg-paper text-ink",
}

/** Ticket body. Put a <Stub> inside for the tear-off end. */
export function Ticket({
	children,
	className,
	direction = "row",
	shadow = false,
}: {
	children: ReactNode
	className?: string
	direction?: "row" | "col"
	shadow?: boolean
}) {
	return (
		<div
			className={cn(
				"flex border-2 border-ink bg-white text-ink",
				direction === "row" ? "flex-row" : "flex-col",
				shadow && "shadow-hard",
				className,
			)}
		>
			{children}
		</div>
	)
}

/** Coloured tear-off end. The label and code are real text so colour is never the only cue. */
export function Stub({
	label,
	code,
	color = "lime",
	direction = "row",
	className,
	children,
}: {
	label: string
	code?: string
	color?: StubColor
	direction?: "row" | "col"
	className?: string
	children?: ReactNode
}) {
	return (
		<div
			className={cn(
				"flex shrink-0 flex-col items-center justify-center gap-1 text-center",
				direction === "row" ? "perf-l w-24 sm:w-40 px-3 py-4" : "perf-t w-full px-3 py-3",
				stubColors[color],
				className,
			)}
		>
			<span className="label-mono text-[0.65rem]">{label}</span>
			{code && <span className="font-heading text-3xl sm:text-4xl">{code}</span>}
			{children}
		</div>
	)
}

// Fixed pattern so server/client output and screenshots stay stable.
const BARS = [2, 1, 3, 1, 1, 2, 4, 1, 2, 1, 3, 2, 1, 1, 4, 2, 1, 3, 1, 2, 2, 1, 3, 1, 4, 1, 2, 1, 1, 3, 2, 1]

// Bar x-positions are computed once; only even-indexed entries are drawn.
const BAR_X = BARS.map((_, i) => BARS.slice(0, i).reduce((a, b) => a + b, 0))
const BAR_W = BARS.reduce((a, b) => a + b, 0)

/** Decorative barcode. Hidden from assistive tech. */
export function Barcode({ className }: { className?: string }) {
	return (
		<svg
			aria-hidden="true"
			focusable="false"
			viewBox={`0 0 ${BAR_W} 40`}
			preserveAspectRatio="none"
			className={cn("h-10 w-28", className)}
		>
			{BARS.map((w, i) =>
				i % 2 === 0 ? <rect key={i} x={BAR_X[i]} y={0} width={w} height={40} fill="currentColor" /> : null,
			)}
		</svg>
	)
}

/** Dashed tear-off voucher. Pass `as="a"`-style content as children; use asChild-free wrapper. */
export function Voucher({
	color = "paper",
	className,
	children,
}: {
	color?: StubColor
	className?: string
	children: ReactNode
}) {
	return (
		<div
			className={cn(
				"border-2 border-dashed border-ink p-5",
				stubColors[color],
				className,
			)}
		>
			{children}
		</div>
	)
}

/** One word boxed in violet with a hard shadow, e.g. the hero's INDUSTRY. */
export function BoxedWord({ children, className }: { children: ReactNode; className?: string }) {
	return (
		<span className={cn("inline-block bg-violet px-3 text-white shadow-hard", className)}>
			{children}
		</span>
	)
}
