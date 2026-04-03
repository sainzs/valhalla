import Nav from "./components/Nav"
import Hero from "./components/Hero"
import About from "./components/About"
import Owners from "./components/Owners"
import Gallery from "./components/Gallery"
import KidsArea from "./components/KidsArea"
import Pricing from "./components/Pricing"
import Contact from "./components/Contact"
import Footer from "./components/Footer"
import CustomCursor from "./components/CustomCursor"
import ScrollProgress from "./components/ScrollProgress"
import SmoothScroll from "./components/SmoothScroll"

export default function App() {
  return (
    <SmoothScroll>
      <div style={{ background: "var(--black)", color: "var(--text)" }}>
        <CustomCursor />
        <ScrollProgress />
        <div class="film-grain" aria-hidden="true" />
        <Nav />
        <Hero />
        <About />
        <Owners />
        <Gallery />
        <KidsArea />
        <Pricing />
        <Contact />
        <Footer />
      </div>
    </SmoothScroll>
  )
}
