// src/pages/SocialCard.tsx
import { useState, useRef, useEffect } from "react"
import { motion } from "framer-motion"
import { Download, RefreshCw, Upload } from "lucide-react"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { fadeUpContainer, fadeUpItem } from "@/lib/animations"
import { event } from "@/data/event"

const CARD_WIDTH  = 1080
const CARD_HEIGHT = 1080

type CardStyle = "attending" | "speaking" | "industry"

const cardStyles: { id: CardStyle; label: string; subtitle: string }[] = [
  { id: "attending", label: "I'm Attending",       subtitle: "For students coming to the event" },
  { id: "speaking",  label: "I'm Speaking",        subtitle: "For confirmed speakers" },
  { id: "industry",  label: "I'm an Industry Rep", subtitle: "For industry attendees" },
]

const INK = "#111111", PAPER = "#F4F3EE"
const HEAD = "'Archivo Variable', sans-serif"
const MONO = "'JetBrains Mono Variable', monospace"
// Badge fill + text colour per card type (each pair passes 4.5:1)
const badgeColors: Record<CardStyle, { bg: string; fg: string }> = {
  attending: { bg: "#3A2BE0", fg: "#ffffff" },
  speaking:  { bg: "#FF5CA8", fg: INK },
  industry:  { bg: "#C8F53C", fg: INK },
}

function heavy(ctx: CanvasRenderingContext2D, px: number) {
  ctx.font = `900 ${px}px ${HEAD}`
  // fontStretch isn't in every TS lib version; it's a no-op where unsupported.
  ;(ctx as CanvasRenderingContext2D & { fontStretch?: string }).fontStretch = "semi-condensed"
}

function drawCard(
  canvas: HTMLCanvasElement,
  name: string,
  role: string,
  org: string,
  style: CardStyle,
  photo: HTMLImageElement | null
) {
  const ctx = canvas.getContext("2d")
  if (!ctx) return
  canvas.width  = CARD_WIDTH
  canvas.height = CARD_HEIGHT
  ctx.textBaseline = "alphabetic"
  ctx.textAlign = "left"

  // Paper background and heavy ticket border
  ctx.fillStyle = PAPER
  ctx.fillRect(0, 0, CARD_WIDTH, CARD_HEIGHT)
  ctx.strokeStyle = INK
  ctx.lineWidth = 16
  ctx.strokeRect(8, 8, CARD_WIDTH - 16, CARD_HEIGHT - 16)

  // Coloured stub along the bottom, separated by a perforation
  const stubY = 800
  ctx.fillStyle = badgeColors[style].bg
  ctx.fillRect(16, stubY, CARD_WIDTH - 32, CARD_HEIGHT - stubY - 16)
  ctx.strokeStyle = INK
  ctx.lineWidth = 6
  ctx.setLineDash([22, 14])
  ctx.beginPath()
  ctx.moveTo(16, stubY)
  ctx.lineTo(CARD_WIDTH - 16, stubY)
  ctx.stroke()
  ctx.setLineDash([])

  const badgeText = style === "attending" ? "I'M ATTENDING" : style === "speaking" ? "I'M SPEAKING" : "INDUSTRY REP"
  ctx.fillStyle = badgeColors[style].fg
  ctx.font = `600 34px ${MONO}`
  ctx.fillText("ADMIT ONE", 80, stubY + 70)
  heavy(ctx, 72)
  ctx.fillText(badgeText, 80, stubY + 150)
  heavy(ctx, 72)
  ctx.textAlign = "right"
  ctx.fillText(`${event.year}`, CARD_WIDTH - 80, stubY + 150)
  ctx.textAlign = "left"

  // Event name
  ctx.fillStyle = INK
  ctx.font = `600 28px ${MONO}`
  ctx.fillText("TECH INDUSTRY NIGHT", 80, 100)

  // Photo: square, ink border, hard shadow
  const size = 300, px = CARD_WIDTH - size - 90, py = 150
  ctx.fillStyle = INK
  ctx.fillRect(px + 12, py + 12, size, size)
  ctx.fillStyle = "#E7E5DC"
  ctx.fillRect(px, py, size, size)
  if (photo) {
    const side = Math.min(photo.width, photo.height)
    ctx.drawImage(photo, (photo.width - side) / 2, (photo.height - side) / 2, side, side, px, py, size, size)
  }
  ctx.strokeStyle = INK
  ctx.lineWidth = 8
  ctx.strokeRect(px, py, size, size)

  // Name, role, organisation (name wraps into the space left of the photo)
  ctx.fillStyle = INK
  const nameSize = name.length > 20 ? 84 : name.length > 12 ? 104 : 124
  heavy(ctx, nameSize)
  const words = (name || "Your Name").toUpperCase().split(" ")
  const lines: string[] = []
  let cur = ""
  for (const w of words) {
    const t = cur ? `${cur} ${w}` : w
    if (cur && ctx.measureText(t).width > px - 120) { lines.push(cur); cur = w } else cur = t
  }
  lines.push(cur)
  let y = 260
  for (const l of lines.slice(0, 3)) { ctx.fillText(l, 80, y); y += nameSize * 0.95 }

  ctx.font = `600 36px ${MONO}`
  y = Math.max(y + 40, 560)
  if (role.trim()) { ctx.fillText(role, 80, y); y += 56 }
  if (org.trim())  { ctx.fillStyle = "#4A4944"; ctx.fillText(org, 80, y) }

  // Date / venue placeholders until confirmed, then site
  ctx.fillStyle = INK
  ctx.font = `600 30px ${MONO}`
  ctx.fillText(`${event.dateLabel} ${event.year} · ${event.venue}`, 80, 720)
  ctx.fillStyle = "#4A4944"
  ctx.font = `400 26px ${MONO}`
  ctx.fillText("techindustrynight.com", 80, 765)
}

