// src/pages/QRGenerator.tsx
import { useState, useRef } from "react"
import { motion } from "framer-motion"
import { QRCodeCanvas } from "qrcode.react"
import { Download } from "lucide-react"
import { IconBrandLinkedin } from "@tabler/icons-react"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { fadeUpContainer, fadeUpItem } from "@/lib/animations"
import { event } from "@/data/event"

const LINKEDIN_REGEX = /^https?:\/\/(www\.)?linkedin\.com\/in\/[a-zA-Z0-9\-_%]+\/?$/

function QRGenerator() {
  const [url, setUrl] = useState("")
  const [submitted, setSubmitted] = useState(false)
  const canvasRef = useRef<HTMLDivElement>(null)

  const isValid = LINKEDIN_REGEX.test(url.trim())
  const showQR = submitted && isValid

  const handleGenerate = () => {
    if (isValid) setSubmitted(true)
  }

  const handleDownload = () => {
    const canvas = canvasRef.current?.querySelector("canvas")
    if (!canvas) return

    // Create a new canvas with branding padding
    const padding = 40
    const branded = document.createElement("canvas")
    branded.width = canvas.width + padding * 2
    branded.height = canvas.height + padding * 2 + 60 // extra for branding strip
    const ctx = branded.getContext("2d")
    if (!ctx) return

    // Paper background with a heavy ink border
    ctx.fillStyle = "#F4F3EE"
    ctx.fillRect(0, 0, branded.width, branded.height)
    ctx.strokeStyle = "#111111"
    ctx.lineWidth = 8
    ctx.strokeRect(4, 4, branded.width - 8, branded.height - 8)

    // QR code
    ctx.drawImage(canvas, padding, padding)

    // Branding text
    ctx.fillStyle = "#111111"
    ctx.textAlign = "center"
    ctx.font = "900 20px 'Archivo Variable', sans-serif"
    ctx.fillText(
      `TECH INDUSTRY NIGHT ${event.year}`,
      branded.width / 2,
      canvas.height + padding + 30
    )
    ctx.fillStyle = "#4A4944"
    ctx.font = "600 12px 'JetBrains Mono Variable', monospace"
    ctx.fillText(
      "techindustrynight.com",
      branded.width / 2,
      canvas.height + padding + 50
    )

    // Download
    const link = document.createElement("a")
    link.download = `tin-${event.year}-linkedin-qr.png`
    link.href = branded.toDataURL("image/png")
    link.click()
  }

  return (
    <div className="min-h-screen bg-background">
      <motion.div
        variants={fadeUpContainer}
        initial="hidden"
        animate="show"
        className="max-w-xl mx-auto px-6 py-24 flex flex-col gap-12"
      >
        {/* Header */}
        <motion.div variants={fadeUpItem} className="text-center flex flex-col gap-3">
          <p className="text-sm uppercase tracking-widest text-muted-foreground">
            Networking Tool
          </p>
          <h1 className="font-heading font-extrabold text-4xl md:text-5xl">
            Your <span className="text-violet">LinkedIn</span> QR Code
          </h1>
          <p className="text-muted-foreground max-w-sm mx-auto">
            Generate a branded QR code for your LinkedIn profile. Screenshot it
            and share it on the night.
          </p>
        </motion.div>

        {/* Input */}
        <motion.div variants={fadeUpItem} className="flex flex-col gap-3">
          <div className="flex gap-2">
            <div className="relative flex-1">
              <IconBrandLinkedin className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-muted-foreground" />
              <Input
                type="url"
                aria-label="LinkedIn profile URL"
                placeholder="https://linkedin.com/in/your-profile"
                value={url}
                onChange={(e) => {
                  setUrl(e.target.value)
                  setSubmitted(false)
                }}
                onKeyDown={(e) => e.key === "Enter" && handleGenerate()}
                className="pl-9"
              />
            </div>
            <Button
              onClick={handleGenerate}
              disabled={!isValid}
              className="bg-violet text-white hover:bg-ink shrink-0"
            >
              Generate
            </Button>
          </div>
          {url && !isValid && (
            <p role="alert" className="text-xs text-destructive">
              Please enter a valid LinkedIn profile URL — e.g. https://linkedin.com/in/your-name
            </p>
          )}
        </motion.div>

        {/* QR Code */}
        {showQR && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.3, ease: "easeOut" }}
            className="flex flex-col items-center gap-6"
          >
            {/* Branded QR preview */}
            <div className="p-6 bg-paper border-2 border-ink shadow-hard flex flex-col items-center gap-4 w-full">
              <div ref={canvasRef} className="bg-white p-3 border-2 border-ink">
                <QRCodeCanvas
                  value={url.trim()}
                  size={220}
                  bgColor="#ffffff"
                  fgColor="#111111"
                  level="H"
                  imageSettings={{
                    src: "/logo-dark.svg",
                    height: 40,
                    width: 40,
                    excavate: true,
                  }}
                />
              </div>
              <div className="flex flex-col items-center gap-1">
                <p className="font-heading text-lg">Tech Industry Night {event.year}</p>
                <p className="label-mono text-ink-soft">techindustrynight.com</p>
              </div>
            </div>

            <Button
              onClick={handleDownload}
              variant="outline"
              className="w-full"
            >
              <Download className="size-4 mr-2" /> Download QR Code
            </Button>

            <p className="text-xs text-muted-foreground text-center">
              Screenshot or download this QR code to share your LinkedIn profile on the night.
            </p>
          </motion.div>
        )}
      </motion.div>
    </div>
  )
}

export default QRGenerator
