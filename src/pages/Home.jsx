import Header from "../Components/Header";
import Hero from "../Components/Hero";
import About from "../Components/About";
import Services from "../Components/Services";
import Portfolio from "../Components/Portfolio";
import CTA from "../Components/CTA";
import Footer from "../Components/Footer";
import HistoryWords from "../Components/HistoryWords";
import GalleryArts from "../Components/GalleryArts";

function Home() {
  return (
    <div className="bg-brand-black min-h-screen">
      <Header />
      <Hero />
      <About />
      <HistoryWords />
      <Services />
      <Portfolio />
      <GalleryArts />
      <CTA />
      <Footer />
    </div>
  );
}

export default Home;
