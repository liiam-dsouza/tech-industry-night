import SEO from "@/components/SEO"
import Hero from "@/components/Hero"
import Banner from "@/components/sections/Banner"
import Keynotes from "@/components/sections/Keynotes"
import Panel from "@/components/sections/Panel"
import RunOfNight from "@/components/sections/RunOfNight"
import Testimonials from "@/components/sections/Testimonials"
import Tools from "@/components/sections/Tools"
import GetTickets from "@/components/sections/GetTickets"

function Home() {
	console.log("Hello fellow developer! 👋 If you're seeing this, it means you're curious about how our website works. Feel free to take a look around!")
	return (
		<>
			<SEO url="/" />
			<Hero />
			<Banner />
			<Keynotes />
			<Panel />
			<RunOfNight />
			<Testimonials />
			<Tools />
			<GetTickets />
		</>
	)
}

export default Home
