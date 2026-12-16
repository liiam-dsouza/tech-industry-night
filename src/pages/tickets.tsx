import { motion } from "framer-motion"
import { fadeUpContainer, fadeUpItem } from "@/lib/animations"
import { event } from "@/data/event"
import { Button } from "@/components/ui/button"
import { Ticket, Stub } from "@/components/ticket/Ticket"

export default function Tickets() {
  return (
    <div className="min-h-screen bg-background">
      <motion.div
        variants={fadeUpContainer}
        initial="hidden"
        animate="show"
        className="max-w-4xl mx-auto px-6 py-24 flex flex-col gap-12"
      >
        {/* Header */}
        <motion.div variants={fadeUpItem} className="text-center flex flex-col gap-3">
          <p className="text-sm uppercase tracking-widest text-muted-foreground">
            Secure Your Spot
          </p>
          <h1 className="font-heading font-extrabold text-4xl md:text-5xl">
            Get Your{" "}
            <span className="text-violet">Tickets</span>
          </h1>
          <p className="text-muted-foreground max-w-xl mx-auto">
            Join us for Tech Industry Night {event.year} — the flagship networking
            event for students, founders, and industry leaders.
          </p>
        </motion.div>

        {/* Ticket widget returns once the 2027 listing exists. */}
        <motion.div variants={fadeUpItem}>
          <Ticket shadow>
            <div className="flex-1 p-6 sm:p-10">
              <p className="label-mono">[ Ticket sales link coming soon ]</p>
              <Button size="lg" className="mt-6" render={<a href={event.ticketingUrl} target="_blank" rel="noreferrer" />}>
                Get tickets →
              </Button>
            </div>
            <Stub label="Admit one" color="lime">
              <span className="font-heading text-3xl">{event.year}</span>
            </Stub>
          </Ticket>
        </motion.div>
      </motion.div>
    </div>
  )
}
