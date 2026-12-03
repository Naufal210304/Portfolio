import Navigation from "../components/layout/Navigation.jsx";
import Footer from "../components/layout/Footer.jsx";
import About from "../sections/About.jsx";
import Certificates from "../sections/Certificates.jsx";
import Contact from "../sections/Contact.jsx";
import Hero from "../sections/Hero.jsx";
import SelectedWorks from "../sections/SelectedWorks.jsx";
import Skills from "../sections/Skills.jsx";

export default function Home({ isSplashComplete }) {
  return (
    <>
      <Navigation />
      <main>
        <Hero isSplashComplete={isSplashComplete} />
        <About />
        <SelectedWorks />
        <Skills />
        <Certificates />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