export default function SocialCard() {
  const [name, setName]   = useState("")
  const [role, setRole]   = useState("")
  const [org, setOrg]     = useState("")
  const [style, setStyle] = useState<CardStyle>("attending")
  const [photo, setPhoto] = useState<HTMLImageElement | null>(null)
  const [photoUrl, setPhotoUrl] = useState<string | null>(null)
  const canvasRef         = useRef<HTMLCanvasElement>(null)
  const fileInputRef      = useRef<HTMLInputElement>(null)

  const [fontsReady, setFontsReady] = useState(false)
  useEffect(() => {
    // Canvas won't wait for web fonts, so load them first and redraw.
    Promise.all([
      document.fonts.load(`900 40px ${HEAD}`),
      document.fonts.load(`600 20px ${MONO}`),
    ]).finally(() => setFontsReady(true))
  }, [])

  useEffect(() => {
    if (canvasRef.current) {
      drawCard(canvasRef.current, name, role, org, style, photo)
    }
  }, [name, role, org, style, photo, fontsReady])

  const handlePhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return

    const url = URL.createObjectURL(file)
    setPhotoUrl(url)

    const reader = new FileReader()
    reader.onload = (ev) => {
      const img = new Image()
      img.onload = () => setPhoto(img)
      img.src = ev.target?.result as string
    }
    reader.readAsDataURL(file)
  }

  const handleRemovePhoto = () => {
    setPhoto(null)
    setPhotoUrl(null)
    if (fileInputRef.current) fileInputRef.current.value = ""
  }

  const handleDownload = () => {
    const canvas = canvasRef.current
    if (!canvas) return
    const link = document.createElement("a")
    link.download = `tin-${event.year}-${style}.png`
    link.href = canvas.toDataURL("image/png")
    link.click()
  }

  const handleReset = () => {
    setName("")
    setRole("")
    setOrg("")
    setPhoto(null)
    setPhotoUrl(null)
    setStyle("attending")
    if (fileInputRef.current) fileInputRef.current.value = ""
  }

  return (
    <div className="min-h-screen bg-background">
      <motion.div
        variants={fadeUpContainer}
        initial="hidden"
        animate="show"
        className="max-w-5xl mx-auto px-6 py-24 flex flex-col gap-12"
      >
        {/* Header */}
        <motion.div variants={fadeUpItem} className="text-center flex flex-col gap-3">
          <p className="text-sm uppercase tracking-widest text-muted-foreground">
            Share the Night
          </p>
          <h1 className="font-heading font-extrabold text-4xl md:text-5xl">
            Your <span className="text-violet">TIN Card</span>
          </h1>
          <p className="text-muted-foreground max-w-sm mx-auto">
            Generate a personalised card to share on LinkedIn or Instagram and
            let your network know you'll be at TIN {event.year}.
          </p>
        </motion.div>

        {/* Main layout */}
        <motion.div
          variants={fadeUpItem}
          className="flex flex-col lg:flex-row gap-8 items-start"
        >
          {/* Controls */}
          <div className="flex flex-col gap-6 w-full lg:w-80 shrink-0">
            {/* Style selector */}
            <div className="flex flex-col gap-2">
              <p id="card-type-label" className="font-heading font-semibold text-sm">Card Type</p>
              <div role="group" aria-labelledby="card-type-label" className="flex flex-col gap-2">
                {cardStyles.map((s) => (
                  <button
                    key={s.id}
                    type="button"
                    aria-pressed={style === s.id}
                    onClick={() => setStyle(s.id)}
                    className={`flex flex-col gap-0.5 p-3 border-2 border-ink text-left transition-colors duration-150 ${
                      style === s.id ? "bg-lime shadow-hard-sm" : "bg-white hover:bg-muted"
                    }`}
                  >
                    <span className="font-heading font-semibold text-sm">
                      {style === s.id ? "✓ " : ""}{s.label}
                    </span>
                    <span className="text-xs text-muted-foreground">
                      {s.subtitle}
                    </span>
                  </button>
                ))}
              </div>
            </div>

            {/* Photo upload */}
            <div className="flex flex-col gap-2">
              <p className="font-heading font-semibold text-sm">
                Your Photo{" "}
                <span className="text-muted-foreground font-normal">(optional)</span>
              </p>
              {photo && photoUrl ? (
                <div className="flex items-center gap-3 p-3 rounded-xl border border-border bg-muted/20">
                  <div className="h-12 w-12 overflow-hidden shrink-0">
                    <img
                      src={photoUrl}
                      alt="Your photo"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="flex flex-col gap-0.5 flex-1 min-w-0">
                    <span className="text-sm font-heading font-semibold">
                      Photo uploaded
                    </span>
                    <span className="text-xs text-muted-foreground">
                      Appears top right on the card
                    </span>
                  </div>
                  <button
                    onClick={handleRemovePhoto}
                    className="text-xs text-muted-foreground hover:text-destructive transition-colors shrink-0"
                  >
                    Remove
                  </button>
                </div>
              ) : (
                <button
                  onClick={() => fileInputRef.current?.click()}
                  className="flex flex-col items-center justify-center gap-2 p-6 rounded-xl border border-dashed border-border bg-muted/20 hover:border-primary/40 hover:bg-muted/30 transition-all text-muted-foreground"
                >
                  <div className="h-10 w-10 bg-muted flex items-center justify-center">
                    <Upload className="size-4" />
                  </div>
                  <span className="text-sm">Click to upload a photo</span>
                  <span className="text-xs">JPG, PNG — square crop works best</span>
                </button>
              )}
              <input
                ref={fileInputRef}
                type="file"
                accept="image/jpeg,image/png,image/webp"
                onChange={handlePhotoUpload}
                className="hidden"
              />
            </div>

            {/* Name */}
            <div className="flex flex-col gap-2">
              <label htmlFor="tin-name" className="font-heading font-semibold text-sm">
                Your Name
              </label>
              <Input
                id="tin-name"
                placeholder="Jane Smith"
                value={name}
                onChange={(e) => setName(e.target.value)}
                maxLength={30}
              />
            </div>

            {/* Role */}
            <div className="flex flex-col gap-2">
              <label htmlFor="tin-role" className="font-heading font-semibold text-sm">
                Role / Degree{" "}
                <span className="text-muted-foreground font-normal">(optional)</span>
              </label>
              <Input
                id="tin-role"
                placeholder="Computer Science Student"
                value={role}
                onChange={(e) => setRole(e.target.value)}
                maxLength={40}
              />
            </div>

            {/* Organisation */}
            <div className="flex flex-col gap-2">
              <label htmlFor="tin-org" className="font-heading font-semibold text-sm">
                Organisation / University{" "}
                <span className="text-muted-foreground font-normal">(optional)</span>
              </label>
              <Input
                id="tin-org"
                placeholder="Queensland University of Technology"
                value={org}
                onChange={(e) => setOrg(e.target.value)}
                maxLength={50}
              />
            </div>

            {/* Actions */}
            <div className="flex flex-col gap-2">
              <Button
                onClick={handleDownload}
                className="bg-violet text-white hover:bg-ink w-full"
              >
                <Download className="size-4 mr-2" /> Download Card
              </Button>
              <Button
                onClick={handleReset}
                variant="outline"
                className="w-full"
              >
                <RefreshCw className="size-4 mr-2" /> Reset
              </Button>
            </div>

            <p className="text-xs text-muted-foreground">
              Download and share to LinkedIn, Instagram, or anywhere you'd like
              to spread the word about TIN {event.year}.
            </p>
          </div>

          {/* Canvas preview */}
          <div className="flex-1 w-full">
            <div className="relative w-full aspect-square border border-border shadow-xl shadow-black/20">
              <canvas
                ref={canvasRef}
                className="w-full h-full"
                style={{ imageRendering: "smooth" }}
              />
            </div>
            <p className="text-xs text-muted-foreground text-center mt-3">
              Image preview: download for full 1080×1080px resolution
            </p>
          </div>
        </motion.div>
      </motion.div>
    </div>
  )
}
